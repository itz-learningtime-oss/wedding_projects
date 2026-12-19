"use client";

import { useMemo, useState } from "react";
import { SUBJECT_LABELS } from "@/lib/ai";

export interface GPhoto {
  id: number;
  albumId: number | null;
  url: string;
  caption: string;
  aestheticScore: number;
  faceCount: number;
  subject: string;
  groupName: string;
  curated: boolean;
}
export interface GAlbum {
  id: number;
  title: string;
  description: string;
  coverUrl: string | null;
}

export default function GalleryClient({ albums, photos }: { albums: GAlbum[]; photos: GPhoto[] }) {
  const [albumId, setAlbumId] = useState<number | "all">("all");
  const [curatedOnly, setCuratedOnly] = useState(false);
  const [subject, setSubject] = useState<string>("all");
  const [lightbox, setLightbox] = useState<GPhoto | null>(null);

  const subjects = useMemo(() => Array.from(new Set(photos.map((p) => p.subject))), [photos]);

  const filtered = useMemo(() => {
    return photos
      .filter((p) => (albumId === "all" ? true : p.albumId === albumId))
      .filter((p) => (curatedOnly ? p.curated : true))
      .filter((p) => (subject === "all" ? true : p.subject === subject))
      .sort((a, b) => b.aestheticScore - a.aestheticScore);
  }, [photos, albumId, curatedOnly, subject]);

  const activeAlbum = albums.find((a) => a.id === albumId);

  return (
    <div>
      {/* controls */}
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <button
          onClick={() => setAlbumId("all")}
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${albumId === "all" ? "bg-[#2b2320] text-white" : "bg-white text-[#5a4b42] border border-[#e2d7cb]"}`}
        >
          All albums
        </button>
        {albums.map((a) => (
          <button
            key={a.id}
            onClick={() => setAlbumId(a.id)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${albumId === a.id ? "bg-[#2b2320] text-white" : "bg-white text-[#5a4b42] border border-[#e2d7cb]"}`}
          >
            {a.title}
          </button>
        ))}
        <div className="ml-auto flex items-center gap-2">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-[#5a4b42]">
            <input type="checkbox" checked={curatedOnly} onChange={(e) => setCuratedOnly(e.target.checked)} className="accent-[#b98a5e]" />
            AI-curated only
          </label>
        </div>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        <button onClick={() => setSubject("all")} className={`chip border ${subject === "all" ? "border-[#b98a5e] text-[#b98a5e]" : "border-[#e2d7cb] text-[#7b6a5f]"}`}>
          Every subject
        </button>
        {subjects.map((s) => (
          <button key={s} onClick={() => setSubject(s)} className={`chip border ${subject === s ? "border-[#b98a5e] text-[#b98a5e]" : "border-[#e2d7cb] text-[#7b6a5f]"}`}>
            {SUBJECT_LABELS[s as keyof typeof SUBJECT_LABELS] ?? s}
          </button>
        ))}
        <span className="ml-auto self-center text-xs text-[#9c8a7b]">{filtered.length} moments</span>
      </div>

      {/* album intro */}
      {albumId !== "all" && activeAlbum && (
        <div className="mb-6 rounded-2xl bg-[#f1e5d5] p-5">
          <h2 className="font-display text-2xl text-[#2b2320]">{activeAlbum.title}</h2>
          <p className="text-sm text-[#7b6a5f]">{activeAlbum.description}</p>
        </div>
      )}

      {/* grid */}
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        {filtered.map((p) => (
          <button key={p.id} onClick={() => setLightbox(p)} className="group block w-full overflow-hidden rounded-2xl text-left">
            <div className="relative overflow-hidden rounded-2xl">
              <img src={p.url} alt={p.caption} loading="lazy" className="w-full transition duration-500 group-hover:scale-105" />
              {p.curated && (
                <span className="absolute left-3 top-3 rounded-full bg-black/50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur">
                  ✦ AI curated
                </span>
              )}
              <div className="absolute right-3 top-3 rounded-full bg-black/45 px-2 py-1 text-[11px] font-semibold text-amber-200 backdrop-blur">
                ★ {p.aestheticScore}
              </div>
            </div>
            <div className="mt-2 px-1">
              <p className="font-display text-[15px] italic leading-snug text-[#2b2320]">“{p.caption}”</p>
              <p className="mt-1 flex flex-wrap items-center gap-1 text-[11px] text-[#9c8a7b]">
                <span className="chip bg-[#f1e5d5] text-[#8a6a46]">{p.groupName}</span>
                {p.faceCount > 0 && <span>{p.faceCount} {p.faceCount === 1 ? "face" : "faces"}</span>}
              </p>
            </div>
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-2xl border border-dashed border-[#e2d7cb] py-20 text-center text-[#9c8a7b]">
          No photos match this filter yet.
        </div>
      )}

      {lightbox && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4" onClick={() => setLightbox(null)}>
          <div className="max-h-full max-w-3xl overflow-hidden rounded-2xl bg-white" onClick={(e) => e.stopPropagation()}>
            <img src={lightbox.url} alt={lightbox.caption} className="max-h-[70vh] w-full object-contain bg-black" />
            <div className="p-5">
              <p className="font-display text-xl italic text-[#2b2320]">“{lightbox.caption}”</p>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-[#7b6a5f]">
                <span className="chip" style={{ background: "#f1e5d5", color: "#8a6a46" }}>{lightbox.groupName}</span>
                <span className="chip bg-[#f1e5d5] text-[#8a6a46]">
                  {SUBJECT_LABELS[lightbox.subject as keyof typeof SUBJECT_LABELS] ?? lightbox.subject}
                </span>
                <span>★ {lightbox.aestheticScore} aesthetic</span>
                {lightbox.faceCount > 0 && <span>👤 {lightbox.faceCount}</span>}
              </div>
              <button className="btn btn-dark mt-4 text-sm" onClick={() => setLightbox(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
