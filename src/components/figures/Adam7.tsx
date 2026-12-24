"use client";

import { useState } from "react";
import { Portrait } from "@/components/Portrait";
import { ADAM7_BLOCKS, ADAM7_ORDER } from "@/lib/adam7";
import { haptic } from "@/lib/haptics";

export function Adam7() {
  const [pass, setPass] = useState(3);
  const known = ADAM7_ORDER.flat().filter((p) => p <= pass).length;
  const block = ADAM7_BLOCKS[pass - 1];

  return (
    <div className="grid items-center gap-8 sm:grid-cols-2">
      <div>
        <div
          role="img"
          aria-label={`After pass ${pass}, ${known} of the 64 pixels in a tile have arrived.`}
          className="grid grid-cols-8 gap-0.5"
        >
          {ADAM7_ORDER.flat().map((order, index) => (
            <span
              key={index}
              className={`grid aspect-square place-items-center rounded-[2px] font-mono text-[11px] transition-colors duration-200 ${
                order === pass
                  ? "bg-accent text-accent-foreground"
                  : order < pass
                    ? "bg-border-strong text-foreground"
                    : "bg-surface-2 text-subtle"
              }`}
            >
              {order}
            </span>
          ))}
        </div>
        <label className="mt-3 block">
          <span className="flex justify-between font-mono text-xs text-muted-foreground tabular-nums">
            <span>pass {pass}</span>
            <span>{known}/64 pixels, {block.w}×{block.h} blocks</span>
          </span>
          <input
            type="range"
            className="scrub"
            min={1}
            max={7}
            step={1}
            value={pass}
            aria-label="Adam7 pass"
            onChange={(event) => {
              haptic("tick");
              setPass(event.target.valueAsNumber);
            }}
          />
        </label>
      </div>
      <div className="pb-6">
        <Portrait className="w-52" />
      </div>
    </div>
  );
}
