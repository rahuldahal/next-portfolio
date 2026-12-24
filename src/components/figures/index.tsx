import type { ComponentType } from "react";
import type { FigureName } from "@/content";
import { Adam7 } from "./Adam7";
import { NepalDay } from "./NepalDay";
import { LeaveLedger } from "./LeaveLedger";
import { TwoEditors } from "./TwoEditors";

const FIGURES: Record<FigureName, ComponentType> = {
  "nepal-day": NepalDay,
  "two-editors": TwoEditors,
  "leave-ledger": LeaveLedger,
  adam7: Adam7,
};

export function Figure({ name, caption }: { name: FigureName; caption: string }) {
  const Content = FIGURES[name];
  return (
    <figure className="figure">
      <div className="p-4 sm:p-5">
        <Content />
      </div>
      <figcaption className="border-t border-border px-4 py-3 text-sm text-muted-foreground sm:px-5">{caption}</figcaption>
    </figure>
  );
}
