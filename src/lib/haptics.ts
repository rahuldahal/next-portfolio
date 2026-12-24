// Touch feedback for the whole site. Android browsers expose the Vibration API.
// Safari doesn't, so on older iOS versions we toggle a hidden native switch,
// which plays the system tick. Everywhere else this quietly does nothing.

const PATTERNS = {
  tick: [10],
  toggle: [10, 30, 18],
  success: [12, 50, 24],
  warn: [30, 40, 30],
  // One pulse per Adam7 pass, each a little lighter than the last.
  decode: [22, 38, 20, 40, 18, 42, 16, 44, 14, 46, 12, 48, 10],
} as const;

export type Haptic = keyof typeof PATTERNS;

const STORAGE_KEY = "haptics";
const listeners = new Set<() => void>();
let switchLabel: HTMLLabelElement | null = null;

export function isHaptic(value: string | undefined): value is Haptic {
  return value !== undefined && value in PATTERNS;
}

export function canVibrate() {
  return typeof navigator.vibrate === "function" && matchMedia("(pointer: coarse)").matches;
}

export function hapticsEnabled() {
  return localStorage.getItem(STORAGE_KEY) !== "off";
}

export function setHapticsEnabled(on: boolean) {
  localStorage.setItem(STORAGE_KEY, on ? "on" : "off");
  listeners.forEach((notify) => notify());
}

export function subscribeHaptics(notify: () => void) {
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
  };
}

export function haptic(name: Haptic = "tick") {
  if (!hapticsEnabled()) return;
  if (typeof navigator.vibrate === "function") {
    navigator.vibrate([...PATTERNS[name]]);
    return;
  }
  if ("switch" in HTMLInputElement.prototype && matchMedia("(pointer: coarse)").matches) {
    tapHiddenSwitch();
  }
}

// Scripted toggles reportedly stop producing feedback from iOS 26.5. Controls that
// really are switches, like the theme toggle, render a native one instead.
function tapHiddenSwitch() {
  if (!switchLabel) {
    const input = document.createElement("input");
    input.type = "checkbox";
    input.setAttribute("switch", "");
    switchLabel = document.createElement("label");
    switchLabel.setAttribute("aria-hidden", "true");
    switchLabel.style.display = "none";
    switchLabel.append(input);
    document.head.append(switchLabel);
  }
  switchLabel.click();
}
