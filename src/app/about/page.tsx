import type { Metadata } from "next";
import Link from "next/link";
import { products, profile, yukta } from "@/content";
import { SectionHeader } from "@/components/primitives";
import { SocialIcon } from "@/components/SocialIcon";

export const metadata: Metadata = {
  title: "About",
  description: "Rahul Dahal’s engineering work at Yukta Applications, teaching at CS50x Nepal, and independent projects.",
  openGraph: { title: "About · Rahul Dahal", url: "/about" },
  alternates: { canonical: "/about" },
};

const [yedu, yafe] = products;

export default function About() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <SectionHeader index="about" title="About me" />

      <section className="mt-2 space-y-5 text-lg leading-relaxed">
        <p>
          I’m Rahul Dahal, co-founder and CTO of{" "}
          <a className="text-accent hover:underline" href={yukta.href}>{yukta.name}</a>, based in {profile.location}.
          I’ve been working with JavaScript since 2018, across browsers, backend services, and cloud infrastructure.
        </p>

        <h2 className="pt-5 text-2xl">Yukta Applications</h2>
        <p>
          I joined Yukta in April 2024 as a Senior Software Engineer and became
          Principal Software Engineer in February 2025. As co-founder and CTO,
          I now set the technical direction and look after our infrastructure.
        </p>
        <p>
          We build <a className="text-accent hover:underline" href={yedu.href}>YEDU ↗</a> for
          schools and colleges, and <a className="text-accent hover:underline" href={yafe.href}>YAFE ↗</a>{" "}
          for cafés and restaurants. My work goes from client meetings to
          backend architecture, cloud infrastructure, and mentoring engineers.
        </p>
        <p>
          <Link href="/work" className="text-accent hover:underline">What we build and what I do there →</Link>
        </p>
        <p className="text-base text-muted-foreground">
          Previously, I worked on ERP features at Leapfrog Technology as an
          Associate Software Engineer (2021–2022) and built JavaScript
          applications at Smartforce (2020–2021).
        </p>

        <h2 className="pt-5 text-2xl">Teaching and community</h2>
        <p>
          I completed Harvard’s CS50x through edX in 2023. In February and
          March 2024, I returned to the material as an instructor for the
          first season of CS50x Nepal. I taught web development, designed
          assignments, and helped students debug their projects one-on-one.
        </p>
        <p>
          I also took part in the AWS and generative AI bootcamp at Kantipur
          Engineering College. For developers getting started with web systems,
          I’ve written about{" "}
          <a className="text-accent hover:underline" href="https://www.linkedin.com/pulse/diving-deeper-http-10-11-protocols-rahul-dahal-vljxf/">HTTP 1.0 and 1.1</a>{" "}
          and <a className="text-accent hover:underline" href="https://www.linkedin.com/feed/update/urn:li:activity:7200100258985512962/">how SaaS works</a>.
        </p>
        <h2 className="pt-5 text-2xl">Selected projects</h2>
        <p><a className="text-accent hover:underline" href="https://github.com/rahuldahal/syncode">Syncode ↗</a> is a collaborative browser editor. I worked on the invitation flow that connects two editors and handles disconnects during a pairing session.</p>
        <p><a className="text-accent hover:underline" href="https://github.com/ennoia-labs/noteit">Noteit ↗</a> helps students find course material. I worked on the query that retrieves notes for a semester and credits each contributor.</p>
        <p className="text-base">
          <Link href="/writing" className="text-accent hover:underline">Read my engineering articles →</Link>
        </p>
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
