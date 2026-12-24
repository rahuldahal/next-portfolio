"use client";

import { useEffect, useRef, useState } from "react";
import { haptic } from "@/lib/haptics";

const BASE = "total = price";
const ASHA = "total = price + delivery";
const BIKASH = "total = price * 1.13";

interface Frame {
  asha: string;
  bikash: string;
  file: string;
  version: number;
  log: string;
}

const start: Frame = { asha: BASE, bikash: BASE, file: BASE, version: 1, log: "Both editors have version 1 open." };
const typed: Frame = { ...start, asha: ASHA, bikash: BIKASH, log: "Both people type. Neither edit has been sent." };
const firstSave: Frame = {
  asha: ASHA,
  bikash: BIKASH,
  file: ASHA,
  version: 2,
  log: "Asha’s editor goes quiet for a second, then sends the whole file.",
};

const SCRIPTS = {
  overwrite: [
    typed,
    firstSave,
    {
      asha: BIKASH,
      bikash: BIKASH,
      file: BIKASH,
      version: 3,
      log: "Bikash’s copy lands next. The delivery charge is gone, and nobody saw an error.",
    },
  ],
  checked: [
    typed,
    firstSave,
    {
      ...firstSave,
      log: "Bikash’s save says “based on version 1”. The file is at 2, so the server refuses it.",
    },
  ],
} satisfies Record<string, Frame[]>;

const STEP_MS = 1500;

export function TwoEditors() {
  const [checked, setChecked] = useState(false);
  const [frame, setFrame] = useState<Frame>(start);
  const [playing, setPlaying] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const stop = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => stop, []);

  function reset(nextChecked: boolean) {
    stop();
    setPlaying(false);
    setFrame(start);
    setChecked(nextChecked);
  }

  function play() {
    stop();
    setPlaying(true);
    const script = checked ? SCRIPTS.checked : SCRIPTS.overwrite;
    script.forEach((next, index) => {
      timers.current.push(
        setTimeout(() => {
          setFrame(next);
          const last = index === script.length - 1;
          haptic(last ? "warn" : "tick");
          if (last) setPlaying(false);
        }, index * STEP_MS),
      );
    });
  }

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2">
        <Pane label="Asha’s editor" code={frame.asha} />
        <Pane label="Bikash’s editor" code={frame.bikash} />
      </div>
      <div className="mt-3">
        <Pane label={`Saved file, version ${frame.version}`} code={frame.file} strong />
      </div>
      <p className="mt-4 min-h-[3.25rem] text-sm text-muted-foreground" aria-live="polite">{frame.log}</p>
      <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button type="button" data-haptic="none" className="figure-button" disabled={playing} onClick={play}>
          {playing ? "Typing…" : "Type in both editors"}
        </button>
        <label className="flex cursor-pointer items-center gap-2 text-sm">
          <input
            type="checkbox"
            data-haptic="toggle"
            className="size-4 accent-accent"
            checked={checked}
            onChange={(event) => reset(event.target.checked)}
          />
          Check the version before saving
        </label>
      </div>
    </div>
  );
}

function Pane({ label, code, strong }: { label: string; code: string; strong?: boolean }) {
  return (
    <div className={`rounded-md border bg-background px-3 py-2.5 ${strong ? "border-border-strong" : "border-border"}`}>
      <div className="figure-label">{label}</div>
      <div className="mt-1 overflow-x-auto whitespace-nowrap font-mono text-[13px]">
        <span key={code} className="rise inline-block">{code}</span>
      </div>
    </div>
  );
}
