"use client";

import { useEffect, useState } from "react";
import { Panel, SectionTitle, Tag } from "@/components/ui";

interface FeedbackRow {
  id: string;
  authorName: string | null;
  authorEmail: string | null;
  type: string;
  status: "OPEN" | "RESOLVED" | "DISMISSED";
  rating: number | null;
  message: string;
  sceneId: string | null;
  createdAt: string;
}

export function FeedbackManager({ projectId }: { projectId: string }) {
  const [rows, setRows] = useState<FeedbackRow[]>([]);
  const [sceneMap, setSceneMap] = useState<Record<string, string>>({});

  async function load() {
    const res = await fetch(`/api/projects/${projectId}/feedback`);
    const json = await res.json();
    if (json.ok) {
      setRows(json.data.rows);
      setSceneMap(Object.fromEntries((json.data.scenes as { id: string; title: string }[]).map((s) => [s.id, s.title])));
    }
  }

  useEffect(() => {
    void load();
  }, [projectId]);

  async function update(id: string, status: FeedbackRow["status"]) {
    await fetch(`/api/projects/${projectId}/feedback`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    void load();
  }

  return (
    <Panel>
      <SectionTitle eyebrow="Client preview" title="Feedback inbox" description="A production-grade review loop: clients can leave scene-level feedback without leaving the platform." />
      {rows.length ? (
        <ul className="space-y-3">
          {rows.map((row) => (
            <li key={row.id} className="panel-flat p-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="text-[13px]">{row.authorName || "Client"}{row.authorEmail ? ` · ${row.authorEmail}` : ""}</div>
                  <div className="mt-0.5 text-[11px] text-[var(--studio-faint)]">
                    {row.type}{row.sceneId ? ` · ${sceneMap[row.sceneId] || row.sceneId}` : ""}
                  </div>
                </div>
                <div className="flex gap-1.5">
                  {row.rating ? <Tag tone="accent">{row.rating}/5</Tag> : null}
                  <Tag tone={row.status === "OPEN" ? "warn" : row.status === "RESOLVED" ? "ok" : "default"}>{row.status}</Tag>
                </div>
              </div>
              <p className="mt-2 text-[12px] text-[var(--studio-muted)]">{row.message}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button className="btn btn-sm" onClick={() => void update(row.id, "RESOLVED")}>Resolve</button>
                <button className="btn btn-sm btn-ghost" onClick={() => void update(row.id, "DISMISSED")}>Dismiss</button>
                <button className="btn btn-sm btn-ghost" onClick={() => void update(row.id, "OPEN")}>Reopen</button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-[13px] text-[var(--studio-muted)]">No feedback yet.</p>
      )}
    </Panel>
  );
}
