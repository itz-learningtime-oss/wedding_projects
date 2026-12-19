"use client";

import { useEffect, useState } from "react";
import { Panel, SectionTitle, Tag } from "@/components/ui";

interface TemplateRow {
  id: string;
  key: string;
  label: string;
  enabled: boolean;
}
interface RunRow {
  id: string;
  recipientEmail: string | null;
  status: string;
  subject: string | null;
  createdAt: string;
}

export function CampaignManager({ projectId }: { projectId: string }) {
  const [templates, setTemplates] = useState<TemplateRow[]>([]);
  const [runs, setRuns] = useState<RunRow[]>([]);
  const [busyKey, setBusyKey] = useState<string | null>(null);

  async function load() {
    const res = await fetch(`/api/projects/${projectId}/campaigns`);
    const json = await res.json();
    if (json.ok) {
      setTemplates(json.data.templates);
      setRuns(json.data.runs);
    }
  }

  useEffect(() => {
    void load();
  }, [projectId]);

  async function send(key: string) {
    setBusyKey(key);
    await fetch(`/api/projects/${projectId}/campaigns`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key }),
    });
    setBusyKey(null);
    void load();
  }

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Panel>
        <SectionTitle eyebrow="Notifications" title="Client campaigns" description="Inspired by production messaging systems: preview ready, revisions complete, publish delivered." />
        <ul className="space-y-3">
          {templates.map((tpl) => (
            <li key={tpl.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[var(--studio-line)] p-3">
              <div>
                <div className="text-[13px]">{tpl.label}</div>
                <div className="text-[11px] text-[var(--studio-faint)]">{tpl.key}</div>
              </div>
              <button className="btn btn-sm btn-primary" disabled={busyKey === tpl.key} onClick={() => void send(tpl.key)}>
                {busyKey === tpl.key ? "Sending…" : "Send"}
              </button>
            </li>
          ))}
        </ul>
      </Panel>
      <Panel>
        <SectionTitle eyebrow="History" title="Recent deliveries" />
        {runs.length ? (
          <ul className="space-y-2">
            {runs.map((run) => (
              <li key={run.id} className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
                <span className="truncate">{run.subject || "Untitled"} · {run.recipientEmail || "—"}</span>
                <Tag tone={run.status === "SENT" ? "ok" : run.status === "FAILED" ? "fail" : run.status === "SKIPPED" ? "warn" : "default"}>{run.status}</Tag>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-[13px] text-[var(--studio-muted)]">No campaign runs yet.</p>
        )}
      </Panel>
    </div>
  );
}
