"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Panel, SectionTitle, Tag } from "@/components/ui";

interface Target {
  id: string;
  name: string;
  available: boolean;
  note: string;
}

export function PublishPanel({
  projectId,
  slug,
  targets,
  publishStatus,
  ready,
}: {
  projectId: string;
  slug: string;
  targets: Target[];
  publishStatus: string;
  ready: boolean;
}) {
  const router = useRouter();
  const [visibility, setVisibility] = useState<"PRIVATE_LINK" | "PASSWORD_PROTECTED" | "PUBLIC">(
    publishStatus === "UNPUBLISHED" ? "PRIVATE_LINK" : (publishStatus as "PRIVATE_LINK"),
  );
  const [password, setPassword] = useState("");
  const [target, setTarget] = useState("local");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [url, setUrl] = useState<string | null>(publishStatus !== "UNPUBLISHED" ? `/experience/${slug}` : null);

  async function publish() {
    setBusy(true);
    setError(null);
    const res = await fetch(`/api/projects/${projectId}/publish`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ visibility, password: password || undefined, target }),
    });
    const json = await res.json();
    setBusy(false);
    if (!json.ok) {
      setError(json.issues?.join(", ") ?? json.error ?? "Publish failed");
      return;
    }
    setUrl(json.data.url);
    router.refresh();
  }

  async function unpublish() {
    setBusy(true);
    await fetch(`/api/projects/${projectId}/publish`, { method: "DELETE" });
    setBusy(false);
    setUrl(null);
    router.refresh();
  }

  return (
    <Panel>
      <SectionTitle
        eyebrow="Approval gate 4"
        title="Publish"
        description="Publishing is always an explicit human action. Private link is the default."
        action={publishStatus !== "UNPUBLISHED" ? <Tag tone="ok">{publishStatus}</Tag> : <Tag>Unpublished</Tag>}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="vis">Visibility</label>
          <select id="vis" className="select" value={visibility} onChange={(e) => setVisibility(e.target.value as typeof visibility)}>
            <option value="PRIVATE_LINK">Private link (unlisted)</option>
            <option value="PASSWORD_PROTECTED">Password protected</option>
            <option value="PUBLIC">Public</option>
          </select>
        </div>
        <div>
          <label className="label" htmlFor="target">Deployment target</label>
          <select id="target" className="select" value={target} onChange={(e) => setTarget(e.target.value)}>
            {targets.map((t) => (
              <option key={t.id} value={t.id} disabled={!t.available}>
                {t.name}
                {t.available ? "" : " — planned"}
              </option>
            ))}
          </select>
          <p className="mt-1 text-[11px] text-[var(--studio-faint)]">
            {targets.find((t) => t.id === target)?.note}
          </p>
        </div>
        {visibility === "PASSWORD_PROTECTED" ? (
          <div className="sm:col-span-2">
            <label className="label" htmlFor="pw">Access password</label>
            <input id="pw" className="input" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
        ) : null}
      </div>

      {error ? <p className="mt-3 text-[12px] text-[var(--studio-fail)]">{error}</p> : null}

      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--studio-line)] pt-4">
        <button className="btn btn-primary" onClick={publish} disabled={busy || !ready}>
          {busy ? "Publishing…" : "Publish experience"}
        </button>
        {publishStatus !== "UNPUBLISHED" ? (
          <button className="btn btn-danger" onClick={unpublish} disabled={busy}>
            Unpublish
          </button>
        ) : null}
        {!ready ? <span className="text-[12px] text-[var(--studio-warn)]">Resolve the readiness checks first.</span> : null}
      </div>

      {url ? (
        <div className="mt-4 rounded-lg border border-[var(--studio-line)] bg-[var(--studio-panel-2)] p-3">
          <div className="eyebrow mb-1">Client URL</div>
          <a href={url} target="_blank" rel="noreferrer" className="text-[13px] text-[var(--studio-accent)] underline">
            {url}
          </a>
        </div>
      ) : null}
    </Panel>
  );
}
