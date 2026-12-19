import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { mediaAssets, mediaVariants } from "@/db/schema";
import { getStorage } from "@/services/storage";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ assetId: string }> };

const FALLBACK_ORDER: Record<string, string[]> = {
  thumb: ["thumb", "medium", "large"],
  medium: ["medium", "large", "thumb"],
  large: ["large", "medium", "thumb"],
  poster: ["thumb", "medium"],
};

export async function GET(request: Request, { params }: Ctx) {
  const { assetId } = await params;
  const variant = new URL(request.url).searchParams.get("v") ?? "medium";
  const [asset] = await db.select().from(mediaAssets).where(eq(mediaAssets.id, assetId)).limit(1);
  if (!asset) return new Response("Not found", { status: 404 });

  const storage = getStorage();
  let key = asset.storageKey;
  let contentType = asset.mimeType;

  if (variant !== "original") {
    const order = FALLBACK_ORDER[variant] ?? ["medium"];
    for (const name of order) {
      const [row] = await db
        .select()
        .from(mediaVariants)
        .where(and(eq(mediaVariants.assetId, assetId), eq(mediaVariants.variant, name)))
        .limit(1);
      if (row) {
        key = row.storageKey;
        contentType = row.mimeType;
        break;
      }
    }
  }

  if (!(await storage.exists(key))) return new Response("Asset file missing", { status: 410 });
  const buffer = await storage.get(key);
  return new Response(new Uint8Array(buffer), {
    headers: {
      "Content-Type": contentType || "application/octet-stream",
      "Content-Length": String(buffer.byteLength),
      "Cache-Control": "private, max-age=3600",
      "Content-Disposition": `inline; filename="${encodeURIComponent(asset.fileName)}"`,
    },
  });
}
