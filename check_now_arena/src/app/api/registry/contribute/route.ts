import { NextRequest } from "next/server";
import { db } from "@/db";
import { registryItems, registryContributions } from "@/db/schema";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const { itemId, name, message } = await req.json();
    if (!itemId) return Response.json({ error: "Missing item." }, { status: 400 });

    const rows = await db.select().from(registryItems).where(eq(registryItems.id, Number(itemId))).limit(1);
    const item = rows[0];
    if (!item) return Response.json({ error: "Item not found." }, { status: 404 });

    const reserved = item.quantityReserved ?? 0;
    if (reserved >= (item.quantity ?? 1)) {
      return Response.json({ error: "This gift has already been fully reserved." }, { status: 409 });
    }

    const newReserved = reserved + 1;
    await db
      .update(registryItems)
      .set({ quantityReserved: newReserved, purchased: newReserved >= (item.quantity ?? 1) })
      .where(eq(registryItems.id, item.id));

    await db.insert(registryContributions).values({
      itemId: item.id,
      name: name || "Anonymous",
      message: message || "",
      amount: item.price ?? 0,
    });

    const [updated] = await db.select().from(registryItems).where(eq(registryItems.id, item.id)).limit(1);
    return Response.json({ ok: true, item: updated });
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 });
  }
}
