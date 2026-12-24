"use client";

import { IconCheck, IconCopy } from "@tabler/icons-react";
import { useEffect, useRef, useState } from "react";
import { haptic } from "@/lib/haptics";

export function CodeBlock({ text, lang }: { text: string; lang?: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(text);
      haptic("success");
      setState("copied");
    } catch {
      haptic("warn");
      setState("failed");
    }
    timer.current = setTimeout(() => setState("idle"), 1600);
  }

  return (
    <div className="code-block">
      <div className="flex items-center justify-between px-[1.2em] pt-2.5 font-mono text-[11px] text-subtle">
        <span>{lang ?? "text"}</span>
        <button
          type="button"
          data-haptic="none"
          data-state={state}
          onClick={copy}
          className="copy-button flex items-center gap-1.5 transition duration-150 hover:text-accent active:scale-[0.97]"
        >
          <span aria-hidden className="grid *:col-start-1 *:row-start-1">
            <IconCopy size={13} stroke={1.75} className="copy-icon" />
            <IconCheck size={13} stroke={2.25} className="copy-icon copy-icon-done text-accent" />
          </span>
          <span aria-live="polite">{{ idle: "copy", copied: "copied", failed: "couldn’t copy" }[state]}</span>
        </button>
      </div>
      <pre>
        <code>{text}</code>
      </pre>
    </div>
  );
}
