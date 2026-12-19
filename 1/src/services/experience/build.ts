/**
 * Experience Engine (spec §28, §91).
 * Story + Scenes + Theme + Media -> a single validated, renderable document.
 * The document is self-contained so the player never queries the studio DB.
 */
import { and, desc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { chapters, experiences, mediaAssets, projects, scenes, stories, themes } from "@/db/schema";
import { ExperienceDocumentSchema, type ExperienceDocument } from "@/lib/schemas";
import { BUILT_IN_THEMES, getBuiltInTheme } from "@/rendering/themes/registry";
import { planScenesForChapter, type DirectorAsset } from "@/services/ai/directors";
import { advanceStatus, creativeDirectionOf } from "@/services/projects/service";
import { logActivity } from "@/services/jobs";
import { mediaUrl } from "@/lib/urls";
import type { ThemeDefinition } from "@/lib/schemas";

export async function resolveTheme(themeId: string): Promise<ThemeDefinition> {
  const [custom] = await db.select().from(themes).where(eq(themes.id, themeId)).limit(1);
  if (custom) {
    return {
      id: custom.id,
      name: custom.name,
      description: custom.description ?? "",
      palette: custom.palette,
      typography: custom.typography,
      effects: custom.effects,
      lighting: custom.lighting,
      transitions: custom.transitions,
      layout: custom.layout,
    };
  }
  return getBuiltInTheme(themeId);
}

/** Generates scenes for every chapter of the active story (idempotent rebuild). */
export async function generateScenes(projectId: string): Promise<number> {
  const [project] = await db.select().from(projects).where(eq(projects.id, projectId)).limit(1);
  if (!project) throw new Error("Project not found");
  const [story] = await db
    .select()
    .from(stories)
    .where(and(eq(stories.projectId, projectId), sql`${stories.status} <> 'SUPERSEDED'`))
    .orderBy(desc(stories.version))
    .limit(1);
  if (!story) throw new Error("Generate a story first");

  const chapterRows = await db.select().from(chapters).where(eq(chapters.storyId, story.id)).orderBy(chapters.order);
  const assetRows = await db.select().from(mediaAssets).where(eq(mediaAssets.projectId, projectId));
  const assetMap = new Map<string, DirectorAsset>(
    assetRows.map((a) => [
      a.id,
      {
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
      },
    ]),
  );
  const direction = creativeDirectionOf(project.settings);

  await db.delete(scenes).where(eq(scenes.projectId, projectId));
  let total = 0;
  for (let i = 0; i < chapterRows.length; i++) {
    const chapter = chapterRows[i];
    const chapterAssets = chapter.assetIds
      .map((id) => assetMap.get(id))
      .filter((a): a is DirectorAsset => Boolean(a));
    const plan = planScenesForChapter({ index: i, total: chapterRows.length, assets: chapterAssets, direction });
    if (!plan.length) continue;
    await db.insert(scenes).values(
      plan.map((s, j) => ({
        chapterId: chapter.id,
        projectId,
        templateId: s.templateId,
        title: s.title || chapter.title,
        caption: s.caption || chapter.purpose || "",
        assetIds: s.assetIds,
        videoIds: s.videoIds,
        configuration: s.configuration as unknown as Record<string, unknown>,
        transition: s.transition as unknown as Record<string, unknown>,
        audio: s.audio as unknown as Record<string, unknown>,
        duration: s.duration,
        order: i * 100 + j,
        rationale: s.rationale,
      })),
    );
    total += plan.length;
  }
  await logActivity({ projectId, area: "scenes", message: `${total} scenes generated from ${chapterRows.length} chapters.` });
  return total;
}

export async function buildExperience(projectId: string, label = "Version A"): Promise<{ id: string; document: ExperienceDocument }> {
  const [project] = await db.select().from(projects).where(eq(projects.id, projectId)).limit(1);
  if (!project) throw new Error("Project not found");
  const [story] = await db
    .select()
    .from(stories)
    .where(and(eq(stories.projectId, projectId), sql`${stories.status} <> 'SUPERSEDED'`))
    .orderBy(desc(stories.version))
    .limit(1);
  if (!story) throw new Error("Generate a story first");

  const chapterRows = await db.select().from(chapters).where(eq(chapters.storyId, story.id)).orderBy(chapters.order);
  let sceneRows = await db.select().from(scenes).where(eq(scenes.projectId, projectId)).orderBy(scenes.order);

  // Scenes belonging to a superseded story version are stale — never render them.
  const currentChapterIds = new Set(chapterRows.map((c) => c.id));
  const stale =
    sceneRows.length > 0 && sceneRows.some((s) => !s.chapterId || !currentChapterIds.has(s.chapterId));
  if (!sceneRows.length || stale) {
    await generateScenes(projectId);
    sceneRows = await db.select().from(scenes).where(eq(scenes.projectId, projectId)).orderBy(scenes.order);
  }

  const assetRows = await db.select().from(mediaAssets).where(eq(mediaAssets.projectId, projectId));
  const assetMap = new Map(assetRows.map((a) => [a.id, a]));
  const theme = await resolveTheme(project.themeId);
  const chapterTitle = new Map(chapterRows.map((c) => [c.id, c.title]));
  const direction = creativeDirectionOf(project.settings);

  const document: ExperienceDocument = ExperienceDocumentSchema.parse({
    version: 1,
    generatedAt: new Date().toISOString(),
    project: {
      id: project.id,
      name: project.name,
      type: project.type,
      eventDate: project.eventDate ? project.eventDate.toISOString() : null,
      location: project.location,
      subjectNames: project.subjectNames ?? [],
    },
    theme,
    story: {
      title: story.title,
      concept: story.concept ?? "",
      chapters: chapterRows.map((c) => ({ id: c.id, title: c.title, purpose: c.purpose ?? "" })),
    },
    scenes: sceneRows.map((s) => {
      const ids = [...s.assetIds, ...s.videoIds];
      return {
        id: s.id,
        templateId: s.templateId,
        chapterId: s.chapterId,
        chapterTitle: s.chapterId ? (chapterTitle.get(s.chapterId) ?? "") : "",
        title: s.title ?? "",
        caption: s.caption ?? "",
        duration: s.duration,
        transition: s.transition,
        configuration: s.configuration,
        assets: ids
          .map((id) => assetMap.get(id))
          .filter((a): a is NonNullable<typeof a> => Boolean(a))
          .map((a) => ({
            id: a.id,
            kind: a.kind,
            src: a.kind === "IMAGE" ? mediaUrl(a.id, "medium") : mediaUrl(a.id, "original"),
            poster: a.kind === "VIDEO" ? undefined : mediaUrl(a.id, "thumb"),
            width: a.width,
            height: a.height,
            alt: (a.intelligence as { description?: string } | null)?.description ?? a.fileName,
          })),
      };
    }),
    audio: { mood: story.musicMood ?? "", enabled: false },
    renderProfiles: {
      desktop: direction.threeDIntensity >= 65 ? "HIGH" : "MEDIUM",
      tablet: "MEDIUM",
      mobile: "LOW",
    },
  });

  const [{ maxVersion }] = await db
    .select({ maxVersion: sql<number>`coalesce(max(${experiences.version}), 0)` })
    .from(experiences)
    .where(eq(experiences.projectId, projectId));

  const [row] = await db
    .insert(experiences)
    .values({
      projectId,
      storyId: story.id,
      themeId: project.themeId,
      label,
      version: Number(maxVersion) + 1,
      status: "READY",
      document: document as unknown as Record<string, unknown>,
    })
    .returning();

  await db.update(projects).set({ experienceId: row.id, updatedAt: new Date() }).where(eq(projects.id, projectId));
  await advanceStatus(projectId, "PREVIEW");
  await logActivity({ projectId, area: "experience", message: `Experience v${row.version} built with ${document.scenes.length} scenes.` });
  return { id: row.id, document };
}

export async function latestExperience(projectId: string) {
  const [row] = await db
    .select()
    .from(experiences)
    .where(eq(experiences.projectId, projectId))
    .orderBy(desc(experiences.version))
    .limit(1);
  return row ?? null;
}

export const AVAILABLE_THEMES = BUILT_IN_THEMES;
