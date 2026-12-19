import { db } from "@/db";
import { albums, photos, aiJobs } from "@/db/schema";
import { asc, desc } from "drizzle-orm";
import { getCoupleView } from "@/lib/site";
import GalleryClient from "@/components/GalleryClient";

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  const c = await getCoupleView();
  const [albumRows, photoRows, jobRows] = await Promise.all([
    db.select().from(albums).orderBy(asc(albums.id)),
    db.select().from(photos),
    db.select().from(aiJobs).orderBy(desc(aiJobs.createdAt)).limit(3),
  ]);

  const curatedCount = photoRows.filter((p) => p.curated).length;
  const avgScore = photoRows.length ? Math.round(photoRows.reduce((s, p) => s + (p.aestheticScore ?? 0), 0) / photoRows.length) : 0;
  const processed = photoRows.filter((p) => p.aiProcessed).length;

  return (
    <main className="min-h-screen">
      <header className="border-b border-[#eee5dc] bg-white py-12 text-center">
        <p className="eyebrow text-[#b98a5e]">{c.hashtag}</p>
        <h1 className="mt-3 font-display text-5xl sm:text-6xl">The Gallery</h1>
        <p className="mx-auto mt-4 max-w-2xl text-[#6b5a50]">
          Every photo below has been analyzed by our multi-layered AI pipeline — scored for aesthetic quality, scanned for faces, grouped by moment, and captioned into a story.
        </p>
        <div className="mx-auto mt-7 grid max-w-2xl grid-cols-3 gap-3">
          <Stat value={photoRows.length.toString()} label="Photos analyzed" />
          <Stat value={curatedCount.toString()} label="AI-curated" />
          <Stat value={`${avgScore}`} label="Avg. aesthetic" />
        </div>
        {jobRows.length > 0 && (
          <p className="mt-5 text-xs text-[#9c8a7b]">
            Latest pipeline run: “{jobRows[0].name}” · {jobRows[0].status} · {jobRows[0].elapsedMs}ms
          </p>
        )}
      </header>

      <section className="shell py-10">
        <GalleryClient
          albums={albumRows.map((a) => ({ id: a.id, title: a.title, description: a.description ?? "", coverUrl: a.coverUrl }))}
          photos={photoRows.map((p) => ({
            id: p.id,
            albumId: p.albumId,
            url: p.url,
            caption: p.caption ?? "",
            aestheticScore: p.aestheticScore ?? 0,
            faceCount: p.faceCount ?? 0,
            subject: p.subject ?? "",
            groupName: p.groupName ?? "",
            curated: p.curated ?? false,
          }))}
        />
      </section>
    </main>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-[#eee5dc] bg-[#fbf8f4] p-4">
      <div className="font-display text-3xl text-[#b98a5e]">{value}</div>
      <div className="mt-1 text-[11px] uppercase tracking-wider text-[#9c8a7b]">{label}</div>
    </div>
  );
}
