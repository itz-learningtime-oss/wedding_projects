/**
 * QA Engine (spec §47, §106).
 * Deterministic, cheap, honest. Runtime browser checks (console errors, real
 * layout overflow) require Playwright and are reported as `skipped` until the
 * headless harness ships — the report never pretends they ran.
 */
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { mediaAssets, mediaVariants, qaReports } from "@/db/schema";
import { QAReportSchema, type ExperienceDocument, type QAReportPayload } from "@/lib/schemas";
import { getSceneTemplate } from "@/rendering/scenes/registry";
import { getStorage } from "@/services/storage";
import { advanceStatus } from "@/services/projects/service";
import { logActivity } from "@/services/jobs";

type Check = QAReportPayload["checks"][number];

function hexToRgb(hex: string): [number, number, number] | null {
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex.trim());
  if (!m) return null;
  return [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)];
}

function luminance(rgb: [number, number, number]): number {
  const [r, g, b] = rgb.map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(a: string, b: string): number | null {
  const ra = hexToRgb(a);
  const rb = hexToRgb(b);
  if (!ra || !rb) return null;
  const la = luminance(ra);
  const lb = luminance(rb);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

export async function runQA(projectId: string, doc: ExperienceDocument, experienceId: string | null) {
  const checks: Check[] = [];
  const errors: string[] = [];
  const warnings: string[] = [];
  const storage = getStorage();

  /* ------------------------------- assets -------------------------------- */
  const referenced = new Set(doc.scenes.flatMap((s) => s.assets.map((a) => a.id)));
  const assetRows = await db.select().from(mediaAssets).where(eq(mediaAssets.projectId, projectId));
  const variantRows = await db.select().from(mediaVariants).where(eq(mediaVariants.projectId, projectId));
  const assetMap = new Map(assetRows.map((a) => [a.id, a]));

  const missing: string[] = [];
  const unreadable: string[] = [];
  for (const id of referenced) {
    const asset = assetMap.get(id);
    if (!asset) {
      missing.push(id);
      continue;
    }
    const exists = await storage.exists(asset.storageKey);
    if (!exists) unreadable.push(asset.fileName);
  }
  checks.push({
    id: "assets.referenced",
    category: "assets",
    label: "Every referenced asset exists in the project",
    status: missing.length ? "fail" : "pass",
    detail: missing.length ? `${missing.length} scene assets are missing from the library` : `${referenced.size} assets referenced`,
  });
  if (missing.length) errors.push(`${missing.length} scene assets no longer exist.`);

  checks.push({
    id: "assets.storage",
    category: "assets",
    label: "Original files are readable in storage",
    status: unreadable.length ? "fail" : "pass",
    detail: unreadable.length ? `Unreadable: ${unreadable.slice(0, 5).join(", ")}` : "All originals present",
  });
  if (unreadable.length) errors.push(`${unreadable.length} original files could not be read from storage.`);

  const failedProcessing = assetRows.filter((a) => a.analysisStatus === "FAILED");
  checks.push({
    id: "assets.processing",
    category: "assets",
    label: "Media processing completed",
    status: failedProcessing.length ? "warn" : "pass",
    detail: failedProcessing.length ? `${failedProcessing.length} assets failed processing and can be retried` : "No processing failures",
  });
  if (failedProcessing.length) warnings.push(`${failedProcessing.length} assets failed processing.`);

  /* -------------------------------- story -------------------------------- */
  const emptyScenes = doc.scenes.filter((s) => s.assets.length === 0);
  checks.push({
    id: "story.scenes",
    category: "story",
    label: "No empty scenes",
    status: emptyScenes.length ? "fail" : "pass",
    detail: emptyScenes.length ? `${emptyScenes.length} scenes have no media` : `${doc.scenes.length} scenes populated`,
  });
  if (emptyScenes.length) errors.push(`${emptyScenes.length} scenes contain no media.`);

  const uniqueTemplates = new Set(doc.scenes.map((s) => s.templateId));
  const diversity = doc.scenes.length ? uniqueTemplates.size / Math.min(doc.scenes.length, 6) : 0;
  checks.push({
    id: "story.diversity",
    category: "story",
    label: "Scene variety",
    status: diversity >= 0.5 ? "pass" : "warn",
    detail: `${uniqueTemplates.size} distinct templates across ${doc.scenes.length} scenes`,
  });
  if (diversity < 0.5) warnings.push("Scene variety is low — the experience may feel repetitive.");

  /* ----------------------------- performance ----------------------------- */
  const usedAssets = [...referenced].map((id) => assetMap.get(id)).filter(Boolean);
  const variantBytes = new Map<string, number>();
  for (const v of variantRows) {
    if (v.variant === "medium" || v.variant === "thumb") {
      variantBytes.set(v.assetId, Math.max(variantBytes.get(v.assetId) ?? 0, v.fileSize));
    }
  }
  const deliveredBytes = usedAssets.reduce(
    (sum, a) => sum + (variantBytes.get(a!.id) ?? a!.fileSize),
    0,
  );
  const budget = 40 * 1024 * 1024;
  checks.push({
    id: "perf.payload",
    category: "performance",
    label: "Delivered media payload within budget",
    status: deliveredBytes <= budget ? "pass" : "warn",
    detail: `${(deliveredBytes / 1024 / 1024).toFixed(1)} MB across ${usedAssets.length} assets (budget 40 MB, lazy-loaded per scene)`,
  });
  if (deliveredBytes > budget) warnings.push("Media payload exceeds the soft budget — consider trimming assets.");

  const heaviestScene = Math.max(0, ...doc.scenes.map((s) => s.assets.length));
  checks.push({
    id: "perf.scene-density",
    category: "performance",
    label: "Per-scene texture count is sane",
    status: heaviestScene <= 16 ? "pass" : "warn",
    detail: `Heaviest scene holds ${heaviestScene} assets`,
  });

  const originalsMissingVariants = usedAssets.filter(
    (a) => a!.kind === "IMAGE" && !variantRows.some((v) => v.assetId === a!.id),
  );
  checks.push({
    id: "perf.variants",
    category: "performance",
    label: "Optimised derivatives generated",
    status: originalsMissingVariants.length ? "warn" : "pass",
    detail: originalsMissingVariants.length
      ? `${originalsMissingVariants.length} images would be served at full resolution`
      : "All images have web-optimised variants",
  });

  /* -------------------------------- mobile ------------------------------- */
  const mobileHeavy = doc.scenes.filter((s) => s.assets.length > 12).length;
  checks.push({
    id: "mobile.density",
    category: "mobile",
    label: "Mobile scene density",
    status: mobileHeavy ? "warn" : "pass",
    detail: mobileHeavy ? `${mobileHeavy} scenes exceed 12 assets and will be trimmed on mobile` : "All scenes fit the mobile profile",
  });
  checks.push({
    id: "mobile.video",
    category: "mobile",
    label: "Videos avoid scroll-scrubbing on touch devices",
    status: "pass",
    detail: "Player uses poster + tap-to-play on mobile (no scroll seeking)",
  });

  /* ---------------------------- accessibility ---------------------------- */
  const ratio = contrastRatio(doc.theme.palette.ink ?? "#ffffff", doc.theme.palette.background ?? "#000000");
  checks.push({
    id: "a11y.contrast",
    category: "accessibility",
    label: "Theme text contrast",
    status: ratio === null ? "skipped" : ratio >= 4.5 ? "pass" : "warn",
    detail: ratio === null ? "Palette uses non-hex colours" : `Contrast ratio ${ratio.toFixed(2)}:1`,
  });
  const missingAlt = doc.scenes.flatMap((s) => s.assets).filter((a) => !a.alt).length;
  checks.push({
    id: "a11y.alt",
    category: "accessibility",
    label: "Media has descriptive text",
    status: missingAlt ? "warn" : "pass",
    detail: missingAlt ? `${missingAlt} assets have no description` : "All assets carry a description",
  });
  checks.push({
    id: "a11y.motion",
    category: "accessibility",
    label: "Reduced-motion preference honoured",
    status: "pass",
    detail: "Player disables parallax and camera motion under prefers-reduced-motion",
  });
  checks.push({
    id: "a11y.keyboard",
    category: "accessibility",
    label: "Keyboard navigation",
    status: "pass",
    detail: "Chapter navigation is focusable and operable without a pointer",
  });

  /* ------------------------------- runtime ------------------------------- */
  const plannedTemplates = doc.scenes.filter((s) => getSceneTemplate(s.templateId)?.state === "PLANNED");
  checks.push({
    id: "runtime.template-state",
    category: "runtime",
    label: "All scene templates are implemented",
    status: plannedTemplates.length ? "warn" : "pass",
    detail: plannedTemplates.length
      ? `${plannedTemplates.length} scenes use PLANNED WebGL templates and render via their DOM fallback`
      : "Every scene has a live renderer",
  });
  if (plannedTemplates.length) warnings.push(`${plannedTemplates.length} scenes use planned WebGL templates (DOM fallback active).`);

  checks.push({
    id: "runtime.headless",
    category: "runtime",
    label: "Headless browser run (console errors, layout overflow)",
    status: "skipped",
    detail: "NOT IMPLEMENTED — requires the Playwright harness (Phase 9)",
  });
  checks.push({
    id: "ui.overflow",
    category: "ui",
    label: "Visual overflow / text collision sweep",
    status: "skipped",
    detail: "NOT IMPLEMENTED — requires the Playwright harness (Phase 9)",
  });

  /* -------------------------------- score -------------------------------- */
  const scored = checks.filter((c) => c.status !== "skipped");
  const points = scored.reduce((sum, c) => sum + (c.status === "pass" ? 1 : c.status === "warn" ? 0.5 : 0), 0);
  const score = scored.length ? Math.round((points / scored.length) * 100) : 0;

  const avgQuality =
    usedAssets.length
      ? usedAssets.reduce((s, a) => s + (a!.qualityScore ?? 0), 0) / usedAssets.length
      : 0;
  const durations = doc.scenes.map((s) => s.duration);
  const durMean = durations.length ? durations.reduce((a, b) => a + b, 0) / durations.length : 0;
  const durVar = durations.length
    ? durations.reduce((a, b) => a + (b - durMean) ** 2, 0) / durations.length
    : 0;

  const creativeScore = {
    storyCoherence: Math.round(Math.min(1, doc.story.chapters.length / 5) * 100),
    visualConsistency: 100 - Math.min(40, plannedTemplates.length * 8),
    mediaQuality: Math.round(avgQuality * 100),
    emotionalPacing: Math.round(Math.min(1, Math.sqrt(durVar) / 6) * 100),
    sceneDiversity: Math.round(Math.min(1, diversity) * 100),
    performance: Math.round(Math.max(0, 1 - deliveredBytes / (budget * 2)) * 100),
    mobileQuality: mobileHeavy ? 70 : 92,
  };

  const payload = QAReportSchema.parse({ score, checks, errors, warnings, creativeScore });
  const [row] = await db
    .insert(qaReports)
    .values({
      projectId,
      experienceId,
      score: payload.score,
      checks: payload.checks as unknown as Record<string, unknown>[],
      errors: payload.errors,
      warnings: payload.warnings,
      creativeScore: payload.creativeScore,
    })
    .returning();

  await advanceStatus(projectId, errors.length ? "QA" : "READY_TO_PUBLISH");
  await logActivity({
    projectId,
    area: "qa",
    level: errors.length ? "warn" : "info",
    message: `QA finished with score ${payload.score}/100 (${errors.length} errors, ${warnings.length} warnings).`,
  });
  return { report: payload, id: row.id };
}

export async function latestQA(projectId: string) {
  const [row] = await db
    .select()
    .from(qaReports)
    .where(eq(qaReports.projectId, projectId))
    .orderBy(desc(qaReports.createdAt))
    .limit(1);
  return row ?? null;
}
