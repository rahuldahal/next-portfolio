"use client";

import { useEffect } from "react";
import { haptic, isHaptic } from "@/lib/haptics";

/**
 * One listener for the whole site. Links and buttons tick by default.
 * Set data-haptic to pick another pattern, or "none" to stay silent.
 */
export function Haptics() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const target = event.target.closest<HTMLElement>("[data-haptic], a[href], button");
      if (!target || target.dataset.haptic === "none") return;
      // Native switches already play the system haptic where there's no Vibration API.
      if (target.matches("input[switch]") && !navigator.vibrate) return;
      haptic(isHaptic(target.dataset.haptic) ? target.dataset.haptic : "tick");
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
