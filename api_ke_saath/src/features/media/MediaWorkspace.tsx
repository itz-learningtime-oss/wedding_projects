"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Panel, SectionTitle, Tag } from "@/components/ui";
import { formatBytes, formatDateTime, formatDuration, percent } from "@/lib/format";
import { mediaUrl } from "@/lib/urls";

interface AssetRow {
  id: string;
  kind: "IMAGE" | "VIDEO" | "AUDIO";
  source: "OFFICIAL" | "CLIENT" | "GUEST";
  moderationStatus: "PENDING" | "APPROVED" | "REJECTED";
  uploadedByName: string | null;
  uploadedByEmail: string | null;
  fileName: string;
  fileSize: number;
  width: number | null;
  height: number | null;
  orientation: string | null;
  duration: number | null;
  captureDate: string | null;
  qualityScore: number | null;
  sharpness: number | null;
  exposure: number | null;
  colorfulness: number | null;
  compositionScore: number | null;
  importanceScore: number | null;
  emotionalScore: number | null;
  grade: string;
  selected: boolean;
  similarityGroup: string | null;
  analysisStatus: string;
  analysisError: string | null;
  tags: string[];
  metadata: Record<string, unknown>;
  intelligence: { description?: string; source?: string; confidence?: number; reasons?: string[] } | null;
}

const GRADES = ["RECOMMENDED", "USABLE", "LOW_QUALITY", "DUPLICATE", "REJECTED"];
const BATCH = 4;

export function MediaWorkspace({ projectId }: { projectId: string }) {
  const router = useRouter();
  const [rows, setRows] = useState<AssetRow[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [grade, setGrade] = useState("ALL");
  const [kind, setKind] = useState("ALL");
  const [source, setSource] = useState("ALL");
  const [sort, setSort] = useState("capture");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [uploads, setUploads] = useState({ total: 0, done: 0, failed: 0, running: false });
  const [uploadErrors, setUploadErrors] = useState<string[]>([]);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams({ grade, kind, sort, limit: "180" });
    if (source !== "ALL") params.set("source", source);
    if (query.trim()) params.set("q", query.trim());
    const res = await fetch(`/api/projects/${projectId}/media?${params}`);
    const json = await res.json();
    if (json.ok) {
      setRows(json.data.rows);
      setTotal(json.data.total);
      if (!activeId && json.data.rows[0]?.id) setActiveId(json.data.rows[0].id);
    }
    setLoading(false);
  }, [projectId, grade, kind, source, sort, query, activeId]);

  useEffect(() => {
    void load();
  }, [load]);

  const active = useMemo(() => rows.find((r) => r.id === activeId) ?? null, [rows, activeId]);

  async function upload(files: File[]) {
    if (!files.length) return;
    setUploads({ total: files.length, done: 0, failed: 0, running: true });
    setUploadErrors([]);
    let done = 0;
    let failed = 0;
    for (let i = 0; i < files.length; i += BATCH) {
      const slice = files.slice(i, i + BATCH);
      const form = new FormData();
      for (const f of slice) form.append("files", f);
      try {
        const res = await fetch(`/api/projects/${projectId}/media`, { method: "POST", body: form });
        const json = await res.json();
        if (json.ok) {
          for (const r of json.data.results as { fileName: string; status: string; message?: string }[]) {
            if (r.status === "failed") {
              failed++;
              setUploadErrors((prev) => [...prev, `${r.fileName}: ${r.message ?? "failed"}`]);
            } else {
              done++;
              if (r.status === "duplicate") {
                setUploadErrors((prev) => [...prev, `${r.fileName}: exact duplicate skipped`]);
              }
            }
          }
        } else {
          failed += slice.length;
          setUploadErrors((prev) => [...prev, json.error ?? "Upload failed"]);
        }
      } catch (error) {
        failed += slice.length;
        setUploadErrors((prev) => [...prev, error instanceof Error ? error.message : "Upload failed"]);
      }
      setUploads({ total: files.length, done, failed, running: true });
    }
    setUploads({ total: files.length, done, failed, running: false });
    await load();
    router.refresh();
  }

  async function patchAsset(id: string, patch: Record<string, unknown>) {
    const res = await fetch(`/api/media/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    const json = await res.json();
    if (json.ok) setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...json.data } : r)));
    router.refresh();
  }

  async function removeAsset(id: string) {
    if (!confirm("Delete this asset, its derivatives and original file?")) return;
    await fetch(`/api/media/${id}`, { method: "DELETE" });
    setActiveId(null);
    await load();
    router.refresh();
  }

  return (
    <div className="space-y-5">
      <Panel>
        <SectionTitle
          eyebrow="Import"
          title="Media importer"
          description="Originals are preserved. Derivatives, quality metrics, hashes and duplicate detection are created automatically."
          action={<button className="btn btn-primary btn-sm" onClick={() => inputRef.current?.click()}>Select files</button>}
        />
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            void upload(Array.from(e.dataTransfer.files));
          }}
          className="flex flex-col items-center justify-center rounded-lg border border-dashed px-6 py-10 text-center"
          style={{ borderColor: dragging ? "var(--studio-accent)" : "var(--studio-line-strong)" }}
        >
          <p className="text-[14px]">Drag official media here</p>
          <p className="mt-1 text-[12px] text-[var(--studio-muted)]">JPEG · PNG · WebP · TIFF · MP4 · MOV · MP3</p>
          <input
            ref={inputRef}
            type="file"
            multiple
            accept="image/*,video/*,audio/*"
            className="hidden"
            onChange={(e) => {
              void upload(Array.from(e.target.files ?? []));
              e.target.value = "";
            }}
          />
        </div>
        {uploads.total > 0 ? (
          <div className="mt-4">
            <div className="mb-1 flex items-center justify-between text-[12px] text-[var(--studio-muted)]">
              <span>
                {uploads.running ? "Importing" : "Import finished"} — {uploads.done}/{uploads.total}
                {uploads.failed ? ` · ${uploads.failed} failed` : ""}
              </span>
            </div>
            <div className="track">
              <span style={{ width: `${Math.round(((uploads.done + uploads.failed) / uploads.total) * 100)}%` }} />
            </div>
            {uploadErrors.length ? <ul className="mt-2 space-y-1 text-[11px] text-[var(--studio-warn)]">{uploadErrors.map((e, i) => <li key={i}>{e}</li>)}</ul> : null}
          </div>
        ) : null}
      </Panel>

      <div className="grid gap-5 xl:grid-cols-[1fr_320px]">
        <Panel padded={false}>
          <div className="flex flex-wrap items-center gap-2 border-b border-[var(--studio-line)] p-4">
            <input className="input max-w-[240px]" placeholder="Search filename, tags, AI description…" value={query} onChange={(e) => setQuery(e.target.value)} />
            <select className="select max-w-[150px]" value={grade} onChange={(e) => setGrade(e.target.value)}>
              <option value="ALL">All grades</option>
              {GRADES.map((g) => <option key={g} value={g}>{g.replace("_", " ")}</option>)}
            </select>
            <select className="select max-w-[130px]" value={kind} onChange={(e) => setKind(e.target.value)}>
              <option value="ALL">All media</option>
              <option value="IMAGE">Images</option>
              <option value="VIDEO">Videos</option>
              <option value="AUDIO">Audio</option>
            </select>
            <select className="select max-w-[130px]" value={source} onChange={(e) => setSource(e.target.value)}>
              <option value="ALL">All sources</option>
              <option value="OFFICIAL">Official</option>
              <option value="GUEST">Guest</option>
              <option value="CLIENT">Client</option>
            </select>
            <select className="select max-w-[150px]" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="capture">Chronological</option>
              <option value="quality">Highest quality</option>
              <option value="recent">Recently imported</option>
              <option value="name">Filename</option>
            </select>
            <span className="ml-auto text-[12px] text-[var(--studio-faint)]">{loading ? "Loading…" : `${rows.length} of ${total}`}</span>
          </div>
          {!loading && !rows.length ? (
            <div className="p-10 text-center text-[13px] text-[var(--studio-muted)]">No media matches this view.</div>
          ) : (
            <div className="grid max-h-[70vh] grid-cols-2 gap-2 overflow-auto p-3 scroll-thin sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {rows.map((asset) => (
                <button key={asset.id} className="tile aspect-square" data-selected={asset.id === activeId} onClick={() => setActiveId(asset.id)} title={asset.fileName}>
                  {asset.kind === "IMAGE" ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={mediaUrl(asset.id, "thumb")} alt={asset.fileName} loading="lazy" className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-1 bg-[var(--studio-panel-2)] text-[var(--studio-muted)]"><span className="text-[22px]">▶</span><span className="px-2 text-center text-[10px]">{formatDuration(asset.duration)}</span></div>
                  )}
                  <span className="pointer-events-none absolute left-1 top-1 flex gap-1">
                    {asset.source === "GUEST" ? <span className="rounded bg-black/75 px-1 text-[9px] text-[var(--studio-accent)]">guest</span> : null}
                    {asset.moderationStatus === "PENDING" ? <span className="rounded bg-black/75 px-1 text-[9px] text-[var(--studio-warn)]">pending</span> : null}
                  </span>
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/85 to-transparent px-1.5 py-1 text-[9px]">
                    <span className="truncate text-white/80">{asset.fileName}</span>
                    <span className={asset.grade === "RECOMMENDED" ? "text-[var(--studio-ok)]" : asset.grade === "LOW_QUALITY" ? "text-[var(--studio-warn)]" : "text-white/60"}>{percent(asset.qualityScore)}</span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </Panel>

        <Panel>
          <SectionTitle eyebrow="Inspector" title={active ? "Asset detail" : "Nothing selected"} />
          {!active ? (
            <p className="text-[13px] text-[var(--studio-muted)]">Select a thumbnail to inspect metadata, quality, moderation and AI analysis.</p>
          ) : (
            <div className="space-y-4">
              <div className="tile aspect-[4/3]">
                {active.kind === "IMAGE" ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={mediaUrl(active.id, "medium")} alt={active.fileName} className="h-full w-full object-contain" />
                ) : (
                  <video src={mediaUrl(active.id, "original")} controls className="h-full w-full object-contain" />
                )}
              </div>
              <div>
                <div className="truncate text-[13px]">{active.fileName}</div>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  <Tag>{active.kind}</Tag>
                  <Tag>{active.source}</Tag>
                  <Tag tone={active.moderationStatus === "PENDING" ? "warn" : active.moderationStatus === "REJECTED" ? "fail" : "ok"}>{active.moderationStatus}</Tag>
                  <Tag>{formatBytes(active.fileSize)}</Tag>
                </div>
              </div>
              <dl className="grid grid-cols-2 gap-y-2 text-[12px]">
                <dt className="text-[var(--studio-faint)]">Uploader</dt><dd>{active.uploadedByName || active.uploadedByEmail || "studio import"}</dd>
                <dt className="text-[var(--studio-faint)]">Captured</dt><dd>{active.captureDate ? formatDateTime(active.captureDate) : "unknown"}</dd>
                <dt className="text-[var(--studio-faint)]">Quality</dt><dd>{percent(active.qualityScore)}</dd>
                <dt className="text-[var(--studio-faint)]">Sharpness</dt><dd>{percent(active.sharpness)}</dd>
                <dt className="text-[var(--studio-faint)]">Exposure</dt><dd>{percent(active.exposure)}</dd>
                <dt className="text-[var(--studio-faint)]">Composition</dt><dd>{percent(active.compositionScore)}</dd>
                <dt className="text-[var(--studio-faint)]">Importance</dt><dd>{percent(active.importanceScore)}</dd>
                <dt className="text-[var(--studio-faint)]">Similar set</dt><dd className="truncate">{active.similarityGroup ?? "—"}</dd>
              </dl>
              {active.intelligence ? <div className="panel-flat p-3"><div className="eyebrow mb-1">AI analysis · {active.intelligence.source}</div><p className="text-[12px] text-[var(--studio-muted)]">{active.intelligence.description}</p></div> : null}
              <div>
                <label className="label" htmlFor="grade-select">Grade</label>
                <select id="grade-select" className="select" value={active.grade} onChange={(e) => void patchAsset(active.id, { grade: e.target.value })}>
                  {GRADES.map((g) => <option key={g} value={g}>{g.replace("_", " ")}</option>)}
                </select>
              </div>
              <div className="flex flex-wrap gap-2">
                <button className="btn btn-sm" onClick={() => void patchAsset(active.id, { selected: !active.selected })}>{active.selected ? "Exclude from story" : "Include in story"}</button>
                {active.source === "GUEST" ? (
                  <>
                    <button className="btn btn-sm" onClick={() => void patchAsset(active.id, { moderationStatus: "APPROVED" })}>Approve guest upload</button>
                    <button className="btn btn-sm btn-ghost" onClick={() => void patchAsset(active.id, { moderationStatus: "REJECTED" })}>Reject guest upload</button>
                  </>
                ) : null}
                <button className="btn btn-sm btn-danger" onClick={() => void removeAsset(active.id)}>Delete</button>
              </div>
            </div>
          )}
        </Panel>
      </div>
    </div>
  );
}
