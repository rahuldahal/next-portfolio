import { ViewTransition, type ReactNode } from "react";

/** Shares an article's title between lists and the article page, so it moves instead of cutting. */
export function WritingTitle({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <ViewTransition name={`writing-${slug}`} share="title" default="none">
      {children}
    </ViewTransition>
  );
}
