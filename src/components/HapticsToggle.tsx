"use client";

import { useSyncExternalStore } from "react";
import { canVibrate, hapticsEnabled, setHapticsEnabled, subscribeHaptics } from "@/lib/haptics";

type State = "hidden" | "on" | "off";

const read = (): State => (canVibrate() ? (hapticsEnabled() ? "on" : "off") : "hidden");

/** Only appears on devices that can vibrate. */
export function HapticsToggle() {
  const state = useSyncExternalStore<State>(subscribeHaptics, read, () => "hidden");
  if (state === "hidden") return null;

  return (
    <button
      type="button"
      aria-pressed={state === "on"}
      onClick={() => setHapticsEnabled(state === "off")}
      className="hover:text-accent"
    >
      Haptics {state}
    </button>
  );
}
