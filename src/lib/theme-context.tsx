"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";

type Theme = "dark" | "light";
type Point = { x: number; y: number };

const ThemeContext = createContext<{
  theme: Theme;
  /** Switches theme, revealing the new one from `origin` where the browser supports it. */
  toggle: (origin?: Point) => void;
}>({ theme: "dark", toggle: () => {} });

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const stored = localStorage.getItem("theme") as Theme | null;
    if (stored === "light") {
      const frame = requestAnimationFrame(() => setTheme("light"));
      document.documentElement.classList.add("light");
      return () => cancelAnimationFrame(frame);
    }
  }, []);

  const toggle = (origin?: Point) => {
    const next = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    const apply = () => {
      flushSync(() => setTheme(next));
      root.classList.toggle("light", next === "light");
      localStorage.setItem("theme", next);
    };

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still || !document.startViewTransition) {
      apply();
      return;
    }

    root.style.setProperty("--reveal-x", `${origin?.x ?? innerWidth / 2}px`);
    root.style.setProperty("--reveal-y", `${origin?.y ?? 0}px`);
    root.classList.add("theme-reveal");
    const done = () => root.classList.remove("theme-reveal");
    document.startViewTransition(apply).finished.then(done, done);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
