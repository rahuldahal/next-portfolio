import Link from "next/link";
import { CommandMenu, SearchButton } from "@/components/CommandMenu";
import { Logo } from "@/components/Logo";
import { NavLinks } from "@/components/NavLinks";
import { ThemeToggle } from "@/components/ThemeToggle";
import { commands } from "@/content/commands";

export function SiteHeader() {
  return (
    <>
      <header className="site-header sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-17 max-w-5xl items-center justify-between gap-1 px-4 sm:px-8">
          <Link href="/" aria-label="Rahul Dahal home" className="group flex items-center gap-3">
            <Logo className="size-10 sm:size-12" />
            <span className="hidden sm:block font-serif text-lg font-semibold leading-none">Rahul Dahal</span>
          </Link>

          <div className="flex items-center gap-1">
            <NavLinks />
            <SearchButton className="mx-1 hidden size-6 items-center justify-center rounded border border-border-strong font-mono text-xs text-muted-foreground transition duration-150 hover:border-accent hover:text-accent active:scale-90 sm:flex">
              /
            </SearchButton>
            <ThemeToggle />
          </div>
        </div>
      </header>
      <CommandMenu items={commands()} />
    </>
  );
}
