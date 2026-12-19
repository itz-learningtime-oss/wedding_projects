/**
 * Story Director, Scene Director and Design Director (spec §22, §25, §37).
 *
 * Architectural rule (§108/§109): AI never writes code or invents templates.
 * It selects from the registry and returns parameters. Asset resolution is
 * always deterministic so a model can never reference a photo that isn't real.
 */
import { z } from "zod";
import type { CreativeDirection, SceneCandidate, StoryCandidate } from "@/lib/schemas";
import { StorySchema } from "@/lib/schemas";
import { SCENE_TEMPLATE_MAP, SCENE_TEMPLATES } from "@/rendering/scenes/registry";
import { recordUsage } from "./provider";
import { resolveAIProvider } from "./manager";

export interface DirectorAsset {
  id: string;
  kind: "IMAGE" | "VIDEO" | "AUDIO";
  importanceScore: number | null;
  qualityScore: number | null;
  sharpness: number | null;
  compositionScore: number | null;
  emotionalScore: number | null;
  grade: string;
  selected: boolean;
  captureDate: Date | null;
  fileName: string;
}

export interface DirectorCluster {
  id: string;
  name: string;
  description: string | null;
  assetIds: string[];
  uncertain: boolean;
  startDate: Date | null;
}

export interface StoryContext {
  projectId: string;
  projectName: string;
  projectType: string;
  subjectNames: string[];
  eventDate: Date | null;
  location: string | null;
  briefing: string | null;
  direction: CreativeDirection;
  clusters: DirectorCluster[];
  assets: Map<string, DirectorAsset>;
}

const ARC_TITLES = [
  "The Beginning",
  "The Gathering",
  "The Families",
  "The Celebration",
  "The Ceremony",
  "The People",
  "The Two of You",
  "Golden Hour",
  "Forever",
];

const ARC_EMOTIONS = [
  "anticipation",
  "warmth",
  "joy",
  "reverence",
  "intimacy",
  "elation",
  "tenderness",
  "stillness",
  "hope",
];

function pickArcTitle(index: number, total: number): { title: string; emotion: string } {
  if (index === 0) return { title: ARC_TITLES[0], emotion: ARC_EMOTIONS[0] };
  if (index === total - 1) return { title: "Forever", emotion: "hope" };
  const span = Math.max(1, ARC_TITLES.length - 2);
  const pos = 1 + Math.round(((index - 1) / Math.max(1, total - 2)) * (span - 1));
  return { title: ARC_TITLES[pos], emotion: ARC_EMOTIONS[pos] };
}

function rankAssets(ids: string[], assets: Map<string, DirectorAsset>): DirectorAsset[] {
  return ids
    .map((id) => assets.get(id))
    .filter((a): a is DirectorAsset => Boolean(a))
    .filter((a) => a.selected && a.grade !== "REJECTED" && a.kind !== "AUDIO")
    .sort((a, b) => (b.importanceScore ?? 0) - (a.importanceScore ?? 0));
}

function assetsPerChapter(direction: CreativeDirection): number {
  // Minimalism trims; emotional pacing lengthens.
  const base = 10 - Math.round(direction.minimalism / 20);
  return Math.max(4, Math.min(16, base + Math.round(direction.emotionalPacing / 25)));
}

/** Deterministic Story Director — always available, no model required. */
export function heuristicStory(ctx: StoryContext): StoryCandidate {
  const usableClusters = ctx.clusters.filter((c) => rankAssets(c.assetIds, ctx.assets).length > 0);
  const maxChapters = Math.max(3, Math.min(7, Math.round(3 + usableClusters.length / 2)));
  const clusters = condense(usableClusters, maxChapters);
  const perChapter = assetsPerChapter(ctx.direction);

  const chapters = clusters.map((cluster, i) => {
    const ranked = rankAssets(cluster.assetIds, ctx.assets);
    const chosen = ranked.slice(0, perChapter);
    const arc = pickArcTitle(i, clusters.length);
    const scenes = planScenesForChapter({
      index: i,
      total: clusters.length,
      assets: chosen,
      direction: ctx.direction,
    });
    return {
      title: arc.title,
      purpose: `Carry the viewer through ${cluster.name}`,
      description:
        cluster.description ??
        `Built from ${cluster.assetIds.length} assets grouped chronologically as "${cluster.name}".`,
      emotion: arc.emotion,
      assetIds: chosen.map((a) => a.id),
      sceneRecommendations: scenes.map((s) => ({
        templateId: s.templateId,
        reason: s.rationale,
        assetCount: Math.max(1, s.assetIds.length),
      })),
      duration: Math.round(scenes.reduce((sum, s) => sum + s.duration, 0)),
      rationale: `Chapter derived from chronological cluster "${cluster.name}"${cluster.uncertain ? " (timestamps incomplete — order is uncertain)" : ""}.`,
    };
  });

  const subject = ctx.subjectNames.filter(Boolean).join(" & ");
  return StorySchema.parse({
    title: subject || ctx.projectName,
    concept:
      "A chronological cinematic arc assembled from the actual capture sequence of the project. Chapter titles are structural placeholders you can rename.",
    description: `${chapters.length} chapters derived from ${ctx.clusters.length} chronological clusters across ${ctx.assets.size} assets.`,
    chapters,
    emotionalProgression: chapters.map((c) => c.emotion),
    musicMood: ctx.direction.musicStyle || "cinematic strings",
    estimatedDuration: Math.max(30, chapters.reduce((s, c) => s + c.duration, 0)),
    rationale:
      "Generated deterministically from capture timestamps and measured image quality. No semantic model was used, so no event names were inferred.",
  });
}

function condense(clusters: DirectorCluster[], max: number): DirectorCluster[] {
  if (clusters.length <= max) return clusters;
  const out: DirectorCluster[] = [];
  const bucket = Math.ceil(clusters.length / max);
  for (let i = 0; i < clusters.length; i += bucket) {
    const slice = clusters.slice(i, i + bucket);
    out.push({
      id: slice[0].id,
      name: slice.map((s) => s.name).join(" + "),
      description: `Merged ${slice.length} adjacent clusters to keep the story readable.`,
      assetIds: slice.flatMap((s) => s.assetIds),
      uncertain: slice.some((s) => s.uncertain),
      startDate: slice[0].startDate,
    });
  }
  return out;
}

/* -------------------------------------------------------------------------- */
/* Scene Director                                                             */
/* -------------------------------------------------------------------------- */

export function planScenesForChapter(params: {
  index: number;
  total: number;
  assets: DirectorAsset[];
  direction: CreativeDirection;
}): SceneCandidate[] {
  const { index, total, assets, direction } = params;
  const images = assets.filter((a) => a.kind === "IMAGE");
  const videos = assets.filter((a) => a.kind === "VIDEO");
  const pacing = 1.25 - direction.emotionalPacing / 200; // fast pacing → shorter scenes
  const wantsDepth = direction.threeDIntensity >= 65;
  const scenes: SceneCandidate[] = [];

  const push = (templateId: string, assetIds: string[], videoIds: string[], rationale: string, title = "") => {
    const tpl = SCENE_TEMPLATE_MAP.get(templateId);
    if (!tpl) return;
    scenes.push({
      templateId,
      title,
      caption: "",
      assetIds,
      videoIds,
      duration: Math.max(4, Math.round(tpl.defaultDuration * pacing)),
      configuration: {
        camera: {
          movement: index === 0 ? "slowPush" : index === total - 1 ? "pullBack" : "drift",
          intensity: Math.min(1, direction.animationIntensity / 100),
        },
        layout: { grain: direction.cinematicIntensity / 100, columns: direction.minimalism > 60 ? 3 : 4 },
      },
      transition: {
        type: direction.cinematicIntensity > 70 ? "dissolve" : "cut",
        duration: Math.max(0.3, 1.6 - direction.animationIntensity / 100),
      },
      audio: { mood: direction.musicStyle, volume: 0.55 },
      rationale,
    });
  };

  if (index === 0 && images.length) {
    push("CinematicHero", [images[0].id], [], "Opening frame: highest-importance asset in the first cluster.", "");
  }
  if (videos.length) {
    push(
      "PhotoToVideo",
      images.slice(0, 2).map((a) => a.id),
      [videos[0].id],
      "Signature transition — a still gains motion because this chapter contains video.",
    );
  }
  const rest = images.slice(index === 0 ? 1 : 0);
  if (rest.length >= 6) {
    push(
      wantsDepth ? "PhotoTunnel" : "PhotoWall",
      rest.slice(0, wantsDepth ? 14 : 12).map((a) => a.id),
      [],
      wantsDepth
        ? "3D intensity is high, so a depth scene was selected (renders via DOM fallback until the WebGL tier ships)."
        : "Enough strong frames for an editorial mosaic.",
    );
  } else if (rest.length >= 3) {
    // Creative variation (spec §110): rotate compatible templates so short
    // chapters never all resolve to the same treatment.
    const rotation = ["Gallery", "PhotoStack", "Timeline"] as const;
    const choice = direction.minimalism >= 70 ? "Gallery" : rotation[index % rotation.length];
    push(
      choice,
      rest.map((a) => a.id),
      [],
      choice === "Gallery"
        ? "A small, calm set reads best as a gallery."
        : choice === "PhotoStack"
          ? "Small set treated as a stack of prints for tactile variation."
          : "Small set with usable timestamps reads well as a timeline ribbon.",
    );
  } else if (rest.length >= 1) {
    push("CinematicPortrait", [rest[0].id], [], "Single strong frame held long.");
  }
  if (index === total - 1 && images.length) {
    push("FinalMemory", [images[images.length - 1].id], [], "Closing frame for the final chapter.");
  }
  if (!scenes.length && assets.length) {
    push("Gallery", assets.slice(0, 6).map((a) => a.id), [], "Fallback scene so no chapter is ever empty.");
  }
  return scenes;
}

/** "Why was this photo selected?" (spec §45). */
export function explainAssetChoice(asset: DirectorAsset): string[] {
  const reasons: string[] = [];
  if ((asset.qualityScore ?? 0) >= 0.66) reasons.push("Measured quality is in the recommended band");
  if ((asset.sharpness ?? 0) >= 0.6) reasons.push("High sharpness — holds up full-screen");
  if ((asset.compositionScore ?? 0) >= 0.6) reasons.push("Balanced composition across the frame");
  if ((asset.emotionalScore ?? 0) >= 0.6) reasons.push("Scored high on the emotional signal");
  if (asset.kind === "VIDEO") reasons.push("Motion asset — anchors the signature photo→video transition");
  if (!reasons.length) reasons.push("Included to complete the chapter rhythm; no strong signal either way");
  return reasons;
}

/* -------------------------------------------------------------------------- */
/* Design Director                                                            */
/* -------------------------------------------------------------------------- */

export function recommendTheme(direction: CreativeDirection, projectType: string): { themeId: string; reason: string } {
  if (direction.minimalism >= 70) return { themeId: "modern", reason: "Minimalism is high — structural, quiet design." };
  if (direction.luxuryLevel >= 78) return { themeId: "luxury", reason: "Luxury level is high — ivory and champagne editorial." };
  if (direction.cinematicIntensity >= 78) return { themeId: "cinematic", reason: "Cinematic intensity is high — dark, film-like contrast." };
  if (projectType === "wedding" && direction.emotionalPacing >= 80)
    return { themeId: "dream", reason: "Soft emotional pacing suits pearl and lavender light." };
  return { themeId: "cinematic", reason: "Balanced direction — cinematic is the safe default." };
}

/* -------------------------------------------------------------------------- */
/* AI Story Director (structured, cluster-index based)                        */
/* -------------------------------------------------------------------------- */

const AIStorySchema = z.object({
  title: z.string().max(120),
  concept: z.string().max(600).default(""),
  description: z.string().max(1200).default(""),
  chapters: z
    .array(
      z.object({
        title: z.string().max(80),
        purpose: z.string().max(240).default(""),
        description: z.string().max(600).default(""),
        emotion: z.string().max(60).default("warm"),
        clusterIndices: z.array(z.number().int().min(0)).min(1),
        rationale: z.string().max(400).default(""),
      }),
    )
    .min(1)
    .max(10),
  emotionalProgression: z.array(z.string().max(40)).default([]),
  musicMood: z.string().max(80).default("cinematic strings"),
  rationale: z.string().max(800).default(""),
});

export async function generateStory(
  ctx: StoryContext,
  providerId?: string | null,
): Promise<{ story: StoryCandidate; generator: string; notes: string[] }> {
  const { provider } = await resolveAIProvider(providerId);
  const fallback = heuristicStory(ctx);
  if (!provider.available) {
    return {
      story: fallback,
      generator: "HEURISTIC",
      notes: ["No AI provider configured — story generated deterministically from chronology and measured quality."],
    };
  }

  const digest = ctx.clusters
    .map((c, i) => {
      const ranked = rankAssets(c.assetIds, ctx.assets);
      const videos = ranked.filter((a) => a.kind === "VIDEO").length;
      return `${i}: "${c.name}" — ${ranked.length} usable assets (${videos} video), window ${c.startDate?.toISOString() ?? "unknown"}${c.uncertain ? ", TIMESTAMPS UNCERTAIN" : ""}`;
    })
    .join("\n");

  const result = await provider.generateStructured({
    agent: "StoryDirector",
    operation: "generateStory",
    projectId: ctx.projectId,
    schema: AIStorySchema,
    systemInstruction:
      "You are a story director for a cinematic memory studio. You structure real material into chapters. You must NEVER invent events, people, places or facts. Reference clusters only by index. If evidence is thin, say so in the rationale.",
    prompt: [
      `Project: ${ctx.projectName} (${ctx.projectType})`,
      ctx.subjectNames.length ? `Subjects: ${ctx.subjectNames.join(", ")}` : "",
      ctx.location ? `Location: ${ctx.location}` : "",
      ctx.eventDate ? `Event date: ${ctx.eventDate.toISOString().slice(0, 10)}` : "",
      ctx.briefing ? `Creator briefing: ${ctx.briefing}` : "",
      `Creative direction: cinematic ${ctx.direction.cinematicIntensity}, minimalism ${ctx.direction.minimalism}, pacing ${ctx.direction.emotionalPacing}, luxury ${ctx.direction.luxuryLevel}.`,
      `Chronological clusters:\n${digest}`,
      "Produce between 3 and 7 chapters covering every cluster at least once, in chronological order.",
    ]
      .filter(Boolean)
      .join("\n"),
    contract: `Schema: { "title": string, "concept": string, "description": string, "chapters": [{ "title": string, "purpose": string, "description": string, "emotion": string, "clusterIndices": number[], "rationale": string }], "emotionalProgression": string[], "musicMood": string, "rationale": string }`,
  });

  await recordUsage({
    projectId: ctx.projectId,
    agent: "StoryDirector",
    operation: "generateStory",
    provider: provider.id,
    model: provider.model,
    succeeded: result.ok,
  });

  if (!result.ok || !result.data) {
    return {
      story: fallback,
      generator: "HEURISTIC",
      notes: ["AI story generation failed validation — deterministic story used instead.", ...(result.issues ?? [])],
    };
  }

  const perChapter = assetsPerChapter(ctx.direction);
  const chapters = result.data.chapters.map((ch, i) => {
    const ids = ch.clusterIndices.flatMap((idx) => ctx.clusters[idx]?.assetIds ?? []);
    const ranked = rankAssets(ids, ctx.assets).slice(0, perChapter);
    const scenes = planScenesForChapter({
      index: i,
      total: result.data!.chapters.length,
      assets: ranked,
      direction: ctx.direction,
    });
    return {
      title: ch.title,
      purpose: ch.purpose,
      description: ch.description,
      emotion: ch.emotion,
      assetIds: ranked.map((a) => a.id),
      sceneRecommendations: scenes.map((s) => ({
        templateId: s.templateId,
        reason: s.rationale,
        assetCount: Math.max(1, s.assetIds.length),
      })),
      duration: Math.round(scenes.reduce((sum, s) => sum + s.duration, 0)) || 20,
      rationale: ch.rationale,
    };
  });

  const story = StorySchema.safeParse({
    title: result.data.title,
    concept: result.data.concept,
    description: result.data.description,
    chapters,
    emotionalProgression: result.data.emotionalProgression,
    musicMood: result.data.musicMood,
    estimatedDuration: Math.max(30, chapters.reduce((s, c) => s + c.duration, 0)),
    rationale: result.data.rationale,
  });

  if (!story.success) {
    return { story: fallback, generator: "HEURISTIC", notes: ["AI story failed final validation — deterministic story used."] };
  }
  return { story: story.data, generator: `AI:${provider.model}`, notes: [] };
}

export const SCENE_TEMPLATE_IDS = SCENE_TEMPLATES.map((t) => t.templateId);
