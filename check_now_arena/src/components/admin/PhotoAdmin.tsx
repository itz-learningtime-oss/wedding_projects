"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AI_STAGES, SUBJECT_LABELS } from "@/lib/ai";

export interface PRow { id: number; url: string; caption: string; score: number; faces: number; subject: string; groupName: string; curated: boolean; processed: boolean; albumId: number | null; }
export interface PAlbum { id: number; title: string; }
export interface PJob { id: number; name: string; status: string; elapsedMs: number; createdAt: string; }

export default function PhotoAdmin({ photos, albums, jobs }: { photos: PRow[]; albums: PAlbum[]; jobs: PJob[] }) {
  const router = useRouter();
  const [showAdd, setShowAdd] = useState(false);
  const [url, setUrl] = useState("");
  const [albumId, setAlbumId] = useState<number | string>("");
  const [running, setRunning] = useState(false);
  const [stageIdx, setStageIdx] = useState(-1);
  const [result, setResult] = useState<{ processed: number; curated: number } | null>(null);

  async function addPhoto() {
    await fetch("/api/admin/photos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url, albumId: albumId ? Number(albumId) : null }),
    });
    setShowAdd(false);
    setUrl("");
    setAlbumId("");
    router.refresh();
  }

  async function runPipeline() {
    setRunning(true);
    setResult(null);
    setStageIdx(0);
    const iv = setInterval(() => setStageIdx((i) => (i < AI_STAGES.length - 1 ? i + 1 : i)), 650);
    const res = await fetch("/api/admin/ai/run", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ scope: "Full album AI analysis" }) });
    const data = await res.json();
    clearInterval(iv);
    setStageIdx(AI_STAGES.length);
    if (res.ok) setResult(data);
    setRunning(false);
    router.refresh();
    setTimeout(() => setStageIdx(-1), 2500);
  }

  const processed = photos.filter((p) => p.processed).length;
  const curatedCount = photos.filter((p) => p.curated).length;

  return (
    <div>
      {/* hero controls */}
      <div className="card mb-6 overflow-hidden">
        <div className="grid items-center gap-6 p-6 lg:grid-cols-[1fr_auto]">
          <div>
            <h3 className="font-display text-2xl text-[#2b2320]">Multi-layered AI pipeline</h3>
            <p className="mt-1 max-w-2xl text-sm text-[#7b6a5f]">
              Analyze aesthetic quality, detect faces, group individuals and generate narrative captions for every photo — then auto-curate the highlights into your printed &amp; digital album.
            </p>
            <div className="mt-3 flex flex-wrap gap-3 text-xs text-[#7b6a5f]">
              <span className="chip bg-white border border-[#e2d7cb]">{photos.length} photos</span>
              <span className="chip bg-white border border-[#e2d7cb]">{processed} processed</span>
              <span className="chip bg-white border border-[#e2d7cb]">{curatedCount} curated</span>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <button className="btn btn-primary px-6" onClick={runPipeline} disabled={running}>
              {running ? "Analyzing…" : "▶ Run AI pipeline"}
            </button>
            <button className="btn btn-ghost px-6 text-sm" onClick={() => setShowAdd(true)}>+ Add photo (URL)</button>
          </div>
        </div>
        {stageIdx >= 0 && (
          <div className="border-t border-[#eee5dc] bg-[#fbf6f0] p-5">
            {running || stageIdx === AI_STAGES.length ? (
              <ol className="space-y-2">
                {AI_STAGES.map((s, i) => (
                  <li key={s.key} className={`flex items-center gap-2 text-sm ${i < stageIdx ? "text-[#2f8f5b]" : i === stageIdx && running ? "text-[#b98a5e]" : "text-[#9c8a7b]"}`}>
                    <span>{i < stageIdx ? "✓" : i === stageIdx ? "⟳" : "○"}</span> {s.label}
                  </li>
                ))}
              </ol>
            ) : (
              <p className="text-sm font-medium text-[#2f8f5b]">
                ✓ Pipeline complete — processed {result?.processed} photos, curated {result?.curated}. Refreshing gallery…
              </p>
            )}
          </div>
        )}
      </div>

      {/* job history */}
      {jobs.length > 0 && (
        <div className="mb-6 card overflow-hidden">
          <div className="border-b border-[#eee5dc] px-5 py-3 font-semibold text-sm">Recent pipeline runs</div>
          <div className="divide-y divide-[#f2ece4]">
            {jobs.slice(0, 4).map((j) => (
              <div key={j.id} className="flex items-center justify-between px-5 py-2.5 text-sm">
                <span>{j.name}</span>
                <span className="flex items-center gap-3 text-xs text-[#9c8a7b]">
                  <span className={`chip capitalize ${j.status === "done" ? "bg-[#e4efe6] text-[#2f8f5b]" : "bg-[#fbf2df] text-[#c98a1b]"}`}>{j.status}</span>
                  {j.elapsedMs > 0 && <span>{j.elapsedMs}ms</span>}
                  <span>{new Date(j.createdAt).toLocaleString()}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* grid */}
      <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {photos.map((p) => (
          <div key={p.id} className="group relative overflow-hidden rounded-xl border border-[#eee5dc] bg-white">
            <div className="aspect-square overflow-hidden bg-black/5">
              <img src={p.url} alt="" className="h-full w-full object-cover" loading="lazy" />
            </div>
            <div className="p-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#2b2320]">★ {p.score}</span>
                {p.curated && <span className="chip bg-[#f1e5d5] text-[#8a6a46]">curated</span>}
              </div>
              {p.processed ? (
                <p className="mt-1 line-clamp-2 text-[11px] italic leading-snug text-[#7b6a5f]">“{p.caption}”</p>
              ) : (
                <p className="mt-1 text-[11px] text-[#c0ada0]">Awaiting analysis…</p>
              )}
              <p className="mt-1 text-[10px] text-[#9c8a7b]">
                {SUBJECT_LABELS[p.subject as keyof typeof SUBJECT_LABELS] ?? p.subject} · {p.faces} faces
              </p>
            </div>
          </div>
        ))}
      </div>

      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setShowAdd(false)}>
          <div className="w-full max-w-md rounded-2xl bg-white p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-display text-2xl">Add a photo</h3>
            <p className="text-sm text-[#9c8a7b]">Paste an image URL, then run the pipeline to analyze &amp; caption it.</p>
            <label className="label mt-4">Image URL</label>
            <input className="input" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://…/photo.jpg" />
            <label className="label mt-3">Album</label>
            <select className="input" value={albumId} onChange={(e) => setAlbumId(e.target.value)}>
              <option value="">No album</option>
              {albums.map((a) => <option key={a.id} value={a.id}>{a.title}</option>)}
            </select>
            <div className="mt-5 flex gap-3">
              <button className="btn btn-ghost flex-1" onClick={() => setShowAdd(false)}>Cancel</button>
              <button className="btn flex-1" style={{ background: "#b98a5e", color: "#fff" }} onClick={addPhoto} disabled={!url.trim()}>Add photo</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
