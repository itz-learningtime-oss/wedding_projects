"use client";

import { useEffect, useState } from "react";
import { countdownParts } from "@/lib/format";

export default function Countdown({ date }: { date: Date }) {
  const [p, setP] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  useEffect(() => {
    setP(countdownParts(date));
    const t = setInterval(() => setP(countdownParts(date)), 1000);
    return () => clearInterval(t);
  }, [date]);

  const cells = [
    { v: p.days, l: "Days" },
    { v: p.hours, l: "Hours" },
    { v: p.mins, l: "Minutes" },
    { v: p.secs, l: "Seconds" },
  ];

  return (
    <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
      {cells.map((c) => (
        <div
          key={c.l}
          className="w-[76px] rounded-2xl border border-white/25 bg-white/10 px-2 py-4 text-center backdrop-blur sm:w-[96px]"
        >
          <div className="font-display text-3xl font-semibold tabular-nums text-white sm:text-5xl">{c.v}</div>
          <div className="mt-1 text-[11px] uppercase tracking-[0.2em] text-white/70">{c.l}</div>
        </div>
      ))}
    </div>
  );
}
