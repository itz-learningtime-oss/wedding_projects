import Link from "next/link";
import type { ReactNode } from "react";

export function Panel({
  children,
  className = "",
  padded = true,
}: {
  children: ReactNode;
  className?: string;
  padded?: boolean;
}) {
  return <div className={`panel ${padded ? "p-5" : ""} ${className}`}>{children}</div>;
}

export function SectionTitle({
  eyebrow,
  title,
  action,
  description,
}: {
  eyebrow?: string;
  title: string;
  action?: ReactNode;
  description?: string;
}) {
  return (
    <div className="mb-4 flex items-start justify-between gap-4">
      <div>
        {eyebrow ? <div className="eyebrow mb-1">{eyebrow}</div> : null}
        <h2 className="display text-lg text-[var(--studio-ink)]">{title}</h2>
        {description ? <p className="mt-1 max-w-2xl text-[13px] text-[var(--studio-muted)]">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}

export function Stat({ label, value, hint }: { label: string; value: ReactNode; hint?: string }) {
  return (
    <div className="panel-flat p-4">
      <div className="eyebrow">{label}</div>
      <div className="display mt-2 text-2xl">{value}</div>
      {hint ? <div className="mt-1 text-[11px] text-[var(--studio-faint)]">{hint}</div> : null}
    </div>
  );
}

export function EmptyState({
  title,
  message,
  action,
}: {
  title: string;
  message: string;
  action?: ReactNode;
}) {
  return (
    <div className="panel flex flex-col items-center justify-center gap-3 px-6 py-14 text-center">
      <h3 className="display text-lg">{title}</h3>
      <p className="max-w-md text-[13px] text-[var(--studio-muted)]">{message}</p>
      {action}
    </div>
  );
}

export function Tag({
  children,
  tone = "default",
}: {
  children: ReactNode;
  tone?: "default" | "accent" | "ok" | "warn" | "fail";
}) {
  const cls =
    tone === "accent" ? "chip chip-accent" : tone === "ok" ? "chip chip-ok" : tone === "warn" ? "chip chip-warn" : tone === "fail" ? "chip chip-fail" : "chip";
  return <span className={cls}>{children}</span>;
}

/** Honest implementation labelling (spec §120). */
export function StateTag({ state }: { state: "IMPLEMENTED" | "PLANNED" | "MOCK" | "NOT_IMPLEMENTED" }) {
  if (state === "IMPLEMENTED") return <Tag tone="ok">Live</Tag>;
  if (state === "PLANNED") return <Tag tone="warn">Planned</Tag>;
  if (state === "MOCK") return <Tag tone="warn">Mock</Tag>;
  return <Tag tone="fail">Not implemented</Tag>;
}

export function Progress({ value, total }: { value: number; total: number }) {
  const pct = total > 0 ? Math.min(100, Math.round((value / total) * 100)) : 0;
  return (
    <div className="track">
      <span style={{ width: `${pct}%` }} />
    </div>
  );
}

export function LinkButton({
  href,
  children,
  variant = "default",
  size,
}: {
  href: string;
  children: ReactNode;
  variant?: "default" | "primary" | "ghost";
  size?: "sm";
}) {
  const cls = `btn ${variant === "primary" ? "btn-primary" : variant === "ghost" ? "btn-ghost" : ""} ${size === "sm" ? "btn-sm" : ""}`;
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function KeyValue({ items }: { items: { label: string; value: ReactNode }[] }) {
  return (
    <dl className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item.label}>
          <dt className="eyebrow">{item.label}</dt>
          <dd className="mt-1 text-[13px] text-[var(--studio-ink)]">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
