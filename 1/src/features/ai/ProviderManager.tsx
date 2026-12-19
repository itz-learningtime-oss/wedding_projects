"use client";

import { useCallback, useEffect, useState } from "react";
import { Panel, SectionTitle, Tag } from "@/components/ui";

interface ProviderView {
  id: "gemini" | "openrouter" | "pollinations";
  label: string;
  description: string;
  enabled: boolean;
  isDefault: boolean;
  model: string;
  baseUrl: string | null;
  hasKey: boolean;
  keySource: "db" | "env" | "none";
  keyFingerprint: string | null;
  available: boolean;
  supportsVision: boolean;
  suggestedModels: string[];
  docsUrl: string;
}

interface StatusPayload {
  available: boolean;
  provider: string;
  model: string;
  providers: ProviderView[];
}

export function ProviderManager() {
  const [status, setStatus] = useState<StatusPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/ai/providers");
      const json = await res.json();
      if (!json.ok) throw new Error(json.error ?? "Could not load providers");
      setStatus(json.data);
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load providers");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  if (loading) {
    return (
      <Panel>
        <p className="text-[13px] text-[var(--studio-muted)]">Loading AI providers…</p>
      </Panel>
    );
  }

  if (error || !status) {
    return (
      <Panel>
        <p className="text-[13px] text-[var(--studio-fail)]">{error ?? "Could not load providers"}</p>
        <button className="btn btn-sm mt-3" onClick={() => void load()}>
          Retry
        </button>
      </Panel>
    );
  }

  return (
    <div className="space-y-4">
      <Panel>
        <SectionTitle
          eyebrow="AI providers"
          title="Analysis & story engines"
          description="All three providers implement the same interface, so the Media Analyst, Event Agent and Story Director work identically on any of them. Keys are stored server-side and never sent to the browser."
          action={
            status.available ? (
              <Tag tone="ok">
                Active: {status.provider} / {status.model}
              </Tag>
            ) : (
              <Tag tone="warn">Deterministic mode — no provider reachable</Tag>
            )
          }
        />
      </Panel>

      {status.providers.map((p) => (
        <ProviderCard key={p.id} provider={p} onChanged={load} />
      ))}
    </div>
  );
}

function ProviderCard({ provider: p, onChanged }: { provider: ProviderView; onChanged: () => void }) {
  const [apiKey, setApiKey] = useState("");
  const [model, setModel] = useState(p.model);
  const [baseUrl, setBaseUrl] = useState(p.baseUrl ?? "");
  const [enabled, setEnabled] = useState(p.enabled);
  const [busy, setBusy] = useState(false);
  const [testing, setTesting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [testResult, setTestResult] = useState<string | null>(null);
  const [remoteModels, setRemoteModels] = useState<string[] | null>(null);

  useEffect(() => {
    setModel(p.model);
    setBaseUrl(p.baseUrl ?? "");
    setEnabled(p.enabled);
  }, [p.model, p.baseUrl, p.enabled]);

  async function save(clearKey = false) {
    setBusy(true);
    setMessage(null);
    try {
      const body: Record<string, unknown> = {
        providerId: p.id,
        model,
        enabled,
      };
      if (p.id !== "gemini") body.baseUrl = baseUrl || null;
      if (clearKey) body.apiKey = "";
      else if (apiKey.trim()) body.apiKey = apiKey.trim();
      const res = await fetch("/api/ai/providers", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const json = await res.json();
      if (!json.ok) throw new Error(json.issues?.join(", ") ?? json.error ?? "Save failed");
      setApiKey("");
      setMessage(clearKey ? "Key cleared." : "Saved.");
      onChanged();
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Save failed");
    } finally {
      setBusy(false);
    }
  }

  async function setDefault() {
    setBusy(true);
    setMessage(null);
    try {
      const res = await fetch("/api/ai/active", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ providerId: p.id }),
      });
      const json = await res.json();
      if (!json.ok) throw new Error(json.error ?? "Could not set default");
      setMessage(`${p.label} is now the default for analysis and story.`);
      onChanged();
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Could not set default");
    } finally {
      setBusy(false);
    }
  }

  async function test() {
    setTesting(true);
    setTestResult(null);
    try {
      const res = await fetch("/api/ai/test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ providerId: p.id }),
      });
      const json = await res.json();
      const d = json.data ?? {};
      setTestResult(
        d.ok
          ? `✓ Live round-trip OK in ${d.latencyMs}ms (${d.model})`
          : `✗ Failed: ${(d.issues ?? [json.error ?? "unknown"]).join("; ")}`,
      );
    } catch (e) {
      setTestResult(`✗ ${e instanceof Error ? e.message : "Test failed"}`);
    } finally {
      setTesting(false);
    }
  }

  async function browseModels() {
    try {
      const res = await fetch(`/api/ai/models?provider=${p.id}`);
      const json = await res.json();
      if (json.ok) setRemoteModels(json.data.models);
    } catch {
      /* keep suggestions */
    }
  }

  const models = remoteModels ?? p.suggestedModels;

  return (
    <Panel>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="display text-[16px]">{p.label}</h3>
            {p.isDefault ? <Tag tone="accent">Default</Tag> : null}
            <Tag tone={p.available ? "ok" : "warn"}>{p.available ? "Available" : "Not reachable"}</Tag>
            {!p.enabled ? <Tag>Disabled</Tag> : null}
            {p.supportsVision ? <Tag>Vision</Tag> : null}
          </div>
          <p className="mt-1 max-w-2xl text-[12px] text-[var(--studio-muted)]">{p.description}</p>
        </div>
        <a href={p.docsUrl} target="_blank" rel="noreferrer" className="btn btn-sm btn-ghost">
          Get a key
        </a>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor={`key-${p.id}`}>
            API key {p.hasKey ? `(set ${p.keySource === "env" ? "via environment" : "in studio"} ${p.keyFingerprint ?? ""})` : "(not set)"}
          </label>
          <input
            id={`key-${p.id}`}
            type="password"
            className="input"
            autoComplete="off"
            placeholder={p.id === "pollinations" ? "Optional — works without a key" : "Paste a new key to update"}
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
          />
        </div>
        <div>
          <label className="label" htmlFor={`model-${p.id}`}>
            Model
          </label>
          <div className="flex gap-2">
            <input
              id={`model-${p.id}`}
              className="input"
              list={`models-${p.id}`}
              value={model}
              onChange={(e) => setModel(e.target.value)}
            />
            <datalist id={`models-${p.id}`}>
              {models.map((m) => (
                <option key={m} value={m} />
              ))}
            </datalist>
            {p.id !== "gemini" ? (
              <button className="btn btn-sm shrink-0" onClick={() => void browseModels()} title="Load the live model catalogue">
                Browse
              </button>
            ) : null}
          </div>
        </div>
        {p.id !== "gemini" ? (
          <div className="sm:col-span-2">
            <label className="label" htmlFor={`base-${p.id}`}>
              {p.id === "openrouter" ? "API base URL" : "Endpoint URL (poolshot-compatible — point anywhere OpenAI-compatible)"}
            </label>
            <input
              id={`base-${p.id}`}
              className="input"
              value={baseUrl}
              onChange={(e) => setBaseUrl(e.target.value)}
              placeholder={p.baseUrl ?? ""}
            />
          </div>
        ) : null}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--studio-line)] pt-3">
        <label className="mr-auto flex cursor-pointer items-center gap-2 text-[13px]">
          <input type="checkbox" checked={enabled} onChange={(e) => setEnabled(e.target.checked)} />
          Enabled
        </label>
        <button className="btn btn-sm btn-primary" disabled={busy} onClick={() => void save(false)}>
          {busy ? "Saving…" : "Save"}
        </button>
        {p.hasKey && p.keySource === "db" ? (
          <button className="btn btn-sm btn-ghost" disabled={busy} onClick={() => void save(true)}>
            Clear key
          </button>
        ) : null}
        {!p.isDefault ? (
          <button className="btn btn-sm" disabled={busy} onClick={() => void setDefault()}>
            Set as default
          </button>
        ) : null}
        <button className="btn btn-sm" disabled={testing || !p.available} onClick={() => void test()}>
          {testing ? "Testing…" : "Test live"}
        </button>
      </div>

      {message ? <p className="mt-2 text-[12px] text-[var(--studio-muted)]">{message}</p> : null}
      {testResult ? (
        <p
          className="mt-2 text-[12px]"
          style={{ color: testResult.startsWith("✓") ? "var(--studio-ok)" : "var(--studio-fail)" }}
        >
          {testResult}
        </p>
      ) : null}
    </Panel>
  );
}
