/**
 * Deterministic media analysis (spec §57: use maths, not AI, for maths).
 * No network calls, no model cost — hashing, EXIF, container parsing and
 * classical image quality metrics.
 */
import { createHash } from "node:crypto";

/* ------------------------------- hashing ---------------------------------- */

export function sha256(buffer: Buffer): string {
  return createHash("sha256").update(buffer).digest("hex");
}

/** 64-bit difference hash from a 9x8 greyscale raster. */
export function dHashFromRaster(raster: Uint8Array, w = 9, h = 8): string {
  let bits = "";
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w - 1; x++) {
      bits += raster[y * w + x] > raster[y * w + x + 1] ? "1" : "0";
    }
  }
  let hex = "";
  for (let i = 0; i < bits.length; i += 4) {
    hex += parseInt(bits.slice(i, i + 4).padEnd(4, "0"), 2).toString(16);
  }
  return hex;
}

export function hammingDistanceHex(a: string, b: string): number {
  if (!a || !b || a.length !== b.length) return 64;
  let d = 0;
  for (let i = 0; i < a.length; i++) {
    let x = parseInt(a[i], 16) ^ parseInt(b[i], 16);
    while (x) {
      d += x & 1;
      x >>= 1;
    }
  }
  return d;
}

/* --------------------------- image quality maths -------------------------- */

export interface QualityMetrics {
  sharpness: number;
  exposure: number;
  colorfulness: number;
  composition: number;
  quality: number;
}

/** Laplacian variance over a greyscale raster, normalised to 0..1. */
export function sharpnessFromRaster(gray: Uint8Array, w: number, h: number): number {
  let sum = 0;
  let sumSq = 0;
  let n = 0;
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      const lap =
        4 * gray[i] - gray[i - 1] - gray[i + 1] - gray[i - w] - gray[i + w];
      sum += lap;
      sumSq += lap * lap;
      n++;
    }
  }
  if (!n) return 0;
  const mean = sum / n;
  const variance = sumSq / n - mean * mean;
  // 600+ variance is a crisp photograph; compress with a soft curve.
  return clamp01(Math.log10(1 + Math.max(variance, 0)) / Math.log10(1 + 900));
}

export function exposureFromRaster(gray: Uint8Array): number {
  let sum = 0;
  let clipLow = 0;
  let clipHigh = 0;
  for (let i = 0; i < gray.length; i++) {
    sum += gray[i];
    if (gray[i] < 6) clipLow++;
    if (gray[i] > 249) clipHigh++;
  }
  const mean = sum / gray.length;
  const midness = 1 - Math.abs(mean - 118) / 118;
  const clipping = (clipLow + clipHigh) / gray.length;
  return clamp01(midness * (1 - Math.min(clipping * 1.6, 0.85)));
}

/** Hasler–Süsstrunk colourfulness on an RGB raster. */
export function colorfulnessFromRgb(rgb: Uint8Array): number {
  const n = Math.floor(rgb.length / 3);
  if (!n) return 0;
  let rgSum = 0;
  let rgSq = 0;
  let ybSum = 0;
  let ybSq = 0;
  for (let i = 0; i < n; i++) {
    const r = rgb[i * 3];
    const g = rgb[i * 3 + 1];
    const b = rgb[i * 3 + 2];
    const rg = r - g;
    const yb = 0.5 * (r + g) - b;
    rgSum += rg;
    rgSq += rg * rg;
    ybSum += yb;
    ybSq += yb * yb;
  }
  const rgMean = rgSum / n;
  const ybMean = ybSum / n;
  const rgStd = Math.sqrt(Math.max(rgSq / n - rgMean * rgMean, 0));
  const ybStd = Math.sqrt(Math.max(ybSq / n - ybMean * ybMean, 0));
  const metric =
    Math.sqrt(rgStd * rgStd + ybStd * ybStd) + 0.3 * Math.sqrt(rgMean * rgMean + ybMean * ybMean);
  return clamp01(metric / 110);
}

/**
 * Composition heuristic: how much edge energy sits near the rule-of-thirds
 * intersections versus dead centre, plus a penalty for empty frames.
 */
export function compositionFromRaster(gray: Uint8Array, w: number, h: number): number {
  const cells = new Array(9).fill(0);
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      const e = Math.abs(gray[i] - gray[i + 1]) + Math.abs(gray[i] - gray[i + w]);
      const cx = Math.min(2, Math.floor((x / w) * 3));
      const cy = Math.min(2, Math.floor((y / h) * 3));
      cells[cy * 3 + cx] += e;
    }
  }
  const total = cells.reduce((a, b) => a + b, 0);
  if (total <= 0) return 0.2;
  const norm = cells.map((c) => c / total);
  // Entropy → subject spread. Too concentrated or perfectly flat both score low.
  const entropy = -norm.reduce((acc, v) => (v > 0 ? acc + v * Math.log(v) : acc), 0);
  const spread = clamp01(entropy / Math.log(9));
  const thirdsWeight = norm[0] + norm[2] + norm[6] + norm[8] + norm[1] + norm[3] + norm[5] + norm[7];
  return clamp01(0.55 * spread + 0.45 * clamp01(thirdsWeight));
}

export function combineQuality(m: Omit<QualityMetrics, "quality">): number {
  return clamp01(
    0.42 * m.sharpness + 0.26 * m.exposure + 0.22 * m.composition + 0.1 * m.colorfulness,
  );
}

export function clamp01(v: number): number {
  if (Number.isNaN(v)) return 0;
  return Math.max(0, Math.min(1, v));
}

/* ---------------------------------- EXIF ---------------------------------- */

export interface ExifResult {
  captureDate?: Date;
  orientation?: number;
  cameraMake?: string;
  cameraModel?: string;
}

/** Minimal TIFF/EXIF IFD walker — no dependency, reads only what we need. */
export function parseExif(buf: Buffer): ExifResult {
  try {
    let offset = 0;
    if (buf.length > 6 && buf.toString("ascii", 0, 4) === "Exif") offset = 6;
    if (buf.length < offset + 8) return {};
    const endian = buf.toString("ascii", offset, offset + 2);
    const le = endian === "II";
    if (!le && endian !== "MM") return {};
    const u16 = (o: number) => (le ? buf.readUInt16LE(o) : buf.readUInt16BE(o));
    const u32 = (o: number) => (le ? buf.readUInt32LE(o) : buf.readUInt32BE(o));
    const ifd0 = offset + u32(offset + 4);
    const out: ExifResult = {};

    const readIfd = (start: number, depth: number) => {
      if (depth > 2 || start + 2 > buf.length) return;
      const count = u16(start);
      for (let i = 0; i < count; i++) {
        const entry = start + 2 + i * 12;
        if (entry + 12 > buf.length) return;
        const tag = u16(entry);
        const type = u16(entry + 2);
        const num = u32(entry + 4);
        const valOff = entry + 8;
        const readAscii = () => {
          const size = num;
          const p = size > 4 ? offset + u32(valOff) : valOff;
          if (p + size > buf.length) return "";
          return buf.toString("ascii", p, p + size).replace(/\0+$/, "").trim();
        };
        if (tag === 0x0112 && type === 3) out.orientation = u16(valOff);
        else if (tag === 0x010f) out.cameraMake = readAscii();
        else if (tag === 0x0110) out.cameraModel = readAscii();
        else if (tag === 0x9003 || tag === 0x0132 || tag === 0x9004) {
          const raw = readAscii();
          const m = raw.match(/^(\d{4}):(\d{2}):(\d{2})[ T](\d{2}):(\d{2}):(\d{2})/);
          if (m && !out.captureDate) {
            out.captureDate = new Date(
              Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]),
            );
          }
        } else if (tag === 0x8769) {
          readIfd(offset + u32(valOff), depth + 1);
        }
      }
    };
    readIfd(ifd0, 0);
    return out;
  } catch {
    return {};
  }
}

/* --------------------------- MP4 / MOV container --------------------------- */

export interface VideoContainerInfo {
  durationSeconds?: number;
  width?: number;
  height?: number;
  creationDate?: Date;
  brand?: string;
}

/**
 * Minimal ISO-BMFF walker (mp4/mov/m4v). ffmpeg is the preferred probe when
 * available; this keeps video import functional without it.
 */
export function parseMp4(buf: Buffer): VideoContainerInfo {
  const info: VideoContainerInfo = {};
  try {
    if (buf.length > 12 && buf.toString("ascii", 4, 8) === "ftyp") {
      info.brand = buf.toString("ascii", 8, 12).trim();
    }
    const walk = (start: number, end: number, depth: number) => {
      let p = start;
      while (p + 8 <= end && depth < 6) {
        let size = buf.readUInt32BE(p);
        const type = buf.toString("ascii", p + 4, p + 8);
        let headerSize = 8;
        if (size === 1 && p + 16 <= end) {
          size = Number(buf.readBigUInt64BE(p + 8));
          headerSize = 16;
        }
        if (size < headerSize || p + size > end) break;
        const body = p + headerSize;
        if (type === "moov" || type === "trak" || type === "mdia" || type === "edts") {
          walk(body, p + size, depth + 1);
        } else if (type === "mvhd") {
          const version = buf[body];
          if (version === 0) {
            const created = buf.readUInt32BE(body + 4);
            const timescale = buf.readUInt32BE(body + 12);
            const duration = buf.readUInt32BE(body + 16);
            if (timescale) info.durationSeconds = duration / timescale;
            if (created) info.creationDate = new Date((created - 2082844800) * 1000);
          } else if (version === 1) {
            const created = Number(buf.readBigUInt64BE(body + 4));
            const timescale = buf.readUInt32BE(body + 20);
            const duration = Number(buf.readBigUInt64BE(body + 24));
            if (timescale) info.durationSeconds = duration / timescale;
            if (created) info.creationDate = new Date((created - 2082844800) * 1000);
          }
        } else if (type === "tkhd") {
          const version = buf[body];
          const base = version === 1 ? body + 32 : body + 20;
          const wOff = base + 52;
          if (wOff + 8 <= p + size) {
            const w = buf.readUInt32BE(wOff) / 65536;
            const h = buf.readUInt32BE(wOff + 4) / 65536;
            if (w > 0 && h > 0) {
              info.width = Math.max(info.width ?? 0, Math.round(w));
              info.height = Math.max(info.height ?? 0, Math.round(h));
            }
          }
        }
        p += size;
      }
    };
    walk(0, buf.length, 0);
  } catch {
    /* graceful: partial info is still useful */
  }
  return info;
}
