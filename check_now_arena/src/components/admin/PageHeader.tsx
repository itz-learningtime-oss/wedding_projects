import type { ReactNode } from "react";

export default function PageHeader({
  eyebrow,
  title,
  desc,
  action,
}: {
  eyebrow?: string;
  title: string;
  desc?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && <p className="eyebrow text-[#b98a5e]">{eyebrow}</p>}
        <h1 className="mt-1 font-display text-4xl text-[#2b2320]">{title}</h1>
        {desc && <p className="mt-1 max-w-2xl text-sm text-[#7b6a5f]">{desc}</p>}
      </div>
      {action}
    </div>
  );
}

export function StatCard({ label, value, sub, tone }: { label: string; value: ReactNode; sub?: string; tone?: string }) {
  return (
    <div className="card p-5">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9c8a7b]">{label}</p>
      <p className="mt-2 font-display text-4xl" style={{ color: tone ?? "#2b2320" }}>{value}</p>
      {sub && <p className="mt-1 text-xs text-[#9c8a7b]">{sub}</p>}
    </div>
  );
}
