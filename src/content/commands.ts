import { products, profile, recentNotes, recentWriting, yukta } from "@/content";

export type Command =
  | { kind: "go"; label: string; hint: string; href: string }
  | { kind: "theme"; label: string; hint: string }
  | { kind: "copy"; label: string; hint: string; value: string };

/** Everything the command menu can do. Built on the server so article bodies stay out of the bundle. */
export function commands(): Command[] {
  const pages = ["Work", "Writing", "Notes", "About", "Packages", "People", "Links"].map(
    (label): Command => ({ kind: "go", label, hint: "page", href: `/${label.toLowerCase()}` }),
  );
  const email = profile.socials.find((s) => s.label === "Email");
  const github = profile.socials.find((s) => s.label === "GitHub");

  return [
    { kind: "go", label: "Home", hint: "page", href: "/" },
    ...pages,
    ...[yukta, ...products].map(
      ({ name, href }): Command => ({ kind: "go", label: name, hint: "website", href }),
    ),
    ...recentWriting().map(
      (w): Command => ({ kind: "go", label: w.title, hint: "writing", href: `/writing/${w.slug}` }),
    ),
    ...recentNotes().map(
      (n): Command => ({ kind: "go", label: n.title, hint: "note", href: `/notes/${n.slug}` }),
    ),
    { kind: "theme", label: "Switch theme", hint: "action" },
    ...(email ? [{ kind: "copy", label: "Copy email address", hint: "action", value: email.handle } as const] : []),
    ...(github ? [{ kind: "go", label: "Open GitHub", hint: "action", href: github.href } as const] : []),
  ];
}
