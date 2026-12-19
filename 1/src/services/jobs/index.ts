/**
 * Job system (spec §42/§43). Long-running work is represented as a database
 * row with progress, logs and per-item errors so the UI never looks frozen and
 * failures can always be retried.
 */
import { and, desc, eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import { activityLog, jobs } from "@/db/schema";

export type JobKind =
  | "MEDIA_IMPORT"
  | "MEDIA_PROCESS"
  | "MEDIA_ANALYZE"
  | "STORY_GENERATE"
  | "SCENE_GENERATE"
  | "EXPERIENCE_BUILD"
  | "QA_RUN"
  | "PUBLISH";

export interface JobHandle {
  id: string;
}

export async function createJob(params: {
  projectId: string | null;
  kind: JobKind;
  label: string;
  total?: number;
}): Promise<JobHandle> {
  const [row] = await db
    .insert(jobs)
    .values({
      projectId: params.projectId,
      kind: params.kind,
      label: params.label,
      total: params.total ?? 0,
      status: "RUNNING",
      logs: [`${new Date().toISOString()} — ${params.label} started`],
    })
    .returning({ id: jobs.id });
  return { id: row.id };
}

export async function updateJob(
  id: string,
  patch: Partial<{
    total: number;
    completed: number;
    failed: number;
    message: string;
    status: "QUEUED" | "RUNNING" | "COMPLETED" | "FAILED" | "CANCELLED";
  }>,
): Promise<void> {
  await db.update(jobs).set(patch).where(eq(jobs.id, id));
}

export async function pushJobError(id: string, message: string, ref?: string): Promise<void> {
  const [row] = await db.select().from(jobs).where(eq(jobs.id, id)).limit(1);
  if (!row) return;
  const errors = [...(row.errors ?? []), { ref, message }].slice(-200);
  await db.update(jobs).set({ errors, failed: (row.failed ?? 0) + 1 }).where(eq(jobs.id, id));
}

export async function finishJob(
  id: string,
  status: "COMPLETED" | "FAILED" | "CANCELLED",
  message?: string,
): Promise<void> {
  const [row] = await db.select().from(jobs).where(eq(jobs.id, id)).limit(1);
  const logs = [...(row?.logs ?? []), `${new Date().toISOString()} — ${status}${message ? `: ${message}` : ""}`];
  await db
    .update(jobs)
    .set({ status, message, finishedAt: new Date(), logs })
    .where(eq(jobs.id, id));
}

export async function listJobs(projectId: string, limit = 12) {
  return db
    .select()
    .from(jobs)
    .where(eq(jobs.projectId, projectId))
    .orderBy(desc(jobs.startedAt))
    .limit(limit);
}

export async function activeJobs(projectId: string) {
  return db
    .select()
    .from(jobs)
    .where(and(eq(jobs.projectId, projectId), inArray(jobs.status, ["QUEUED", "RUNNING"])))
    .orderBy(desc(jobs.startedAt));
}

/** Human-readable observability trail (spec §105). */
export async function logActivity(params: {
  projectId: string | null;
  area: string;
  message: string;
  level?: "info" | "warn" | "error";
  detail?: Record<string, unknown>;
}): Promise<void> {
  try {
    await db.insert(activityLog).values({
      projectId: params.projectId,
      area: params.area,
      message: params.message,
      level: params.level ?? "info",
      detail: params.detail ?? {},
    });
  } catch {
    /* logging must never break a workflow */
  }
}
