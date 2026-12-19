import { NextRequest } from "next/server";
import { db } from "@/db";
import { photos } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const { url, albumId } = await req.json();
  if (!url) return Response.json({ error: "Image URL required." }, { status: 400 });
  const [p] = await db
    .insert(photos)
    .values({ url: String(url), albumId: albumId ? Number(albumId) : null, aiProcessed: false })
    .returning();
  return Response.json({ ok: true, photo: p });
}
