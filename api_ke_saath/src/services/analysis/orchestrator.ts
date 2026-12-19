/**
 * AI Memory Engine orchestration (spec §66).
 * Incremental by default: only assets without stored intelligence are analysed
 * (spec §57/§104 — never re-send the same image to a model).
 */
import { and, eq, inArray, isNull, sql } from "drizzle-orm";
import { db } from "@/db";
import { eventClusters, mediaAssets, mediaVariants } from "@/db/schema";
import type { MediaAnalysis } from "@/lib/schemas";
import {
  analyseAssetSemantics,
  clusterByTime,
  nameClustersWithAI,
  type AnalysableAsset,
} from "@/services/ai/analysts";
import { resolveAIProvider } from "@/services/ai/manager";
import { createJob, finishJob, logActivity, pushJobError, updateJob } from "@/services/jobs";
import { getStorage } from "@/services/storage";
import { advanceStatus } from "@/services/projects/service";

function toAnalysable(row: typeof mediaAssets.$inferSelect): AnalysableAsset {
  return {
    id: row.id,
    kind: row.kind,
    fileName: row.fileName,
    width: row.width,
    height: row.height,
    orientation: row.orientation,
    duration: row.duration,
    captureDate: row.captureDate,
    createdAt: row.createdAt,
    qualityScore: row.qualityScore,
    sharpness: row.sharpness,
    exposure: row.exposure,
    colorfulness: row.colorfulness,
    compositionScore: row.compositionScore,
  };
}

export interface AnalysisOptions {
  projectId: string;
  projectType: string;
  /** Only analyse assets that have never been analysed (default true). */
  onlyNew?: boolean;
  assetIds?: string[];
  /** Optional provider override — otherwise the creator's default is used. */
  providerId?: string | null;
}

export async function runAnalysis(options: AnalysisOptions): Promise<{ jobId: string }> {
  const { projectId } = options;
  const onlyNew = options.onlyNew ?? true;

  const where = options.assetIds?.length
    ? and(eq(mediaAssets.projectId, projectId), inArray(mediaAssets.id, options.assetIds))
    : onlyNew
      ? and(eq(mediaAssets.projectId, projectId), isNull(mediaAssets.intelligence))
      : eq(mediaAssets.projectId, projectId);

  const targets = await db.select().from(mediaAssets).where(where);
  const job = await createJob({
    projectId,
    kind: "MEDIA_ANALYZE",
    label: `Analysing ${targets.length} assets`,
    total: targets.length,
  });

  void (async () => {
    const storage = getStorage();
    const { provider: activeProvider, model: activeModel } = await resolveAIProvider(options.providerId);
    let done = 0;
    const analyses = new Map<string, MediaAnalysis>();

    for (const row of targets) {
      try {
        let thumbnail: { mimeType: string; data: string } | undefined;
        if (activeProvider.available && row.kind === "IMAGE") {
          const [variant] = await db
            .select()
            .from(mediaVariants)
            .where(and(eq(mediaVariants.assetId, row.id), eq(mediaVariants.variant, "thumb")))
            .limit(1);
          if (variant) {
            const buf = await storage.get(variant.storageKey);
            thumbnail = { mimeType: variant.mimeType, data: buf.toString("base64") };
          }
        }
        const analysis = await analyseAssetSemantics({
          projectId,
          asset: toAnalysable(row),
          thumbnail,
          projectType: options.projectType,
          providerId: options.providerId,
        });
        analyses.set(row.id, analysis);
        await db
          .update(mediaAssets)
          .set({
            intelligence: analysis as unknown as Record<string, unknown>,
            emotionalScore: analysis.emotionalScore,
            tags: Array.from(new Set([...(row.tags ?? []), ...analysis.tags])).slice(0, 24),
            analysisStatus: "ANALYZED",
            analysisError: null,
            importanceScore: Math.min(
              1,
              (row.qualityScore ?? 0.5) * 0.6 + analysis.emotionalScore * 0.4,
            ),
            updatedAt: new Date(),
          })
          .where(eq(mediaAssets.id, row.id));
        done++;
        if (done % 3 === 0 || done === targets.length) await updateJob(job.id, { completed: done });
      } catch (error) {
        await pushJobError(job.id, error instanceof Error ? error.message : "Analysis failed", row.fileName);
      }
    }

    await updateJob(job.id, { completed: done, message: "Clustering timeline" });

    try {
      await rebuildClusters(projectId, options.projectType, analyses, options.providerId);
    } catch (error) {
      await pushJobError(job.id, error instanceof Error ? error.message : "Clustering failed", "clusters");
    }

    await advanceStatus(projectId, "MEDIA_READY");
    await finishJob(job.id, "COMPLETED", `${done} assets analysed via ${activeProvider.available ? `${activeProvider.id}/${activeModel}` : "deterministic metrics"}`);
    await logActivity({
      projectId,
      area: "analysis",
      message: `Analysis finished for ${done} assets${activeProvider.available ? ` via ${activeProvider.id}` : " (deterministic mode — no AI provider available)"}.`,
    });
  })();

  return { jobId: job.id };
}

export async function rebuildClusters(
  projectId: string,
  projectType: string,
  analyses?: Map<string, MediaAnalysis>,
  providerId?: string | null,
): Promise<number> {
  const rows = await db
    .select()
    .from(mediaAssets)
    .where(and(eq(mediaAssets.projectId, projectId), sql`${mediaAssets.kind} <> 'AUDIO'`));
  if (!rows.length) return 0;

  const analysisMap = analyses ?? new Map<string, MediaAnalysis>();
  if (!analyses) {
    for (const r of rows) {
      if (r.intelligence) analysisMap.set(r.id, r.intelligence as unknown as MediaAnalysis);
    }
  }

  let clusters = clusterByTime(rows.map(toAnalysable));
  clusters = await nameClustersWithAI({ projectId, projectType, clusters, analyses: analysisMap, providerId });

  await db.delete(eventClusters).where(and(eq(eventClusters.projectId, projectId), eq(eventClusters.source, "HEURISTIC")));
  if (clusters.length) {
    await db.insert(eventClusters).values(
      clusters.map((c, i) => ({
        projectId,
        name: c.name,
        description: c.description,
        assetIds: c.assetIds,
        confidence: c.confidence,
        uncertain: c.uncertain,
        startDate: c.startDate,
        endDate: c.endDate,
        order: i,
        source: "HEURISTIC",
      })),
    );
  }
  return clusters.length;
}
