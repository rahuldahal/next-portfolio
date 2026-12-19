import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV = [
  { href: "/writing", label: "Writing" },
  { href: "/notes", label: "Notes" },
  { href: "/about", label: "About" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-17 max-w-5xl items-center justify-between gap-1 px-4 sm:px-8">
        <Link href="/" aria-label="Rahul Dahal home" className="group flex items-center gap-3">
          <span aria-hidden style={{ background: "url(/logo.svg) center/contain" }} className="size-10 sm:size-12" />
          <span className="hidden sm:block font-serif text-lg font-semibold leading-none">Rahul Dahal</span>
        </Link>

        <div className="flex items-center gap-1">
          <nav className="flex items-center text-sm">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className="rounded-md px-2 py-1.5 text-muted-foreground transition-colors hover:bg-surface-2 hover:text-foreground"
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
