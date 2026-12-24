"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { RollingNumber } from "@/components/RollingNumber";

// Nepal has one time zone, and this is its standard name.
const format = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kathmandu",
  hour: "2-digit",
  minute: "2-digit",
});

function subscribe(notify: () => void) {
  const timer = setInterval(notify, 1000);
  return () => clearInterval(timer);
}

/** Local time for anyone deciding whether to expect a reply. */
export function LocalClock() {
  const time = useSyncExternalStore(subscribe, () => format.format(new Date()), () => "--:--");

  return (
    <Link href="/writing/attendance-before-sunrise" className="font-mono text-xs text-subtle hover:text-accent">
      <RollingNumber value={time} /> in Biratnagar, UTC+05:45
    </Link>
  );
}
