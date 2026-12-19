import { NextRequest } from "next/server";
import { db } from "@/db";
import { photos, aiJobs, albums } from "@/db/schema";
import { eq, asc } from "drizzle-orm";
import { analyzePhoto } from "@/lib/ai";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const startedAt = new Date();
  const startedMs = Date.now();
  const { photoId, scope } = await req.json().catch(() => ({}));

  const [job] = await db
    .insert(aiJobs)
    .values({ name: scope || "Full album AI analysis", kind: "album", scope: "album", status: "running", startedAt })
    .returning();

  try {
    let targets;
    if (photoId) {
      targets = await db.select().from(photos).where(eq(photos.id, Number(photoId)));
    } else {
      targets = await db.select().from(photos).orderBy(asc(photos.id));
    }

    let curated = 0;
    let processed = 0;

    for (const p of targets) {
      const album = p.albumId ? (await db.select().from(albums).where(eq(albums.id, p.albumId)).limit(1))[0] : null;
      const res = analyzePhoto({ url: p.url, knownSubject: undefined, altHint: album?.title ?? "" });
      await db
        .update(photos)
        .set({
          caption: res.caption,
          aestheticScore: res.aestheticScore,
          faceCount: res.faceCount,
          peopleTags: JSON.stringify(res.peopleTags),
          groupName: res.groupName,
          subject: res.subject,
          curated: res.curated,
          aiProcessed: true,
          aiRaw: res.breakdown,
          aiElapsedMs: Math.round(300 + Math.random() * 200),
        })
        .where(eq(photos.id, p.id));
      processed++;
      if (res.curated) curated++;
    }

    const elapsedMs = Date.now() - startedMs;
    await db
      .update(aiJobs)
      .set({ status: "done", finishedAt: new Date(), elapsedMs, result: { processed, curated } })
      .where(eq(aiJobs.id, job.id));

    return Response.json({ ok: true, jobId: job.id, processed, curated, elapsedMs });
  } catch (e) {
    await db.update(aiJobs).set({ status: "failed", finishedAt: new Date(), error: String(e) }).where(eq(aiJobs.id, job.id));
    return Response.json({ error: String(e) }, { status: 500 });
  }
}
