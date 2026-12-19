/**
 * StorageProvider abstraction (spec §102).
 * The studio only ever talks to this interface, so the backing store can move
 * to GCS / S3 / R2 later without touching feature code.
 */
import { createReadStream, existsSync } from "node:fs";
import { mkdir, readFile, rm, stat, writeFile, readdir } from "node:fs/promises";
import path from "node:path";
import type { Readable } from "node:stream";

export interface StoredObject {
  key: string;
  size: number;
  contentType: string;
}

export interface StorageProvider {
  readonly id: string;
  put(key: string, data: Buffer, contentType: string): Promise<StoredObject>;
  get(key: string): Promise<Buffer>;
  stream(key: string): Promise<Readable>;
  delete(key: string): Promise<void>;
  deletePrefix(prefix: string): Promise<void>;
  exists(key: string): Promise<boolean>;
  list(prefix: string): Promise<string[]>;
  /** Public/served URL for a key (route-handler backed in the local provider). */
  getUrl(key: string): string;
  size(key: string): Promise<number>;
}

const MEDIA_ROOT = process.env.MEDIA_ROOT
  ? path.resolve(process.env.MEDIA_ROOT)
  : path.join(process.cwd(), ".data", "media");

function safeJoin(key: string): string {
  const normalized = path
    .normalize(key)
    .replace(/^(\.\.(\/|\\|$))+/, "")
    .replace(/^[/\\]+/, "");
  const full = path.join(MEDIA_ROOT, normalized);
  if (!full.startsWith(MEDIA_ROOT)) throw new Error("Invalid storage key");
  return full;
}

export class LocalStorageProvider implements StorageProvider {
  readonly id = "local-fs";

  async put(key: string, data: Buffer, contentType: string): Promise<StoredObject> {
    const full = safeJoin(key);
    await mkdir(path.dirname(full), { recursive: true });
    await writeFile(full, data);
    return { key, size: data.byteLength, contentType };
  }

  async get(key: string): Promise<Buffer> {
    return readFile(safeJoin(key));
  }

  async stream(key: string): Promise<Readable> {
    return createReadStream(safeJoin(key));
  }

  async delete(key: string): Promise<void> {
    await rm(safeJoin(key), { force: true });
  }

  async deletePrefix(prefix: string): Promise<void> {
    await rm(safeJoin(prefix), { force: true, recursive: true });
  }

  async exists(key: string): Promise<boolean> {
    return existsSync(safeJoin(key));
  }

  async list(prefix: string): Promise<string[]> {
    const full = safeJoin(prefix);
    if (!existsSync(full)) return [];
    const entries = await readdir(full, { withFileTypes: true, recursive: true });
    return entries
      .filter((e) => e.isFile())
      .map((e) => path.join(path.relative(MEDIA_ROOT, e.parentPath ?? full), e.name));
  }

  async size(key: string): Promise<number> {
    const s = await stat(safeJoin(key));
    return s.size;
  }

  getUrl(key: string): string {
    return `/api/storage?key=${encodeURIComponent(key)}`;
  }
}

let provider: StorageProvider | null = null;

export function getStorage(): StorageProvider {
  if (!provider) provider = new LocalStorageProvider();
  return provider;
}

export const storageKeys = {
  original: (projectId: string, assetId: string, ext: string) =>
    `projects/${projectId}/originals/${assetId}${ext}`,
  variant: (projectId: string, assetId: string, variant: string, ext: string) =>
    `projects/${projectId}/variants/${assetId}-${variant}${ext}`,
  projectPrefix: (projectId: string) => `projects/${projectId}`,
  export: (projectId: string, name: string) => `projects/${projectId}/exports/${name}`,
};
