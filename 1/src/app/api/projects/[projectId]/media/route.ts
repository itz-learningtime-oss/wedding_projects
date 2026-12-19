import { and, asc, desc, eq, ilike, or, sql, type SQL } from "drizzle-orm";
import { db } from "@/db";
import { mediaAssets, projects } from "@/db/schema";
import { fail, guard, ok } from "@/lib/api";
import { ingestFile } from "@/services/media/pipeline";
import { createJob, finishJob, logActivity, pushJobError, updateJob } from "@/services/jobs";
import { advanceStatus } from "@/services/projects/service";

export const dynamic = "force-dynamic";
export const maxDuration = 300;

type Ctx = { params: Promise<{ projectId: string }> };

export async function GET(request: Request, { params }: Ctx) {
  return guard(async () => {
    const { projectId } = await params;
    const url = new URL(request.url);
    const search = url.searchParams.get("q")?.trim();
    const grade = url.searchParams.get("grade");
    const kind = url.searchParams.get("kind");
    const source = url.searchParams.get("source");
    const sort = url.searchParams.get("sort") ?? "capture";
    const limit = Math.min(Number(url.searchParams.get("limit") ?? 120), 500);
    const offset = Math.max(Number(url.searchParams.get("offset") ?? 0), 0);

    const filters: SQL[] = [eq(mediaAssets.projectId, projectId)];
    if (grade && grade !== "ALL") filters.push(eq(mediaAssets.grade, grade as "RECOMMENDED"));
    if (kind && kind !== "ALL") filters.push(eq(mediaAssets.kind, kind as "IMAGE"));
    if (search) {
      const like = `%${search}%`;
      const clause = or(
        ilike(mediaAssets.fileName, like),
        sql`${mediaAssets.tags}::text ilike ${like}`,
        sql`coalesce(${mediaAssets.intelligence}::text, '') ilike ${like}`,
      );
      if (clause) filters.push(clause);
    }

    const orderBy =
      sort === "quality"
        ? [desc(mediaAssets.qualityScore)]
        : sort === "name"
          ? [asc(mediaAssets.fileName)]
          : sort === "recent"
            ? [desc(mediaAssets.createdAt)]
            : [asc(sql`${mediaAssets.captureDate} nulls last`), asc(mediaAssets.createdAt)];

    const rows = await db
      .select()
      .from(mediaAssets)
      .where(and(...filters))
      .orderBy(...orderBy)
      .limit(limit)
      .offset(offset);

    const [{ total }] = await db
      .select({ total: sql<number>`count(*)` })
      .from(mediaAssets)
      .where(and(...filters));

    return ok({ rows, total: Number(total), limit, offset });
  });
}

export async function POST(request: Request, { params }: Ctx) {
  return guard(async () => {
    const { projectId } = await params;
    const [project] = await db.select().from(projects).where(eq(projects.id, projectId)).limit(1);
    if (!project) return fail("Project not found", 404);

    const form = await request.formData();
    const files = form.getAll("files").filter((f): f is File => f instanceof File);
    if (!files.length) return fail("No files supplied");

    const job = await createJob({
      projectId,
      kind: "MEDIA_IMPORT",
      label: `Importing ${files.length} file${files.length === 1 ? "" : "s"}`,
      total: files.length,
    });
    await advanceStatus(projectId, "IMPORTING");

    const results: { fileName: string; status: string; assetId?: string; message?: string }[] = [];
    let completed = 0;

    for (const file of files) {
      try {
        const buffer = Buffer.from(await file.arrayBuffer());
        const result = await ingestFile({
          projectId,
          fileName: file.name,
          mimeType: file.type,
          buffer,
        });
        results.push({ fileName: file.name, status: result.status, assetId: result.assetId, message: result.message });
        if (result.status === "failed") await pushJobError(job.id, result.message ?? "Import failed", file.name);
      } catch (error) {
        const message = error instanceof Error ? error.message : "Import failed";
        results.push({ fileName: file.name, status: "failed", message });
        await pushJobError(job.id, message, file.name);
      }
      completed++;
      await updateJob(job.id, { completed });
    }

    await finishJob(job.id, "COMPLETED", `${results.filter((r) => r.status === "created").length} imported`);
    await advanceStatus(projectId, "PROCESSING");
    await logActivity({
      projectId,
      area: "media",
      message: `Imported ${results.filter((r) => r.status === "created").length} of ${files.length} files.`,
    });

    return ok({ results, jobId: job.id });
  });
}
