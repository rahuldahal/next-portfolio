import Link from "next/link";
import { profile, recentWriting } from "@/content";
import { FormatDate } from "@/components/primitives";
import { SocialIcon } from "@/components/SocialIcon";
import { Range } from "@/components/Range";

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-5 sm:px-8">
      <section className="grid items-center gap-6 border-b border-border py-12 md:grid-cols-[1.15fr_1fr] md:py-20">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-accent">Software engineer · Nepal</p>
          <h1 className="mt-4 text-5xl tracking-[-.055em] sm:text-7xl">{profile.name}</h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">{profile.bio}</p>
          <div className="mt-7 flex flex-wrap gap-6 text-sm">
            {profile.socials.filter(s => ["GitHub","LinkedIn","Email"].includes(s.label)).map(s => (
              <a key={s.label} href={s.href} className="flex items-center gap-2 hover:text-accent">
                <SocialIcon label={s.label} size={17} />{s.label}
              </a>
            ))}
          </div>
        </div>
        <div className="mx-auto w-full max-w-xs md:max-w-none"><Range /></div>
      </section>
      <section className="pt-11">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-2xl">Recent writing</h2>
          <Link href="/writing" className="text-sm text-accent hover:underline">All articles →</Link>
        </div>
        <div className="divide-y divide-border">
          {recentWriting().slice(0, 4).map(w => (
            <Link key={w.slug} href={`/writing/${w.slug}`} className="group grid items-baseline gap-2 py-6 sm:grid-cols-[9rem_1fr_auto]">
              <FormatDate date={w.date} />
              <div>
                <h3 className="text-xl group-hover:text-accent">{w.title}</h3>
                <p className="mt-2 max-w-xl text-muted-foreground">{w.summary}</p>
              </div>
              <span aria-hidden className="hidden text-xl text-subtle group-hover:text-accent sm:block">→</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
