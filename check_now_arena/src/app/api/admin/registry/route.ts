import { NextRequest } from "next/server";
import { db } from "@/db";
import { registryItems } from "@/db/schema";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const { id } = await req.json();
  const rows = await db.select().from(registryItems).where(eq(registryItems.id, Number(id))).limit(1);
  const item = rows[0];
  if (!item) return Response.json({ error: "Item not found." }, { status: 404 });
  const [updated] = await db
    .update(registryItems)
    .set({ purchased: !item.purchased })
    .where(eq(registryItems.id, item.id))
    .returning();
  return Response.json({ ok: true, item: updated });
}

export async function DELETE(req: NextRequest) {
  const id = Number(req.nextUrl.searchParams.get("id"));
  if (!id) return Response.json({ error: "Missing id." }, { status: 400 });
  await db.delete(registryItems).where(eq(registryItems.id, id));
  return Response.json({ ok: true });
}
