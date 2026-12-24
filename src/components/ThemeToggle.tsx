"use client";

import { ThemeIcon } from "@/components/ThemeIcon";
import { useTheme } from "@/lib/theme-context";

// Safari draws this as a native switch and plays the system haptic when it's tapped.
const nativeSwitch = { switch: "" };

export function ThemeToggle() {
  const { theme, toggle } = useTheme();

  return (
    <label className="theme-toggle relative grid size-9 place-items-center rounded-md text-muted-foreground transition duration-150 active:scale-90 hover:bg-surface-2 hover:text-foreground">
      <input
        {...nativeSwitch}
        type="checkbox"
        role="switch"
        aria-label="Light theme"
        checked={theme === "light"}
        data-haptic="toggle"
        onChange={(event) => {
          const box = event.currentTarget.getBoundingClientRect();
          toggle({ x: box.left + box.width / 2, y: box.top + box.height / 2 });
        }}
        className="absolute inset-0 size-full cursor-pointer opacity-0"
      />
      <ThemeIcon />
    </label>
  );
}
