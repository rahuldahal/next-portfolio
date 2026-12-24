"use client";

import { useState } from "react";
import { RollingNumber } from "@/components/RollingNumber";
import { haptic } from "@/lib/haptics";

const ALLOWANCE = 15;
const REQUESTS = [
  { id: "dashain", reason: "Dashain", days: 5 },
  { id: "wedding", reason: "Sister’s wedding", days: 7 },
  { id: "exam", reason: "Entrance exam", days: 6 },
];

export function LeaveLedger() {
  const [approved, setApproved] = useState<string[]>([]);
  const [refused, setRefused] = useState<string | null>(null);

  const used = REQUESTS.filter((r) => approved.includes(r.id)).reduce((sum, r) => sum + r.days, 0);
  const balance = ALLOWANCE - used;

  function toggle(request: (typeof REQUESTS)[number]) {
    if (approved.includes(request.id)) {
      haptic("tick");
      setRefused(null);
      setApproved(approved.filter((id) => id !== request.id));
    } else if (request.days > balance) {
      haptic("warn");
      setRefused(`${request.reason} needs ${request.days} days and ${balance} are left.`);
    } else {
      haptic("success");
      setRefused(null);
      setApproved([...approved, request.id]);
    }
  }

  return (
    <div>
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="figure-label">
            <th className="pb-2 font-normal">Request</th>
            <th className="pb-2 font-normal">Days</th>
            <th className="pb-2 font-normal">remaining</th>
            <th className="pb-2"><span className="sr-only">Decision</span></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border border-y border-border">
          {REQUESTS.map((request) => {
            const isApproved = approved.includes(request.id);
            return (
              <tr key={request.id}>
                <td className="py-2.5 pr-2">{request.reason}</td>
                <td className="font-mono tabular-nums">{request.days}</td>
                <td className="font-mono tabular-nums text-subtle">15</td>
                <td className="text-right">
                  <button
                    type="button"
                    data-haptic="none"
                    aria-pressed={isApproved}
                    aria-label={`Approve ${request.reason}`}
                    onClick={() => toggle(request)}
                    className={`figure-button ${isApproved ? "border-accent! text-accent" : ""}`}
                  >
                    {isApproved ? "Approved" : "Approve"}
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="mt-4 text-sm" aria-live="polite">
        <span className="font-mono tabular-nums">{ALLOWANCE} − {used} = <strong className="text-accent"><RollingNumber value={String(balance)} /></strong></span>
        <span className="text-muted-foreground"> {refused ?? "days left, counted from approved requests."}</span>
      </p>
    </div>
  );
}
