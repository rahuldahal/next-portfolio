import type { Metadata } from "next";
import { profile } from "@/content";
import { SectionHeader } from "@/components/primitives";
import { SocialIcon } from "@/components/SocialIcon";

export const metadata: Metadata = {
  title: "About",
  description: "About Rahul Dahal, the site, and how it is built.",
  openGraph: { title: "About · Rahul Dahal", url: "/about" },
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <SectionHeader index="about" title="About me" />

      <section className="mt-2 space-y-5 text-lg leading-relaxed">
        <p>I’m Rahul Dahal, a software engineer based in Nepal.</p>
        <p>{profile.bio}</p>
        <p>I use NestJS for APIs, PostgreSQL and MongoDB for storage, and Redis. I also work on deployment pipelines with Docker and GitHub Actions.</p>
        <h2 className="pt-5 text-2xl">Selected projects</h2>
        <p><a className="text-accent hover:underline" href="https://github.com/rahuldahal/syncode">Syncode ↗</a> is a collaborative browser editor. I worked on the invitation flow that connects two editors and handles disconnects during a pairing session.</p>
        <p><a className="text-accent hover:underline" href="https://github.com/ennoia-labs/noteit">Noteit ↗</a> helps students find course material. I worked on the query that retrieves notes for a semester and credits each contributor.</p>
        <p>I write about the decisions behind those systems, from where to group a query result to how much state a server should keep in memory.</p>
      </section>

      <section className="mt-12">
        <div className="font-mono text-[11px] uppercase tracking-widest text-subtle">Elsewhere</div>
        <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {profile.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} className="flex items-center gap-3 rounded border border-border bg-surface/40 p-3 hover:border-border-strong hover:bg-surface" target={s.href.startsWith("http") ? "_blank" : undefined} rel={s.href.startsWith("http") ? "noreferrer" : undefined}>
                <SocialIcon label={s.label} size={18} />
                <div className="min-w-0">
                  <div className="text-sm">{s.label}</div>
                  <div className="truncate font-mono text-[11px] text-subtle">{s.handle}</div>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </section>

    </div>
  );
}
