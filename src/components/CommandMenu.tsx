"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import type { Command } from "@/content/commands";
import { haptic } from "@/lib/haptics";
import { useTheme } from "@/lib/theme-context";

const OPEN_EVENT = "command-menu:open";

export function SearchButton({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label="Search this site"
      aria-keyshortcuts="/ Meta+K Control+K"
      className={className}
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
    >
      {children}
    </button>
  );
}

function isTyping(target: EventTarget | null) {
  return target instanceof HTMLElement && target.closest("input, textarea, select, [contenteditable]") !== null;
}

export function CommandMenu({ items }: { items: Command[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const [status, setStatus] = useState("");
  const router = useRouter();
  const { toggle } = useTheme();
  const id = useId();

  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = items.filter((item) => {
    const text = `${item.label} ${item.hint}`.toLowerCase();
    return terms.every((term) => text.includes(term));
  });

  useEffect(() => {
    const open = () => {
      if (dialogRef.current?.open) return;
      setQuery("");
      setSelected(0);
      setStatus("");
      dialogRef.current?.showModal();
    };
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      const commandK = event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey);
      const slash = event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey && !isTyping(event.target);
      if (!commandK && !slash) return;
      event.preventDefault();
      open();
    };
    window.addEventListener(OPEN_EVENT, open);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener(OPEN_EVENT, open);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    listRef.current?.querySelector("[aria-selected=true]")?.scrollIntoView({ block: "nearest" });
  }, [selected]);

  const close = () => dialogRef.current?.close();

  async function run(item: Command | undefined) {
    if (!item) return;
    if (item.kind === "copy") {
      try {
        await navigator.clipboard.writeText(item.value);
        haptic("success");
        setStatus(`Copied ${item.value}`);
      } catch {
        haptic("warn");
        setStatus(`Couldn’t copy. The address is ${item.value}`);
      }
      return;
    }
    close();
    if (item.kind === "theme") toggle();
    else if (item.href.startsWith("/")) router.push(item.href);
    else window.open(item.href, "_blank", "noopener,noreferrer");
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing) return;
    if (event.key === "Enter") {
      event.preventDefault();
      void run(matches[selected]);
    } else if ((event.key === "ArrowDown" || event.key === "ArrowUp") && matches.length) {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setSelected((selected + step + matches.length) % matches.length);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="Search this site"
      className="command-menu"
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className="flex items-center gap-3 border-b border-border px-4">
        <span aria-hidden className="font-mono text-accent">/</span>
        <input
          type="text"
          role="combobox"
          aria-expanded
          aria-controls={`${id}-list`}
          aria-activedescendant={matches[selected] ? `${id}-${selected}` : undefined}
          aria-label="Search pages, articles, and notes"
          placeholder="Search pages, articles, and notes"
          autoComplete="off"
          spellCheck={false}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setSelected(0);
            setStatus("");
          }}
          onKeyDown={onKeyDown}
          className="h-13 w-full bg-transparent text-base outline-none placeholder:text-subtle"
        />
        <button type="button" onClick={close} className="font-mono text-[11px] text-subtle hover:text-foreground">
          esc
        </button>
      </div>
      <ul ref={listRef} id={`${id}-list`} role="listbox" aria-label="Results" className="max-h-80 overflow-y-auto overscroll-contain p-2">
        {matches.map((item, index) => (
          <li
            key={`${item.hint}:${item.label}`}
            id={`${id}-${index}`}
            role="option"
            aria-selected={index === selected}
            data-haptic={item.kind === "copy" ? "none" : "tick"}
            onPointerMove={() => setSelected(index)}
            onClick={() => void run(item)}
            className="flex cursor-pointer items-baseline justify-between gap-4 rounded-md px-3 py-2 text-muted-foreground aria-selected:bg-surface-2 aria-selected:text-foreground"
          >
            <span className="min-w-0 truncate">{item.label}</span>
            <span className="font-mono text-[11px] text-subtle">{item.hint}</span>
          </li>
        ))}
      </ul>
      <p role="status" className="px-5 text-sm text-muted-foreground not-empty:border-t not-empty:border-border not-empty:py-3">
        {status || (matches.length === 0 ? `Nothing here matches “${query}”.` : "")}
      </p>
    </dialog>
  );
}
