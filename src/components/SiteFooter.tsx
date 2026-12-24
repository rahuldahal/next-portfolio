import Link from "next/link";
import { profile } from "@/content";
import { SearchButton } from "@/components/CommandMenu";
import { HapticsToggle } from "@/components/HapticsToggle";
import { LocalClock } from "@/components/LocalClock";

export function SiteFooter() {
  return (
    <footer className="mx-auto mt-16 max-w-5xl px-5 sm:px-8">
      <div className="flex flex-wrap justify-between gap-5 border-t border-border py-8 text-sm text-muted-foreground">
        <div className="flex flex-col items-start gap-1.5">
          <a href="mailto:hi@rahuldahal.com.np" className="hover:text-accent">hi@rahuldahal.com.np</a>
          <LocalClock />
        </div>
        <nav aria-label="More" className="flex flex-wrap items-start gap-5">
          {["Packages", "People", "Links"].map(label => (
            <Link key={label} href={`/${label.toLowerCase()}`} className="hover:text-accent">{label}</Link>
          ))}
          {profile.socials.filter(s => ["X", "RSS"].includes(s.label)).map(s => (
            <a key={s.label} href={s.href} className="hover:text-accent">{s.label}</a>
          ))}
          <SearchButton className="hover:text-accent">Search</SearchButton>
          <HapticsToggle />
        </nav>
      </div>
    </footer>
  );
}
