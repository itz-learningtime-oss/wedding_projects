import { db } from "@/db";
import { photos, albums, aiJobs } from "@/db/schema";
import { desc } from "drizzle-orm";
import PageHeader from "@/components/admin/PageHeader";
import PhotoAdmin from "@/components/admin/PhotoAdmin";

export const dynamic = "force-dynamic";

export default async function PhotosAdminPage() {
  const [photoRows, albumRows, jobRows] = await Promise.all([
    db.select().from(photos),
    db.select().from(albums),
    db.select().from(aiJobs).orderBy(desc(aiJobs.createdAt)).limit(6),
  ]);
  return (
    <div className="p-6 sm:p-8">
      <PageHeader
        eyebrow="Album engine"
        title="Photos & AI"
        desc="Upload, analyze, caption, curate and sequence your wedding photography into a shareable digital &amp; print-ready album."
      />
      <PhotoAdmin
        photos={photoRows.map((p) => ({
          id: p.id,
          url: p.url,
          caption: p.caption ?? "",
          score: p.aestheticScore ?? 0,
          faces: p.faceCount ?? 0,
          subject: p.subject ?? "",
          groupName: p.groupName ?? "",
          curated: p.curated ?? false,
          processed: p.aiProcessed ?? false,
          albumId: p.albumId,
        }))}
        albums={albumRows.map((a) => ({ id: a.id, title: a.title }))}
        jobs={jobRows.map((j) => ({ id: j.id, name: j.name, status: j.status, elapsedMs: j.elapsedMs ?? 0, createdAt: (j.createdAt ?? new Date()).toISOString() }))}
      />
    </div>
  );
}
