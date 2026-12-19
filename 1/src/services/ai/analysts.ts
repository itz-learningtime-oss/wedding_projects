/**
 * Media Analyst + Event Agent (spec §37).
 *
 * Both agents follow the same rule: deterministic signal first, model second,
 * and anything the system cannot actually know is marked `uncertain`.
 * AI never invents events, people or facts (spec §4).
 */
import { z } from "zod";
import type { MediaAnalysis } from "@/lib/schemas";
import { MediaAnalysisSchema } from "@/lib/schemas";
import { recordUsage } from "./provider";
import { resolveAIProvider } from "./manager";

/** Naming-only contract: the model may rename clusters, never regroup them. */
const ClusterNamingSchema = z
  .object({
    name: z.string().max(80),
    description: z.string().max(400).default(""),
    confidence: z.number().min(0).max(1),
    uncertain: z.boolean().default(true),
  })
  .array();

export interface AnalysableAsset {
  id: string;
  kind: "IMAGE" | "VIDEO" | "AUDIO";
  fileName: string;
  width: number | null;
  height: number | null;
  orientation: string | null;
  duration: number | null;
  captureDate: Date | null;
  createdAt: Date;
  qualityScore: number | null;
  sharpness: number | null;
  exposure: number | null;
  colorfulness: number | null;
  compositionScore: number | null;
}

function timeOfDay(date: Date | null): "morning" | "afternoon" | "evening" | "night" | "unknown" {
  if (!date) return "unknown";
  const h = date.getHours();
  if (h < 5) return "night";
  if (h < 12) return "morning";
  if (h < 17) return "afternoon";
  if (h < 21) return "evening";
  return "night";
}

/**
 * Deterministic description built only from measurable image statistics.
 * Explicitly low-confidence and flagged uncertain — it is a placeholder for a
 * vision model, never a claim about what happened.
 */
export function heuristicMediaAnalysis(asset: AnalysableAsset): MediaAnalysis {
  const bright = (asset.exposure ?? 0.5) > 0.62;
  const colourful = (asset.colorfulness ?? 0.3) > 0.45;
  const tod = timeOfDay(asset.captureDate);
  const tags: string[] = [];
  if (asset.orientation) tags.push(asset.orientation);
  if (asset.kind === "VIDEO") tags.push("video");
  if (colourful) tags.push("colour-rich");
  if (bright) tags.push("bright");
  if ((asset.sharpness ?? 0) > 0.65) tags.push("crisp");
  if (tod !== "unknown") tags.push(tod);

  const descriptor =
    asset.kind === "VIDEO"
      ? `Video clip${asset.duration ? ` of ${Math.round(asset.duration)}s` : ""}`
      : `${asset.orientation ?? "unknown-orientation"} photograph`;

  return MediaAnalysisSchema.parse({
    description: `${descriptor}. Statistical read only — no vision model configured, so subject matter is unknown.`,
    peopleCount: 0,
    emotion: "unknown",
    activity: "unknown",
    eventGuess: "unknown",
    setting: "unknown",
    timeOfDayGuess: tod,
    objects: [],
    tags,
    visualStyle: colourful ? "vivid" : "restrained",
    emotionalScore: Math.min(1, (asset.qualityScore ?? 0.5) * 0.6 + (asset.colorfulness ?? 0.3) * 0.4),
    confidence: 0.25,
    uncertain: true,
    source: "HEURISTIC",
    reasons: [
      "Derived from sharpness, exposure, colour and capture metadata",
      "Semantic content NOT analysed — configure an AI provider in Settings to enable vision",
    ],
  });
}

/** Vision analysis via the configured provider; falls back deterministically. */
export async function analyseAssetSemantics(params: {
  projectId: string;
  asset: AnalysableAsset;
  thumbnail?: { mimeType: string; data: string };
  projectType: string;
  /** Optional override — otherwise the creator's default provider is used. */
  providerId?: string | null;
}): Promise<MediaAnalysis> {
  const { provider } = await resolveAIProvider(params.providerId);
  if (!provider.available || !params.thumbnail || params.asset.kind !== "IMAGE") {
    return heuristicMediaAnalysis(params.asset);
  }
  const result = await provider.generateStructured({
    agent: "MediaAnalyst",
    operation: "analyseAsset",
    projectId: params.projectId,
    schema: MediaAnalysisSchema,
    systemInstruction:
      "You are a photo editor for a cinematic memory studio. Describe ONLY what is visibly present. Never guess names, relationships or events that are not visible. Use `uncertain: true` and low confidence whenever unsure.",
    prompt: `Analyse this ${params.projectType} photograph for story planning. Filename: ${params.asset.fileName}.`,
    contract: MEDIA_CONTRACT,
    images: [params.thumbnail],
  });
  await recordUsage({
    projectId: params.projectId,
    agent: "MediaAnalyst",
    operation: "analyseAsset",
    provider: provider.id,
    model: provider.model,
    succeeded: result.ok,
  });
  if (result.ok && result.data) return { ...result.data, source: "AI" };
  return heuristicMediaAnalysis(params.asset);
}

const MEDIA_CONTRACT = `Schema: {
  "description": string, "peopleCount": integer, "emotion": string, "activity": string,
  "eventGuess": string, "setting": "indoor"|"outdoor"|"unknown",
  "timeOfDayGuess": "morning"|"afternoon"|"evening"|"night"|"unknown",
  "objects": string[], "tags": string[], "visualStyle": string,
  "emotionalScore": number 0..1, "confidence": number 0..1, "uncertain": boolean,
  "source": "AI", "reasons": string[]
}`;

/* -------------------------------------------------------------------------- */
/* Event Agent — chronological clustering                                     */
/* -------------------------------------------------------------------------- */

export interface ClusterResult {
  name: string;
  description: string;
  assetIds: string[];
  confidence: number;
  uncertain: boolean;
  startDate: Date | null;
  endDate: Date | null;
}

const DAY_LABEL = ["Morning", "Midday", "Afternoon", "Evening", "Night"];

function slotFor(date: Date): string {
  const h = date.getHours();
  if (h < 11) return DAY_LABEL[0];
  if (h < 14) return DAY_LABEL[1];
  if (h < 17) return DAY_LABEL[2];
  if (h < 21) return DAY_LABEL[3];
  return DAY_LABEL[4];
}

/**
 * Deterministic time-gap clustering. Uses real capture timestamps when they
 * exist; otherwise falls back to import order and marks the result uncertain.
 */
export function clusterByTime(assets: AnalysableAsset[]): ClusterResult[] {
  if (!assets.length) return [];
  const dated = assets.filter((a) => a.captureDate);
  const useCapture = dated.length >= Math.max(3, assets.length * 0.5);
  const sorted = [...assets].sort((a, b) => {
    const at = (useCapture ? a.captureDate : null)?.getTime() ?? a.createdAt.getTime();
    const bt = (useCapture ? b.captureDate : null)?.getTime() ?? b.createdAt.getTime();
    return at - bt;
  });

  const times = sorted.map((a) => (useCapture ? a.captureDate : null)?.getTime() ?? a.createdAt.getTime());
  const gaps: number[] = [];
  for (let i = 1; i < times.length; i++) gaps.push(times[i] - times[i - 1]);
  const sortedGaps = [...gaps].sort((a, b) => a - b);
  const median = sortedGaps.length ? sortedGaps[Math.floor(sortedGaps.length / 2)] : 0;
  const threshold = Math.max(median * 8, 40 * 60 * 1000);

  const groups: AnalysableAsset[][] = [];
  let current: AnalysableAsset[] = [];
  for (let i = 0; i < sorted.length; i++) {
    if (i > 0 && times[i] - times[i - 1] > threshold && current.length) {
      groups.push(current);
      current = [];
    }
    current.push(sorted[i]);
  }
  if (current.length) groups.push(current);

  // Merge tiny fragments into their neighbour so the story engine gets usable blocks.
  const merged: AnalysableAsset[][] = [];
  for (const g of groups) {
    if (g.length < 3 && merged.length) merged[merged.length - 1].push(...g);
    else merged.push(g);
  }

  const dayIndex = new Map<string, number>();
  return merged.map((group, i) => {
    const start = useCapture ? group[0].captureDate : null;
    const end = useCapture ? group[group.length - 1].captureDate : null;
    let name = `Session ${i + 1}`;
    if (start) {
      const dayKey = start.toISOString().slice(0, 10);
      if (!dayIndex.has(dayKey)) dayIndex.set(dayKey, dayIndex.size + 1);
      const day = dayIndex.get(dayKey)!;
      name = `Day ${day} · ${slotFor(start)}`;
    }
    return {
      name,
      description: useCapture
        ? `${group.length} assets captured in one continuous block. Name is derived from timestamps, not from recognised events.`
        : `${group.length} assets grouped by import order because capture timestamps are missing.`,
      assetIds: group.map((a) => a.id),
      confidence: useCapture ? 0.7 : 0.3,
      uncertain: !useCapture,
      startDate: start ?? null,
      endDate: end ?? null,
    };
  });
}

/** Optional AI naming pass over deterministic clusters. Never re-groups assets. */
export async function nameClustersWithAI(params: {
  projectId: string;
  projectType: string;
  clusters: ClusterResult[];
  analyses: Map<string, MediaAnalysis>;
  providerId?: string | null;
}): Promise<ClusterResult[]> {
  const { provider } = await resolveAIProvider(params.providerId);
  if (!provider.available) return params.clusters;
  const summary = params.clusters.map((c, i) => {
    const tags = c.assetIds
      .map((id) => params.analyses.get(id))
      .filter(Boolean)
      .flatMap((a) => a!.tags.concat(a!.activity, a!.eventGuess))
      .filter((t) => t && t !== "unknown");
    const top = [...new Set(tags)].slice(0, 12);
    return `${i}: ${c.assetIds.length} assets, window ${c.startDate?.toISOString() ?? "unknown"}, observed: ${top.join(", ") || "no semantic data"}`;
  });

  const result = await provider.generateStructured({
    agent: "EventAgent",
    operation: "nameClusters",
    projectId: params.projectId,
    schema: ClusterNamingSchema,
    systemInstruction:
      "You name chronological photo clusters for a memory studio. Only use names supported by the observed evidence. If evidence is weak, keep the neutral name and set uncertain=true.",
    prompt: `Project type: ${params.projectType}. Clusters:\n${summary.join("\n")}\nReturn one object per cluster IN THE SAME ORDER. Keep assetIds empty; only naming matters.`,
    contract: `Schema: array of { "name": string, "description": string, "assetIds": string[], "confidence": number 0..1, "uncertain": boolean }`,
  });
  await recordUsage({
    projectId: params.projectId,
    agent: "EventAgent",
    operation: "nameClusters",
    provider: provider.id,
    model: provider.model,
    succeeded: result.ok,
  });
  if (!result.ok || !result.data || result.data.length !== params.clusters.length) return params.clusters;
  return params.clusters.map((c, i) => ({
    ...c,
    name: result.data![i].name || c.name,
    description: result.data![i].description || c.description,
    confidence: Math.min(c.confidence, result.data![i].confidence),
    uncertain: c.uncertain || result.data![i].uncertain,
  }));
}
