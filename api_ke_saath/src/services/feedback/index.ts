import { and, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { clientFeedback, experiences, projects, scenes } from "@/db/schema";
import { logActivity } from "@/services/jobs";

export async function listFeedback(projectId: string) {
  return db.select().from(clientFeedback).where(eq(clientFeedback.projectId, projectId)).orderBy(desc(clientFeedback.createdAt));
}

export async function createFeedback(params: {
  projectId: string;
  experienceId?: string | null;
  sceneId?: string | null;
  chapterId?: string | null;
  authorName?: string | null;
  authorEmail?: string | null;
  type?: string;
  rating?: number | null;
  message: string;
}) {
  const [row] = await db
    .insert(clientFeedback)
    .values({
      projectId: params.projectId,
      experienceId: params.experienceId ?? null,
      sceneId: params.sceneId ?? null,
      chapterId: params.chapterId ?? null,
      authorName: params.authorName ?? null,
      authorEmail: params.authorEmail ?? null,
      type: params.type ?? "GENERAL",
      rating: params.rating ?? null,
      message: params.message,
    })
    .returning();
  await logActivity({ projectId: params.projectId, area: "feedback", message: `New client feedback received${params.sceneId ? " for a specific scene" : ""}.` });
  return row;
}

export async function updateFeedbackStatus(id: string, status: "OPEN" | "RESOLVED" | "DISMISSED") {
  const [row] = await db
    .update(clientFeedback)
    .set({ status, resolvedAt: status === "OPEN" ? null : new Date() })
    .where(eq(clientFeedback.id, id))
    .returning();
  return row ?? null;
}

export async function resolveClientToken(token: string) {
  const [project] = await db.select().from(projects).where(eq(projects.clientPortalToken, token)).limit(1);
  if (!project) return null;
  const [experience] = await db.select().from(experiences).where(eq(experiences.projectId, project.id)).orderBy(desc(experiences.version)).limit(1);
  const sceneRows = await db.select({ id: scenes.id, title: scenes.title, chapterId: scenes.chapterId }).from(scenes).where(eq(scenes.projectId, project.id)).orderBy(scenes.order);
  return { project, experience, scenes: sceneRows };
}
