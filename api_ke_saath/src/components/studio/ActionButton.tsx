"use client";

import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";

/**
 * Small client shim so server-rendered studio pages can trigger validated
 * server mutations without becoming client components themselves.
 */
export function ActionButton({
  url,
  body,
  children,
  method = "POST",
  variant = "default",
  size,
  confirmText,
  pendingText = "Working…",
  onDone,
}: {
  url: string;
  body?: Record<string, unknown>;
  children: ReactNode;
  method?: "POST" | "PATCH" | "DELETE";
  variant?: "default" | "primary" | "ghost" | "danger";
  size?: "sm";
  confirmText?: string;
  pendingText?: string;
  onDone?: (data: unknown) => void;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const cls = `btn ${
    variant === "primary" ? "btn-primary" : variant === "ghost" ? "btn-ghost" : variant === "danger" ? "btn-danger" : ""
  } ${size === "sm" ? "btn-sm" : ""}`;

  async function run() {
    if (confirmText && !confirm(confirmText)) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(url, {
        method,
        headers: body ? { "Content-Type": "application/json" } : undefined,
        body: body ? JSON.stringify(body) : undefined,
      });
      const json = await res.json().catch(() => ({ ok: res.ok }));
      if (!json.ok) setError(json.issues?.join(", ") ?? json.error ?? "Request failed");
      else onDone?.(json.data);
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Request failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <span className="inline-flex flex-col items-start gap-1">
      <button type="button" className={cls} onClick={run} disabled={busy}>
        {busy ? pendingText : children}
      </button>
      {error ? <span className="text-[11px] text-[var(--studio-fail)]">{error}</span> : null}
    </span>
  );
}
