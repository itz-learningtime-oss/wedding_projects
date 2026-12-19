/**
 * Media Engine (spec §13–§17).
 * Ingest → preserve original → derive adaptive variants → deterministic
 * metadata + quality metrics → exact & perceptual duplicate detection.
 *
 * Originals are never modified or overwritten.
 */
import { and, eq, ne } from "drizzle-orm";
import sharp from "sharp";
import { db } from "@/db";
import { mediaAssets, mediaVariants } from "@/db/schema";
import { getStorage, storageKeys } from "@/services/storage";
import {
  clamp01,
  colorfulnessFromRgb,
  combineQuality,
  compositionFromRaster,
  dHashFromRaster,
  exposureFromRaster,
  hammingDistanceHex,
  parseExif,
  parseMp4,
  sha256,
  sharpnessFromRaster,
} from "./analyzers";

export const SIMILARITY_THRESHOLD = 12;

export interface IngestInput {
  projectId: string;
  fileName: string;
  mimeType: string;
  buffer: Buffer;
  source?: "OFFICIAL" | "CLIENT" | "GUEST";
  moderationStatus?: "PENDING" | "APPROVED" | "REJECTED";
  uploadedByName?: string | null;
  uploadedByEmail?: string | null;
}

export interface IngestResult {
  status: "created" | "duplicate" | "failed";
  assetId?: string;
  duplicateOfId?: string;
  message?: string;
}

const IMAGE_MIME = /^image\/(jpeg|jpg|png|webp|avif|tiff|heic|heif|gif)$/i;
const VIDEO_MIME = /^video\/(mp4|quicktime|webm|x-m4v|x-msvideo|mpeg)$/i;
const AUDIO_MIME = /^audio\/(mpeg|mp3|wav|ogg|aac|x-m4a|mp4)$/i;

export function detectKind(mimeType: string, fileName: string): "IMAGE" | "VIDEO" | "AUDIO" | null {
  if (IMAGE_MIME.test(mimeType)) return "IMAGE";
  if (VIDEO_MIME.test(mimeType)) return "VIDEO";
  if (AUDIO_MIME.test(mimeType)) return "AUDIO";
  const ext = fileName.toLowerCase().split(".").pop() ?? "";
  if (["jpg", "jpeg", "png", "webp", "avif", "tif", "tiff", "heic", "heif"].includes(ext)) return "IMAGE";
  if (["mp4", "mov", "m4v", "webm", "avi"].includes(ext)) return "VIDEO";
  if (["mp3", "wav", "m4a", "aac", "ogg"].includes(ext)) return "AUDIO";
  return null;
}

function extOf(fileName: string): string {
  const i = fileName.lastIndexOf(".");
  return i > 0 ? fileName.slice(i).toLowerCase() : "";
}

function gradeFor(quality: number): "RECOMMENDED" | "USABLE" | "LOW_QUALITY" {
  if (quality >= 0.66) return "RECOMMENDED";
  if (quality >= 0.4) return "USABLE";
  return "LOW_QUALITY";
}

/** Adaptive derivative plan — no blind five-variant explosion (spec §14). */
function variantPlan(width: number): { variant: string; width: number }[] {
  const plan = [{ variant: "thumb", width: 480 }];
  if (width > 1100) plan.push({ variant: "medium", width: 1280 });
  if (width > 2200) plan.push({ variant: "large", width: 2048 });
  return plan.filter((v) => v.width <= Math.max(width, 480));
}

export async function ingestFile(input: IngestInput): Promise<IngestResult> {
  const storage = getStorage();
  const kind = detectKind(input.mimeType, input.fileName);
  if (!kind) return { status: "failed", message: `Unsupported file type: ${input.fileName}` };

  const hash = sha256(input.buffer);
  const [existing] = await db
    .select({ id: mediaAssets.id })
    .from(mediaAssets)
    .where(and(eq(mediaAssets.projectId, input.projectId), eq(mediaAssets.hash, hash)))
    .limit(1);
  if (existing) {
    return { status: "duplicate", duplicateOfId: existing.id, message: "Identical file already imported" };
  }

  const [asset] = await db
    .insert(mediaAssets)
    .values({
      projectId: input.projectId,
      kind,
      source: input.source ?? "OFFICIAL",
      moderationStatus: input.moderationStatus ?? "APPROVED",
      uploadedByName: input.uploadedByName ?? null,
      uploadedByEmail: input.uploadedByEmail ?? null,
      fileName: input.fileName,
      storageKey: "pending",
      mimeType: input.mimeType || "application/octet-stream",
      fileSize: input.buffer.byteLength,
      hash,
      analysisStatus: "PROCESSING",
    })
    .returning({ id: mediaAssets.id });

  const key = storageKeys.original(input.projectId, asset.id, extOf(input.fileName));
  await storage.put(key, input.buffer, input.mimeType);
  await db.update(mediaAssets).set({ storageKey: key }).where(eq(mediaAssets.id, asset.id));

  try {
    if (kind === "IMAGE") await processImage(input.projectId, asset.id, input.buffer);
    else if (kind === "VIDEO") await processVideo(input.projectId, asset.id, input.buffer);
    else await processAudio(asset.id);
    await assignSimilarityGroup(input.projectId, asset.id);
  } catch (error) {
    await db
      .update(mediaAssets)
      .set({
        analysisStatus: "FAILED",
        analysisError: error instanceof Error ? error.message : "Processing failed",
      })
      .where(eq(mediaAssets.id, asset.id));
    return { status: "created", assetId: asset.id, message: "Stored, but processing failed" };
  }

  return { status: "created", assetId: asset.id };
}

async function processImage(projectId: string, assetId: string, buffer: Buffer): Promise<void> {
  const storage = getStorage();
  const image = sharp(buffer, { failOn: "none" });
  const meta = await image.metadata();
  const width = meta.width ?? 0;
  const height = meta.height ?? 0;
  const exif = meta.exif ? parseExif(Buffer.from(meta.exif)) : {};

  // Metric rasters (small, cheap, deterministic).
  const grayW = 160;
  const grayH = Math.max(1, Math.round((grayW * (height || 1)) / (width || 1)));
  const gray = new Uint8Array(
    await sharp(buffer, { failOn: "none" })
      .rotate()
      .greyscale()
      .resize(grayW, grayH, { fit: "fill" })
      .raw()
      .toBuffer(),
  );
  const rgb = new Uint8Array(
    await sharp(buffer, { failOn: "none" }).rotate().resize(64, 64, { fit: "fill" }).removeAlpha().raw().toBuffer(),
  );
  const hashRaster = new Uint8Array(
    await sharp(buffer, { failOn: "none" })
      .rotate()
      .greyscale()
      .resize(9, 8, { fit: "fill" })
      .raw()
      .toBuffer(),
  );

  const sharpness = sharpnessFromRaster(gray, grayW, grayH);
  const exposure = exposureFromRaster(gray);
  const colorfulness = colorfulnessFromRgb(rgb);
  const composition = compositionFromRaster(gray, grayW, grayH);
  const quality = combineQuality({ sharpness, exposure, colorfulness, composition });
  const phash = dHashFromRaster(hashRaster);

  for (const step of variantPlan(width || 480)) {
    const out = await sharp(buffer, { failOn: "none" })
      .rotate()
      .resize({ width: step.width, withoutEnlargement: true })
      .webp({ quality: step.variant === "thumb" ? 74 : 82 })
      .toBuffer({ resolveWithObject: true });
    const vKey = storageKeys.variant(projectId, assetId, step.variant, ".webp");
    await storage.put(vKey, out.data, "image/webp");
    await db
      .insert(mediaVariants)
      .values({
        assetId,
        projectId,
        variant: step.variant,
        storageKey: vKey,
        width: out.info.width,
        height: out.info.height,
        fileSize: out.info.size,
        mimeType: "image/webp",
      })
      .onConflictDoNothing();
  }

  const megapixels = (width * height) / 1_000_000;
  const resolutionFactor = clamp01(megapixels / 12);
  await db
    .update(mediaAssets)
    .set({
      width,
      height,
      orientation: width === height ? "square" : width > height ? "landscape" : "portrait",
      captureDate: exif.captureDate ?? null,
      phash,
      sharpness,
      exposure,
      colorfulness,
      compositionScore: composition,
      qualityScore: quality,
      importanceScore: clamp01(quality * 0.75 + resolutionFactor * 0.25),
      grade: gradeFor(quality),
      analysisStatus: "PROCESSED",
      analysisError: null,
      metadata: {
        format: meta.format ?? null,
        hasAlpha: meta.hasAlpha ?? false,
        density: meta.density ?? null,
        cameraMake: exif.cameraMake ?? null,
        cameraModel: exif.cameraModel ?? null,
        exifOrientation: exif.orientation ?? null,
        megapixels: Number(megapixels.toFixed(2)),
      },
      updatedAt: new Date(),
    })
    .where(eq(mediaAssets.id, assetId));
}

async function processVideo(projectId: string, assetId: string, buffer: Buffer): Promise<void> {
  const info = parseMp4(buffer);
  const width = info.width ?? null;
  const height = info.height ?? null;
  await db
    .update(mediaAssets)
    .set({
      width,
      height,
      orientation: width && height ? (width >= height ? "landscape" : "portrait") : null,
      duration: info.durationSeconds ?? null,
      captureDate: info.creationDate ?? null,
      qualityScore: 0.6,
      importanceScore: 0.72,
      grade: "USABLE",
      analysisStatus: "PROCESSED",
      metadata: {
        container: info.brand ?? null,
        posterFrame: "NOT_IMPLEMENTED — requires ffmpeg in the runtime",
        scrubStrategy: "NORMAL_VIDEO",
        probe: info.durationSeconds ? "container-parse" : "unavailable",
      },
      updatedAt: new Date(),
    })
    .where(eq(mediaAssets.id, assetId));
}

async function processAudio(assetId: string): Promise<void> {
  await db
    .update(mediaAssets)
    .set({
      analysisStatus: "PROCESSED",
      grade: "USABLE",
      qualityScore: 0.5,
      metadata: { note: "Audio bed. Creator must supply licensed music (spec §35)." },
      updatedAt: new Date(),
    })
    .where(eq(mediaAssets.id, assetId));
}

/** Perceptual grouping of near-identical frames (spec §16). */
export async function assignSimilarityGroup(projectId: string, assetId: string): Promise<void> {
  const [asset] = await db.select().from(mediaAssets).where(eq(mediaAssets.id, assetId)).limit(1);
  if (!asset?.phash) return;
  const others = await db
    .select({
      id: mediaAssets.id,
      phash: mediaAssets.phash,
      group: mediaAssets.similarityGroup,
      quality: mediaAssets.qualityScore,
    })
    .from(mediaAssets)
    .where(and(eq(mediaAssets.projectId, projectId), ne(mediaAssets.id, assetId)));

  let group: string | null = null;
  for (const other of others) {
    if (!other.phash) continue;
    if (hammingDistanceHex(asset.phash, other.phash) <= SIMILARITY_THRESHOLD) {
      group = other.group ?? `sim-${other.id.slice(0, 8)}`;
      if (!other.group) {
        await db.update(mediaAssets).set({ similarityGroup: group }).where(eq(mediaAssets.id, other.id));
      }
      break;
    }
  }
  await db
    .update(mediaAssets)
    .set({ similarityGroup: group ?? `sim-${assetId.slice(0, 8)}` })
    .where(eq(mediaAssets.id, assetId));
}

export interface SimilarSet {
  group: string;
  assetIds: string[];
  bestAssetId: string;
  reasons: string[];
}

/** Groups with more than one member, with a recommended keeper + reasoning. */
export async function findSimilarSets(projectId: string): Promise<SimilarSet[]> {
  const rows = await db
    .select({
      id: mediaAssets.id,
      group: mediaAssets.similarityGroup,
      quality: mediaAssets.qualityScore,
      sharpness: mediaAssets.sharpness,
      composition: mediaAssets.compositionScore,
      exposure: mediaAssets.exposure,
      kind: mediaAssets.kind,
    })
    .from(mediaAssets)
    .where(and(eq(mediaAssets.projectId, projectId), eq(mediaAssets.kind, "IMAGE")));

  const map = new Map<string, typeof rows>();
  for (const r of rows) {
    if (!r.group) continue;
    const list = map.get(r.group) ?? [];
    list.push(r);
    map.set(r.group, list);
  }
  const sets: SimilarSet[] = [];
  for (const [group, list] of map) {
    if (list.length < 2) continue;
    const best = [...list].sort((a, b) => (b.quality ?? 0) - (a.quality ?? 0))[0];
    const reasons: string[] = [];
    if ((best.sharpness ?? 0) >= 0.6) reasons.push("highest sharpness in the set");
    if ((best.composition ?? 0) >= 0.6) reasons.push("strongest composition");
    if ((best.exposure ?? 0) >= 0.6) reasons.push("best exposure balance");
    if (!reasons.length) reasons.push("highest overall quality score in the set");
    sets.push({ group, assetIds: list.map((l) => l.id), bestAssetId: best.id, reasons });
  }
  return sets.sort((a, b) => b.assetIds.length - a.assetIds.length);
}
