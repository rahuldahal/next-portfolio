import type { Metadata } from "next";
import Link from "next/link";
import { milestones, products, yukta } from "@/content";
import { SectionHeader } from "@/components/primitives";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Rahul Dahal is co-founder and CTO of Yukta Applications in Nepal, the company behind YEDU for schools and YAFE for cafés and restaurants.",
  openGraph: { title: "Building Yukta · Rahul Dahal", url: "/work" },
  alternates: { canonical: "/work" },
};

const link = "text-accent hover:underline";
const row = "grid gap-1.5 py-5 sm:grid-cols-[8rem_1fr] sm:gap-4";
const label = "font-mono text-xs leading-7 text-subtle";

export default function Work() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <SectionHeader index="work" title="Building Yukta" />

      <div className="mt-2 space-y-5 text-lg leading-relaxed">
        <p>
          <a href={yukta.href} className={link}>{yukta.name} ↗</a> is a software company in Biratnagar, Nepal,
          with a team of more than 15 people. We build products for places that still run on paper registers
          and spreadsheets, starting with schools and restaurants. I’m a co-founder and the CTO.
        </p>
        <p className="text-base text-muted-foreground">
          The name, <span lang="sa">युक्ता</span>, is Sanskrit for “suitable” or “joined”.
        </p>
      </div>

      <section className="mt-12">
        <h2 className="text-2xl">What we build</h2>
        <div className="mt-3 divide-y divide-border">
          {products.map((product) => (
            <article key={product.name} className="reveal py-7">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-xl">
                  <a href={product.href} className="hover:text-accent">{product.name}</a>
                </h3>
                <span className="font-mono text-xs text-subtle">{product.status}</span>
              </div>
              <p className="mt-1 text-muted-foreground">{product.kind}</p>
              <p className="mt-4 text-lg leading-relaxed">{product.detail}</p>
              <ol aria-label={`What ${product.name} handles, in order`} className="mt-5 flex flex-wrap gap-y-1 font-mono text-xs text-muted-foreground">
                {product.flow.map((step, index) => (
                  <li key={step}>
                    {index > 0 && <span aria-hidden className="px-2 text-accent">→</span>}
                    {step}
                  </li>
                ))}
              </ol>
              <p className="mt-5 flex flex-wrap gap-x-5 gap-y-1">
                <a href={product.href} className={link}>Visit {product.site} ↗</a>
                <a href={product.features} className={link}>{product.name} features ↗</a>
              </p>
            </article>
          ))}
        </div>
        <p className="border-t border-border pt-6 text-muted-foreground">
          Yukta also builds <a href={yukta.services} className={link}>custom software</a> for other businesses
          and runs a <a href={yukta.traineeship} className={link}>paid traineeship</a> in Biratnagar.
        </p>
      </section>

      <section className="mt-14">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-2xl">What I do there</h2>
          <a href={yukta.me} className={`text-sm ${link}`}>Team profile ↗</a>
        </div>
        <dl className="mt-3 divide-y divide-border text-lg leading-relaxed">
          <div className={row}>
            <dt className={label}>Direction</dt>
            <dd>I set the technical strategy, and I keep it tied to what our customers and the business need.</dd>
          </div>
          <div className={row}>
            <dt className={label}>Architecture</dt>
            <dd>
              I meet with clients to understand how their teams work. Then I help engineers decide how to
              model those workflows, where services should share data, and how to test changes before
              release. <Link href="/writing/erp-approval-rules" className={link}>This purchase order example</Link>{" "}
              shows how I go about it.
            </dd>
          </div>
          <div className={row}>
            <dt className={label}>Infrastructure</dt>
            <dd>
              I manage our cloud services, deployment pipelines, and reliability. I focus on making
              applications faster and keeping costs down as usage grows.
            </dd>
          </div>
          <div className={row}>
            <dt className={label}>People</dt>
            <dd>I mentor junior engineers and help teams set standards for code reviews.</dd>
          </div>
          <div className={row}>
            <dt className={label}>Hands-on</dt>
            <dd>Node.js, TypeScript, PostgreSQL, and AWS.</dd>
          </div>
        </dl>
      </section>

      <section className="mt-14">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-2xl">How we got here</h2>
          <a href={yukta.journey} className={`text-sm ${link}`}>Yukta’s journey ↗</a>
        </div>
        <ol className="mt-3 divide-y divide-border">
          {milestones.map(({ year, company = [], me = [] }) => (
            <li key={year} className={row}>
              <span className={label}>{year}</span>
              <div className="space-y-2 text-lg leading-relaxed">
                {company.map((text) => <p key={text} className="text-muted-foreground">{text}</p>)}
                {me.map(({ when, text }) => (
                  <p key={text}>
                    {when && <span className="mr-2 font-mono text-xs text-accent">{`{${when}}`}</span>}
                    {text}
                  </p>
                ))}
              </div>
            </li>
          ))}
        </ol>
        <p className="border-t border-border pt-5 text-sm text-subtle">
          Company figures are from <a href={yukta.facts} className="underline hover:text-accent">Yukta’s facts page</a>, December 2026.
        </p>
      </section>
    </div>
  );
}
