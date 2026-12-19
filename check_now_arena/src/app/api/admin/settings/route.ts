import { NextRequest } from "next/server";
import { db } from "@/db";
import { couple } from "@/db/schema";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const b = await req.json();
  const rows = await db.select().from(couple).limit(1);
  if (!rows.length) return Response.json({ error: "No couple profile to update." }, { status: 400 });

  const patch: Record<string, any> = {};
  for (const key of Object.keys(b)) {
    patch[key] = key === "weddingDate" ? new Date(b[key]) : b[key];
  }

  const [updated] = await db.update(couple).set(patch).where(eq(couple.id, rows[0].id)).returning();
  return Response.json({ ok: true, couple: updated });
}
