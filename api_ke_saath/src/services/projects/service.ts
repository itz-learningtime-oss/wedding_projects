import { and, count, desc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import {
  approvals,
  automationSchedules,
  campaignRuns,
  chapters,
  clientFeedback,
  clients,
  eventClusters,
  experiences,
  mediaAssets,
  projects,
  qaReports,
  scenes,
  stories,
  studios,
} from "@/db/schema";
import {
  DEFAULT_CREATIVE_DIRECTION,
  type CreativeDirection,
  CreativeDirectionSchema,
} from "@/lib/schemas";
import { derivePipeline, type PipelineState, type ProjectStatus, maxStatus } from "@/lib/lifecycle";
import { createToken } from "@/lib/tokens";

export function slugify(value: string): string {
  return (
    value
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48) || "project"
  );
}

export async function ensureStudio(): Promise<string> {
  const [existing] = await db.select({ id: studios.id }).from(studios).limit(1);
  if (existing) return existing.id;
  const [created] = await db
    .insert(studios)
    .values({ name: "Wedding Experience Studio", slug: "default-studio", branding: {} })
    .returning({ id: studios.id });
  return created.id;
}

export async function uniqueSlug(base: string): Promise<string> {
  const root = slugify(base);
  for (let i = 0; i < 40; i++) {
    const candidate = i === 0 ? root : `${root}-${i + 1}`;
    const [hit] = await db.select({ id: projects.id }).from(projects).where(eq(projects.slug, candidate)).limit(1);
    if (!hit) return candidate;
  }
  return `${root}-${Date.now().toString(36)}`;
}

export function creativeDirectionOf(settings: Record<string, unknown> | null): CreativeDirection {
  const raw = (settings?.creativeDirection ?? {}) as Record<string, unknown>;
  const parsed = CreativeDirectionSchema.safeParse({ ...DEFAULT_CREATIVE_DIRECTION, ...raw });
  return parsed.success ? parsed.data : DEFAULT_CREATIVE_DIRECTION;
}

export interface ProjectSummary {
  id: string;
  name: string;
  slug: string;
  type: string;
  status: ProjectStatus;
  themeId: string;
  clientName: string;
  clientId: string;
  eventDate: Date | null;
  updatedAt: Date;
  publishStatus: string;
  mediaCount: number;
  analyzedCount: number;
  videoCount: number;
  storageBytes: number;
  sceneCount: number;
  hasStory: boolean;
  storyApproved: boolean;
  hasExperience: boolean;
  qaScore: number | null;
  pipeline: PipelineState[];
}

export async function listProjectSummaries(): Promise<ProjectSummary[]> {
  const rows = await db
    .select({
      project: projects,
      clientName: clients.name,
    })
    .from(projects)
    .innerJoin(clients, eq(projects.clientId, clients.id))
    .orderBy(desc(projects.updatedAt));

  if (!rows.length) return [];

  const mediaStats = await db
    .select({
      projectId: mediaAssets.projectId,
      total: count(),
      analyzed: sql<number>`count(*) filter (where ${mediaAssets.analysisStatus} in ('PROCESSED','ANALYZED'))`,
      videos: sql<number>`count(*) filter (where ${mediaAssets.kind} = 'VIDEO')`,
      bytes: sql<number>`coalesce(sum(${mediaAssets.fileSize}), 0)`,
    })
    .from(mediaAssets)
    .groupBy(mediaAssets.projectId);

  const sceneStats = await db
    .select({ projectId: scenes.projectId, total: count() })
    .from(scenes)
    .groupBy(scenes.projectId);

  const pendingGuest = await db
    .select({
      projectId: mediaAssets.projectId,
      total: sql<number>`count(*) filter (where ${mediaAssets.source} = 'GUEST' and ${mediaAssets.moderationStatus} = 'PENDING')`,
    })
    .from(mediaAssets)
    .groupBy(mediaAssets.projectId);

  const feedbackRows = await db
    .select({
      projectId: clientFeedback.projectId,
      total: sql<number>`count(*) filter (where ${clientFeedback.status} = 'OPEN')`,
    })
    .from(clientFeedback)
    .groupBy(clientFeedback.projectId);

  const storyRows = await db
    .select({ projectId: stories.projectId, status: stories.status })
    .from(stories)
    .where(sql`${stories.status} <> 'SUPERSEDED'`);

  const experienceRows = await db.select({ projectId: experiences.projectId }).from(experiences);
  const qaRows = await db
    .select({ projectId: qaReports.projectId, score: qaReports.score, createdAt: qaReports.createdAt })
    .from(qaReports)
    .orderBy(desc(qaReports.createdAt));

  const mediaMap = new Map(mediaStats.map((m) => [m.projectId, m]));
  const sceneMap = new Map(sceneStats.map((s) => [s.projectId, s.total]));
  const qaMap = new Map<string, number>();
  for (const q of qaRows) if (!qaMap.has(q.projectId)) qaMap.set(q.projectId, q.score);

  return rows.map(({ project, clientName }) => {
    const media = mediaMap.get(project.id);
    const storyForProject = storyRows.filter((s) => s.projectId === project.id);
    const pipelineInput = {
      status: project.status as ProjectStatus,
      mediaCount: Number(media?.total ?? 0),
      analyzedCount: Number(media?.analyzed ?? 0),
      hasStory: storyForProject.length > 0,
      storyApproved: storyForProject.some((s) => s.status === "APPROVED"),
      sceneCount: Number(sceneMap.get(project.id) ?? 0),
      hasExperience: experienceRows.some((e) => e.projectId === project.id),
      qaScore: qaMap.get(project.id) ?? null,
      published: project.publishStatus !== "UNPUBLISHED",
    };
    return {
      id: project.id,
      name: project.name,
      slug: project.slug,
      type: project.type,
      status: project.status as ProjectStatus,
      themeId: project.themeId,
      clientName,
      clientId: project.clientId,
      eventDate: project.eventDate,
      updatedAt: project.updatedAt,
      publishStatus: project.publishStatus,
      mediaCount: pipelineInput.mediaCount,
      analyzedCount: pipelineInput.analyzedCount,
      videoCount: Number(media?.videos ?? 0),
      storageBytes: Number(media?.bytes ?? 0),
      sceneCount: pipelineInput.sceneCount,
      hasStory: pipelineInput.hasStory,
      storyApproved: pipelineInput.storyApproved,
      hasExperience: pipelineInput.hasExperience,
      qaScore: pipelineInput.qaScore,
      pipeline: derivePipeline(pipelineInput),
    };
  });
}

export async function getProjectDetail(projectId: string) {
  const [row] = await db
    .select({ project: projects, client: clients })
    .from(projects)
    .innerJoin(clients, eq(projects.clientId, clients.id))
    .where(eq(projects.id, projectId))
    .limit(1);
  if (!row) return null;

  const [mediaStat] = await db
    .select({
      total: count(),
      analyzed: sql<number>`count(*) filter (where ${mediaAssets.analysisStatus} in ('PROCESSED','ANALYZED'))`,
      failed: sql<number>`count(*) filter (where ${mediaAssets.analysisStatus} = 'FAILED')`,
      semantic: sql<number>`count(*) filter (where ${mediaAssets.intelligence} is not null)`,
      videos: sql<number>`count(*) filter (where ${mediaAssets.kind} = 'VIDEO')`,
      images: sql<number>`count(*) filter (where ${mediaAssets.kind} = 'IMAGE')`,
      recommended: sql<number>`count(*) filter (where ${mediaAssets.grade} = 'RECOMMENDED')`,
      bytes: sql<number>`coalesce(sum(${mediaAssets.fileSize}), 0)`,
    })
    .from(mediaAssets)
    .where(eq(mediaAssets.projectId, projectId));

  const [story] = await db
    .select()
    .from(stories)
    .where(and(eq(stories.projectId, projectId), sql`${stories.status} <> 'SUPERSEDED'`))
    .orderBy(desc(stories.version))
    .limit(1);

  const chapterRows = story
    ? await db.select().from(chapters).where(eq(chapters.storyId, story.id)).orderBy(chapters.order)
    : [];

  const sceneRows = await db.select().from(scenes).where(eq(scenes.projectId, projectId)).orderBy(scenes.order);
  const [experience] = await db
    .select()
    .from(experiences)
    .where(eq(experiences.projectId, projectId))
    .orderBy(desc(experiences.version))
    .limit(1);
  const [qa] = await db
    .select()
    .from(qaReports)
    .where(eq(qaReports.projectId, projectId))
    .orderBy(desc(qaReports.createdAt))
    .limit(1);
  const clusterRows = await db
    .select()
    .from(eventClusters)
    .where(eq(eventClusters.projectId, projectId))
    .orderBy(eventClusters.order);
  const approvalRows = await db.select().from(approvals).where(eq(approvals.projectId, projectId));

  const pipeline = derivePipeline({
    status: row.project.status as ProjectStatus,
    mediaCount: Number(mediaStat?.total ?? 0),
    analyzedCount: Number(mediaStat?.analyzed ?? 0),
    hasStory: Boolean(story),
    storyApproved: story?.status === "APPROVED",
    sceneCount: sceneRows.length,
    hasExperience: Boolean(experience),
    qaScore: qa?.score ?? null,
    published: row.project.publishStatus !== "UNPUBLISHED",
  });

  return {
    project: row.project,
    client: row.client,
    stats: {
      total: Number(mediaStat?.total ?? 0),
      analyzed: Number(mediaStat?.analyzed ?? 0),
      failed: Number(mediaStat?.failed ?? 0),
      semantic: Number(mediaStat?.semantic ?? 0),
      videos: Number(mediaStat?.videos ?? 0),
      images: Number(mediaStat?.images ?? 0),
      recommended: Number(mediaStat?.recommended ?? 0),
      bytes: Number(mediaStat?.bytes ?? 0),
    },
    story: story ?? null,
    chapters: chapterRows,
    scenes: sceneRows,
    experience: experience ?? null,
    qa: qa ?? null,
    clusters: clusterRows,
    approvals: approvalRows,
    pipeline,
    direction: creativeDirectionOf(row.project.settings),
  };
}

export type ProjectDetail = NonNullable<Awaited<ReturnType<typeof getProjectDetail>>>;

export async function advanceStatus(projectId: string, target: ProjectStatus): Promise<void> {
  const [row] = await db.select({ status: projects.status }).from(projects).where(eq(projects.id, projectId)).limit(1);
  if (!row) return;
  const next = maxStatus(row.status as ProjectStatus, target);
  await db.update(projects).set({ status: next, updatedAt: new Date() }).where(eq(projects.id, projectId));
}

export async function setStatus(projectId: string, status: ProjectStatus): Promise<void> {
  await db.update(projects).set({ status, updatedAt: new Date() }).where(eq(projects.id, projectId));
}

export async function recordApproval(projectId: string, gate: string, notes?: string): Promise<void> {
  await db.insert(approvals).values({ projectId, gate, notes: notes ?? null });
}
