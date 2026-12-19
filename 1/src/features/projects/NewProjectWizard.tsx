"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Panel, Tag } from "@/components/ui";
import { EXPERIENCE_PRESETS, PROJECT_TYPES } from "@/lib/lifecycle";
import { BUILT_IN_THEMES } from "@/rendering/themes/registry";

interface ClientRow {
  id: string;
  name: string;
}

const STEPS = ["Client", "Event", "Experience", "Visual style", "Import media"];

export function NewProjectWizard() {
  const router = useRouter();
  const search = useSearchParams();
  const [step, setStep] = useState(0);
  const [clients, setClients] = useState<ClientRow[]>([]);
  const [clientId, setClientId] = useState(search.get("client") ?? "");
  const [newClient, setNewClient] = useState({ name: "", email: "", phone: "" });
  const [creatingClient, setCreatingClient] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const [event, setEvent] = useState({
    name: "",
    type: "wedding",
    eventDate: "",
    location: "",
    subjectNames: "",
    briefing: "",
  });
  const [preset, setPreset] = useState<string>("CINEMATIC_JOURNEY");
  const [themeId, setThemeId] = useState("cinematic");

  useEffect(() => {
    void (async () => {
      const res = await fetch("/api/clients");
      const json = await res.json();
      if (json.ok) setClients(json.data);
    })();
  }, []);

  const canContinue = useMemo(() => {
    if (step === 0) return Boolean(clientId) || Boolean(newClient.name.trim());
    if (step === 1) return event.name.trim().length > 0;
    return true;
  }, [step, clientId, newClient.name, event.name]);

  async function ensureClient(): Promise<string | null> {
    if (clientId) return clientId;
    if (!newClient.name.trim()) return null;
    setCreatingClient(true);
    const res = await fetch("/api/clients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newClient),
    });
    const json = await res.json();
    setCreatingClient(false);
    if (!json.ok) {
      setError(json.error ?? "Could not create client");
      return null;
    }
    setClientId(json.data.id);
    setClients((prev) => [...prev, { id: json.data.id, name: json.data.name }]);
    return json.data.id as string;
  }

  async function submit() {
    setError(null);
    setBusy(true);
    const resolvedClient = await ensureClient();
    if (!resolvedClient) {
      setBusy(false);
      setError("Select or create a client first");
      return;
    }
    const res = await fetch("/api/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        clientId: resolvedClient,
        name: event.name,
        type: event.type,
        experiencePreset: preset,
        themeId,
        eventDate: event.eventDate,
        location: event.location,
        subjectNames: event.subjectNames
          .split(/[,&]/)
          .map((s) => s.trim())
          .filter(Boolean),
        briefing: event.briefing,
      }),
    });
    const json = await res.json();
    setBusy(false);
    if (!json.ok) {
      setError(json.issues?.join(", ") ?? json.error ?? "Could not create project");
      return;
    }
    router.push(`/studio/projects/${json.data.id}/media`);
  }

  return (
    <div className="space-y-5">
      <ol className="flex flex-wrap gap-2">
        {STEPS.map((label, i) => (
          <li key={label}>
            <button
              className="chip"
              style={
                i === step
                  ? { borderColor: "rgba(216,185,129,0.45)", color: "var(--studio-accent)" }
                  : undefined
              }
              onClick={() => setStep(i)}
              type="button"
            >
              {i + 1}. {label}
            </button>
          </li>
        ))}
      </ol>

      <Panel>
        {step === 0 ? (
          <div className="space-y-5">
            <div>
              <div className="eyebrow mb-2">Existing client</div>
              <select className="select" value={clientId} onChange={(e) => setClientId(e.target.value)}>
                <option value="">— Select a client —</option>
                {clients.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="border-t border-[var(--studio-line)] pt-5">
              <div className="eyebrow mb-2">Or create a new one</div>
              <div className="grid gap-3 sm:grid-cols-3">
                <input
                  className="input"
                  placeholder="Client name"
                  value={newClient.name}
                  onChange={(e) => setNewClient({ ...newClient, name: e.target.value })}
                />
                <input
                  className="input"
                  placeholder="Email"
                  value={newClient.email}
                  onChange={(e) => setNewClient({ ...newClient, email: e.target.value })}
                />
                <input
                  className="input"
                  placeholder="Phone"
                  value={newClient.phone}
                  onChange={(e) => setNewClient({ ...newClient, phone: e.target.value })}
                />
              </div>
            </div>
          </div>
        ) : null}

        {step === 1 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="label" htmlFor="p-name">Project name</label>
              <input
                id="p-name"
                className="input"
                value={event.name}
                onChange={(e) => setEvent({ ...event, name: e.target.value })}
                placeholder="Anita & Rohan — Udaipur"
              />
            </div>
            <div>
              <label className="label" htmlFor="p-type">Event type</label>
              <select id="p-type" className="select" value={event.type} onChange={(e) => setEvent({ ...event, type: e.target.value })}>
                {PROJECT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="label" htmlFor="p-date">Event date</label>
              <input
                id="p-date"
                type="date"
                className="input"
                value={event.eventDate}
                onChange={(e) => setEvent({ ...event, eventDate: e.target.value })}
              />
            </div>
            <div>
              <label className="label" htmlFor="p-loc">Location</label>
              <input
                id="p-loc"
                className="input"
                value={event.location}
                onChange={(e) => setEvent({ ...event, location: e.target.value })}
              />
            </div>
            <div>
              <label className="label" htmlFor="p-names">Subject names (comma separated)</label>
              <input
                id="p-names"
                className="input"
                value={event.subjectNames}
                onChange={(e) => setEvent({ ...event, subjectNames: e.target.value })}
                placeholder="Anita, Rohan"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="label" htmlFor="p-brief">Additional information / creative briefing</label>
              <textarea
                id="p-brief"
                className="textarea"
                rows={3}
                value={event.briefing}
                onChange={(e) => setEvent({ ...event, briefing: e.target.value })}
                placeholder="Anything the story director should know. Facts only — the system will not invent details."
              />
            </div>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {EXPERIENCE_PRESETS.map((p) => (
              <button
                type="button"
                key={p.id}
                onClick={() => {
                  setPreset(p.id);
                  setThemeId(p.theme);
                }}
                className="panel-flat p-4 text-left"
                style={preset === p.id ? { borderColor: "var(--studio-accent)" } : undefined}
              >
                <div className="display text-[15px]">{p.name}</div>
                <div className="mt-1 text-[12px] text-[var(--studio-muted)]">Default theme: {p.theme}</div>
              </button>
            ))}
          </div>
        ) : null}

        {step === 3 ? (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {BUILT_IN_THEMES.map((t) => (
              <button
                type="button"
                key={t.id}
                onClick={() => setThemeId(t.id)}
                className="panel-flat overflow-hidden p-0 text-left"
                style={themeId === t.id ? { borderColor: "var(--studio-accent)" } : undefined}
              >
                <div className="flex h-14" style={{ background: t.palette.background }}>
                  <div className="m-3 flex items-center gap-2">
                    <span className="h-5 w-5 rounded-full" style={{ background: t.palette.accent }} />
                    <span className="h-5 w-5 rounded-full" style={{ background: t.palette.ink }} />
                    <span className="h-5 w-5 rounded-full" style={{ background: t.palette.accentSoft }} />
                  </div>
                </div>
                <div className="p-4">
                  <div className="display text-[15px]">{t.name}</div>
                  <p className="mt-1 text-[12px] text-[var(--studio-muted)]">{t.description}</p>
                </div>
              </button>
            ))}
          </div>
        ) : null}

        {step === 4 ? (
          <div className="space-y-3">
            <p className="text-[13px] text-[var(--studio-muted)]">
              The project will be created and you will land directly in the media importer. Originals are preserved —
              the studio only ever adds optimised derivatives alongside them.
            </p>
            <div className="flex flex-wrap gap-2">
              <Tag tone="accent">{event.name || "Untitled project"}</Tag>
              <Tag>{event.type}</Tag>
              <Tag>{preset}</Tag>
              <Tag>{themeId}</Tag>
            </div>
          </div>
        ) : null}

        {error ? <p className="mt-4 text-[12px] text-[var(--studio-fail)]">{error}</p> : null}

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-[var(--studio-line)] pt-4">
          <button type="button" className="btn btn-ghost" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
            Back
          </button>
          {step < STEPS.length - 1 ? (
            <button
              type="button"
              className="btn btn-primary"
              disabled={!canContinue || creatingClient}
              onClick={() => setStep((s) => s + 1)}
            >
              Continue
            </button>
          ) : (
            <button type="button" className="btn btn-primary" onClick={submit} disabled={busy}>
              {busy ? "Creating…" : "Create project & import media"}
            </button>
          )}
        </div>
      </Panel>
    </div>
  );
}
