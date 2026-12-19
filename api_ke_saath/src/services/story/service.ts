/**
 * Story Engine (spec §22–§24, §40).
 * Versioned, never destructive: regenerating creates a new version and leaves
 * the previous one intact and restorable.
 */
import { and, desc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { chapters, eventClusters, mediaAssets, projects, scenes, stories } from "@/db/schema";
import { generateStory, heuristicStory, planScenesForChapter, type DirectorAsset, type StoryContext } from "@/services/ai/directors";
import { createJob, finishJob, logActivity, updateJob } from "@/services/jobs";
import { advanceStatus, creativeDirectionOf, recordApproval } from "@/services/projects/service";

async function loadContext(projectId: string): Promise<StoryContext | null> {
  const [project] = await db.select().from(projects).where(eq(projects.id, projectId)).limit(1);
  if (!project) return null;
  const assetRows = await db
    .select()
    .from(mediaAssets)
    .where(and(eq(mediaAssets.projectId, projectId), sql`${mediaAssets.kind} <> 'AUDIO'`));
  const clusterRows = await db
    .select()
    .from(eventClusters)
    .where(eq(eventClusters.projectId, projectId))
    .orderBy(eventClusters.order);

  const assets = new Map<string, DirectorAsset>();
  for (const a of assetRows) {
    assets.set(a.id, {
      id: a.id,
      kind: a.kind,
      importanceScore: a.importanceScore,
      qualityScore: a.qualityScore,
      sharpness: a.sharpness,
      compositionScore: a.compositionScore,
      emotionalScore: a.emotionalScore,
      grade: a.grade,
      selected: a.selected,
      captureDate: a.captureDate,
      fileName: a.fileName,
    });
  }

  const clusters = clusterRows.length
    ? clusterRows.map((c) => ({
        id: c.id,
        name: c.name,
        description: c.description,
        assetIds: c.assetIds,
        uncertain: c.uncertain,
        startDate: c.startDate,
      }))
    : [
        {
          id: "all",
          name: "All media",
          description: "No clusters yet — every asset in one block.",
          assetIds: assetRows.map((a) => a.id),
          uncertain: true,
          startDate: null,
        },
      ];

  return {
    projectId,
    projectName: project.name,
    projectType: project.type,
    subjectNames: project.subjectNames ?? [],
    eventDate: project.eventDate,
    location: project.location,
    briefing: project.briefing,
    direction: creativeDirectionOf(project.settings),
    clusters,
    assets,
  };
}

export async function generateStoryVersion(
  projectId: string,
  providerId?: string | null,
): Promise<{ storyId: string; generator: string; notes: string[] }> {
  const ctx = await loadContext(projectId);
  if (!ctx) throw new Error("Project not found");
  if (!ctx.assets.size) throw new Error("Import media before generating a story");

  const job = await createJob({ projectId, kind: "STORY_GENERATE", label: "Generating story structure", total: 3 });
  await advanceStatus(projectId, "STORY_GENERATING");

  let generated: Awaited<ReturnType<typeof generateStory>>;
  try {
    generated = await generateStory(ctx, providerId);
  } catch {
    generated = { story: heuristicStory(ctx), generator: "HEURISTIC", notes: ["AI call threw — deterministic story used."] };
  }
  await updateJob(job.id, { completed: 2 });

  const [{ maxVersion }] = await db
    .select({ maxVersion: sql<number>`coalesce(max(${stories.version}), 0)` })
    .from(stories)
    .where(eq(stories.projectId, projectId));

  const [story] = await db
    .insert(stories)
    .values({
      projectId,
      title: generated.story.title,
      concept: generated.story.concept,
      description: generated.story.description,
      emotionalProgression: generated.story.emotionalProgression,
      musicMood: generated.story.musicMood,
      estimatedDuration: generated.story.estimatedDuration,
      status: "REVIEW",
      version: Number(maxVersion) + 1,
      generator: generated.generator,
      rationale: [generated.story.rationale, ...generated.notes].filter(Boolean).join(" "),
    })
    .returning();

  await db.insert(chapters).values(
    generated.story.chapters.map((c, i) => ({
      storyId: story.id,
      projectId,
      title: c.title,
      purpose: c.purpose,
      description: c.description,
      emotion: c.emotion,
      assetIds: c.assetIds,
      order: i,
      duration: c.duration,
      rationale: c.rationale,
    })),
  );

  await db.update(projects).set({ storyId: story.id, updatedAt: new Date() }).where(eq(projects.id, projectId));
  await advanceStatus(projectId, "STORY_REVIEW");
  await finishJob(job.id, "COMPLETED", `Story v${story.version} via ${generated.generator}`);
  await logActivity({
    projectId,
    area: "story",
    message: `Story v${story.version} generated (${generated.generator}). ${generated.notes.join(" ")}`.trim(),
  });

  return { storyId: story.id, generator: generated.generator, notes: generated.notes };
}

/** Regenerate a single chapter's asset selection + scene plan (spec §24). */
export async function regenerateChapter(chapterId: string): Promise<void> {
  const [chapter] = await db.select().from(chapters).where(eq(chapters.id, chapterId)).limit(1);
  if (!chapter) throw new Error("Chapter not found");
  const ctx = await loadContext(chapter.projectId);
  if (!ctx) throw new Error("Project not found");

  const siblings = await db.select().from(chapters).where(eq(chapters.storyId, chapter.storyId)).orderBy(chapters.order);
  const index = siblings.findIndex((c) => c.id === chapterId);
  const pool = chapter.assetIds.length
    ? chapter.assetIds
    : (ctx.clusters[index]?.assetIds ?? [...ctx.assets.keys()]);
  const ranked = pool
    .map((id) => ctx.assets.get(id))
    .filter((a): a is DirectorAsset => Boolean(a) && a!.selected && a!.grade !== "REJECTED")
    .sort((a, b) => (b.importanceScore ?? 0) - (a.importanceScore ?? 0))
    .slice(0, 12);

  const plan = planScenesForChapter({ index, total: siblings.length, assets: ranked, direction: ctx.direction });
  await db
    .update(chapters)
    .set({
      assetIds: ranked.map((a) => a.id),
      duration: plan.reduce((s, p) => s + p.duration, 0),
      rationale: `Regenerated ${new Date().toISOString().slice(0, 16).replace("T", " ")} from ${ranked.length} highest-importance assets.`,
    })
    .where(eq(chapters.id, chapterId));

  await db.delete(scenes).where(eq(scenes.chapterId, chapterId));
  if (plan.length) {
    await db.insert(scenes).values(
      plan.map((s, i) => ({
        chapterId,
        projectId: chapter.projectId,
        templateId: s.templateId,
        title: s.title || chapter.title,
        caption: s.caption,
        assetIds: s.assetIds,
        videoIds: s.videoIds,
        configuration: s.configuration as unknown as Record<string, unknown>,
        transition: s.transition as unknown as Record<string, unknown>,
        audio: s.audio as unknown as Record<string, unknown>,
        duration: s.duration,
        order: index * 100 + i,
        rationale: s.rationale,
      })),
    );
  }
}

export async function approveStory(projectId: string, storyId: string, notes?: string): Promise<void> {
  await db.update(stories).set({ status: "APPROVED", updatedAt: new Date() }).where(eq(stories.id, storyId));
  await db.update(chapters).set({ approved: true }).where(eq(chapters.storyId, storyId));
  await advanceStatus(projectId, "STORY_APPROVED");
  await recordApproval(projectId, "GATE_STORY", notes);
  await logActivity({ projectId, area: "story", message: "Story approved by the creator." });
}

/** Restore = forward-duplicate. The old version is never destroyed (spec §40). */
export async function duplicateStoryVersion(projectId: string, storyId: string): Promise<string> {
  const [source] = await db.select().from(stories).where(eq(stories.id, storyId)).limit(1);
  if (!source) throw new Error("Story not found");
  const sourceChapters = await db.select().from(chapters).where(eq(chapters.storyId, storyId)).orderBy(chapters.order);
  const [{ maxVersion }] = await db
    .select({ maxVersion: sql<number>`coalesce(max(${stories.version}), 0)` })
    .from(stories)
    .where(eq(stories.projectId, projectId));

  const [copy] = await db
    .insert(stories)
    .values({
      projectId,
      title: source.title,
      concept: source.concept,
      description: source.description,
      emotionalProgression: source.emotionalProgression,
      musicMood: source.musicMood,
      estimatedDuration: source.estimatedDuration,
      status: "REVIEW",
      version: Number(maxVersion) + 1,
      generator: `RESTORED_FROM_v${source.version}`,
      rationale: `Restored from version ${source.version}.`,
    })
    .returning();

  if (sourceChapters.length) {
    await db.insert(chapters).values(
      sourceChapters.map((c) => ({
        storyId: copy.id,
        projectId,
        title: c.title,
        purpose: c.purpose,
        description: c.description,
        emotion: c.emotion,
        assetIds: c.assetIds,
        order: c.order,
        duration: c.duration,
        rationale: c.rationale,
      })),
    );
  }
  await db.update(projects).set({ storyId: copy.id, updatedAt: new Date() }).where(eq(projects.id, projectId));
  return copy.id;
}

export async function listStoryVersions(projectId: string) {
  return db.select().from(stories).where(eq(stories.projectId, projectId)).orderBy(desc(stories.version));
}
