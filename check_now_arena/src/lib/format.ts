export function formatDate(d: Date | string | null, opts?: Intl.DateTimeFormatOptions): string {
  if (!d) return "—";
  const date = typeof d === "string" ? new Date(d) : d;
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    ...opts,
  });
}

export function formatTime(d: Date | string | null): string {
  if (!d) return "—";
  const date = typeof d === "string" ? new Date(d) : d;
  return date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}

export function formatMoney(n: number | null | undefined): string {
  const v = Number(n ?? 0);
  return v.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

export function daysUntil(d: Date | string): number {
  const target = typeof d === "string" ? new Date(d) : d;
  const diff = target.getTime() - Date.now();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

export function countdownParts(d: Date | string): { days: number; hours: number; mins: number; secs: number } {
  const target = (typeof d === "string" ? new Date(d) : d).getTime();
  let diff = target - Date.now();
  if (diff < 0) diff = 0;
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);
  return { days, hours, mins, secs };
}

export function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

export function truncate(str: string, len = 120): string {
  if (str.length <= len) return str;
  return str.slice(0, len - 1) + "…";
}

export function formatDurationHours(d: Date | string): string {
  const date = typeof d === "string" ? new Date(d) : d;
  const h = date.getHours();
  const m = date.getMinutes();
  return `${String(h).padStart(2, "0")}h ${String(m).padStart(2, "0")}m`;
}
