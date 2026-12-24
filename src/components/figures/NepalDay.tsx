"use client";

import { useState } from "react";
import { haptic } from "@/lib/haptics";

// Nepal has one time zone, and this is its standard name.
const ZONE = "Asia/Kathmandu";
const OFFSET_MINUTES = 5 * 60 + 45;
const DAY_MINUTES = 24 * 60;
// Midnight in Nepal at the start of Tuesday, 1 December 2026.
const MIDNIGHT = Date.UTC(2026, 11, 1) - OFFSET_MINUTES * 60_000;

const clock = new Intl.DateTimeFormat("en-GB", { timeZone: ZONE, hour: "2-digit", minute: "2-digit" });
const localDate = new Intl.DateTimeFormat("en-CA", { timeZone: ZONE });
const boundary = (OFFSET_MINUTES / DAY_MINUTES) * 100;

export function NepalDay() {
  const [minutes, setMinutes] = useState(5 * 60);
  const now = new Date(MIDNIGHT + minutes * 60_000);
  const expected = localDate.format(now);
  const stored = now.toISOString().split("T")[0];
  const wrong = stored !== expected;

  function onChange(next: number) {
    if (next < OFFSET_MINUTES !== minutes < OFFSET_MINUTES) haptic("toggle");
    setMinutes(next);
  }

  return (
    <div>
      <label className="block">
        <span className="figure-label">Time on the teacher’s phone</span>
        <span className="block text-4xl font-semibold tracking-tight tabular-nums">{clock.format(now)}</span>
        <input
          type="range"
          className="scrub mt-1"
          min={0}
          max={DAY_MINUTES - 5}
          step={5}
          value={minutes}
          aria-valuetext={`${clock.format(now)} in Biratnagar`}
          onChange={(event) => onChange(event.target.valueAsNumber)}
          style={{
            "--track": `linear-gradient(to right, var(--accent) ${boundary}%, var(--border-strong) ${boundary}%)`,
          } as React.CSSProperties}
        />
      </label>
      <dl className="mt-2 grid grid-cols-2 gap-4">
        <div>
          <dt className="figure-label">Date in Biratnagar</dt>
          <dd className="font-mono tabular-nums">{expected}</dd>
        </div>
        <div>
          <dt className="figure-label">Date the server looks up</dt>
          <dd className={`font-mono tabular-nums ${wrong ? "text-accent" : ""}`}>{stored}</dd>
        </div>
      </dl>
      <p className="mt-3 text-sm text-muted-foreground" aria-live="polite">
        {wrong ? "The server opens yesterday’s list. Yesterday was also last month." : "Both dates agree."}
      </p>
    </div>
  );
}
