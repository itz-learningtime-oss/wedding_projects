"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Tag } from "@/components/ui";

interface ProviderView {
  id: string;
  label: string;
  model: string;
  available: boolean;
  isDefault: boolean;
}

/**
 * Compact provider switcher used on the Analysis and Story pages.
 * Switching here changes the default used by both engines.
 */
export function ProviderSelector({ context }: { context: "analysis" | "story" }) {
  const [providers, setProviders] = useState<ProviderView[]>([]);
  const [active, setActive] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    void (async () => {
      const res = await fetch("/api/ai/providers");
      const json = await res.json();
      if (json.ok) {
        setProviders(json.data.providers);
        const def = (json.data.providers as ProviderView[]).find((p) => p.isDefault);
        setActive(def?.id ?? json.data.provider ?? "");
      }
    })();
  }, []);

  async function choose(id: string) {
    setBusy(true);
    const res = await fetch("/api/ai/active", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ providerId: id }),
    });
    const json = await res.json();
    setBusy(false);
    if (json.ok) {
      setActive(id);
      setProviders(json.data.providers);
    }
  }

  if (!providers.length) return null;
  const current = providers.find((p) => p.id === active);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-[12px] text-[var(--studio-faint)]">
        {context === "analysis" ? "Analysis engine:" : "Story engine:"}
      </span>
      <select
        className="select max-w-[220px]"
        value={active}
        disabled={busy}
        onChange={(e) => void choose(e.target.value)}
        aria-label={`AI provider for ${context}`}
      >
        {providers.map((p) => (
          <option key={p.id} value={p.id}>
            {p.label} — {p.model}
            {p.available ? "" : " (not reachable)"}
          </option>
        ))}
      </select>
      {current ? (
        <Tag tone={current.available ? "ok" : "warn"}>
          {current.available ? "live" : "deterministic fallback"}
        </Tag>
      ) : null}
      <Link href="/studio/settings" className="text-[12px] text-[var(--studio-accent)] underline">
        Manage keys
      </Link>
    </div>
  );
}
