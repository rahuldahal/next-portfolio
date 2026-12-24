import Link from "next/link";
import { products, profile, recentWriting, yukta } from "@/content";
import { FormatDate } from "@/components/primitives";
import { SocialIcon } from "@/components/SocialIcon";
import { Portrait } from "@/components/Portrait";
import { RowBrace } from "@/components/RowBrace";
import { WritingTitle } from "@/components/WritingTitle";

const [bioStart, bioEnd] = profile.bio.split(yukta.name);

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-5 sm:px-8">
      <section className="grid items-center gap-8 border-b border-border py-10 md:grid-cols-[1.15fr_1fr] md:py-14">
        <div>
          <p className="rise font-mono text-xs uppercase tracking-widest text-accent">{profile.role} · {profile.location}</p>
          <h1 className="rise mt-4 text-5xl tracking-[-.055em] [--step:1] sm:text-7xl">{profile.name}</h1>
          <p className="rise mt-5 max-w-lg text-lg leading-relaxed [--step:2] text-muted-foreground">
            {bioStart}<a href={yukta.href} className="text-foreground underline decoration-accent underline-offset-4 hover:text-accent">{yukta.name}</a>{bioEnd}
          </p>
          <div className="rise mt-7 flex flex-wrap gap-6 text-sm [--step:3]">
            {profile.socials.filter(s => ["GitHub", "LinkedIn", "Instagram", "Email"].includes(s.label)).map(s => (
              <a key={s.label} href={s.href} className="flex items-center gap-2 transition-colors hover:text-accent active:text-accent">
                <SocialIcon label={s.label} size={17} />{s.label}
              </a>
            ))}
          </div>
        </div>
        <Portrait />
      </section>
      <section className="border-b border-border pt-11 pb-5">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-2xl">What we’re building</h2>
          <Link href="/work" className="text-sm text-accent hover:underline">My work at Yukta →</Link>
        </div>
        <div className="divide-y divide-border">
          {products.map((product) => (
            <a key={product.name} href={product.href} className="reveal group relative grid items-baseline gap-2 py-6 sm:grid-cols-[9rem_1fr_auto]">
              <RowBrace />
              <span className="font-mono text-[11px] text-subtle">{product.field}</span>
              <div>
                <h3 className="w-fit text-xl group-hover:text-accent">{product.name}</h3>
                <p className="mt-2 max-w-xl text-muted-foreground">{product.summary}</p>
              </div>
              <span aria-hidden className="row-arrow hidden text-xl text-subtle group-hover:text-accent sm:block">↗</span>
            </a>
          ))}
        </div>
      </section>
      <section className="pt-11">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-2xl">Recent writing</h2>
          <Link href="/writing" className="text-sm text-accent hover:underline">All articles →</Link>
        </div>
        <div className="divide-y divide-border">
          {recentWriting().slice(0, 4).map(w => (
            <Link key={w.slug} href={`/writing/${w.slug}`} className="reveal group relative grid items-baseline gap-2 py-6 sm:grid-cols-[9rem_1fr_auto]">
              <RowBrace />
              <FormatDate date={w.date} />
              <div>
                <WritingTitle slug={w.slug}><h3 className="w-fit text-xl group-hover:text-accent">{w.title}</h3></WritingTitle>
                <p className="mt-2 max-w-xl text-muted-foreground">{w.summary}</p>
              </div>
              <span aria-hidden className="row-arrow hidden text-xl text-subtle group-hover:text-accent sm:block">→</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
