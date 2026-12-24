"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, useState } from "react";

const NAV = [
  { href: "/work", label: "Work" },
  { href: "/writing", label: "Writing" },
  { href: "/notes", label: "Notes" },
  { href: "/about", label: "About" },
] as const;

/** One pair of braces rests on the current page and slides to whatever the mouse is over. */
export function NavLinks() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  const active = NAV.findIndex((n) => pathname === n.href || pathname.startsWith(`${n.href}/`));
  const target = hovered ?? active;

  useLayoutEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const link = nav.querySelectorAll("a")[target];
    if (!link) {
      delete nav.dataset.braces;
      return;
    }
    // Coming out of hiding they appear in place. Only a visible pair slides.
    nav.dataset.braces = nav.dataset.braces ? "slide" : "place";
    nav.style.setProperty("--brace-start", `${link.offsetLeft}px`);
    nav.style.setProperty("--brace-end", `${link.offsetLeft + link.offsetWidth}px`);
  }, [target]);

  return (
    <nav
      ref={navRef}
      aria-label="Main"
      onPointerLeave={() => setHovered(null)}
      className="nav-links relative flex items-center text-sm"
    >
      {NAV.map((n, index) => (
        <Link
          key={n.href}
          href={n.href}
          aria-current={index === active ? "page" : undefined}
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") setHovered(index);
          }}
          className="rounded-md px-1.5 py-1.5 min-[360px]:px-2 sm:px-2.5 text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:text-foreground"
        >
          {n.label}
        </Link>
      ))}
      <span aria-hidden className="nav-brace nav-brace-start">{"{"}</span>
      <span aria-hidden className="nav-brace nav-brace-end">{"}"}</span>
    </nav>
  );
}
