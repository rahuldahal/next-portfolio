import type { Metadata } from "next";
import Link from "next/link";
import { recentWriting } from "@/content";
import { SectionHeader, Tag, FormatDate } from "@/components/primitives";
import { RowBrace } from "@/components/RowBrace";
import { WritingTitle } from "@/components/WritingTitle";

export const metadata: Metadata = {
  title: "Writing",
  description: "Engineering articles on backend systems, databases, and infrastructure.",
  openGraph: { title: "Writing · Rahul Dahal", url: "/writing" },
  alternates: { canonical: "/writing" },
};

export default function WritingIndex() {
  const items = recentWriting();
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <SectionHeader index="writing" title="Engineering articles" />
      <p className="-mt-2 mb-2 text-sm text-muted-foreground">
        Project retrospectives and practical notes on building and operating software.
      </p>
      <ul className="divide-y divide-border">
        {items.map((w) => (
          <li key={w.slug} className="reveal">
            <Link href={`/writing/${w.slug}`} className="group relative block py-8">
              <RowBrace />
              <div className="flex items-baseline justify-between">
                <FormatDate date={w.date} />
                <span className="font-mono text-[10px] text-subtle">{w.readingTime} min</span>
              </div>
              <WritingTitle slug={w.slug}>
                <h2 className="mt-2 w-fit font-serif text-3xl leading-tight group-hover:text-accent">
                  {w.title}
                </h2>
              </WritingTitle>
              <p className="mt-2 text-muted-foreground">{w.summary}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {w.tags.map((t) => <Tag key={t} name={t} />)}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
