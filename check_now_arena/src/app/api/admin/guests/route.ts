import { NextRequest } from "next/server";
import { db } from "@/db";
import { guests, parties } from "@/db/schema";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const name = String(body.name ?? "").trim();
  if (!name) return Response.json({ error: "Guest name is required." }, { status: 400 });

  let partyId = body.partyId ? Number(body.partyId) : null;
  const partyName = String(body.partyName ?? "").trim();

  if (!partyId && partyName) {
    const existing = await db.select().from(parties).where(eq(parties.name, partyName)).limit(1);
    if (existing.length) partyId = existing[0].id;
    else {
      const [p] = await db.insert(parties).values({ name: partyName }).returning();
      partyId = p.id;
    }
  }

  const [g] = await db
    .insert(guests)
    .values({
      name,
      email: body.email || null,
      phone: body.phone || null,
      partyId,
      partyRole: body.partyRole || "guest",
      isChild: !!body.isChild,
      rsvpStatus: "pending",
      invitedAt: new Date(),
    })
    .returning();

  return Response.json({ ok: true, guest: g });
}

export async function DELETE(req: NextRequest) {
  const id = Number(req.nextUrl.searchParams.get("id"));
  if (!id) return Response.json({ error: "Missing id." }, { status: 400 });
  await db.delete(guests).where(eq(guests.id, id));
  return Response.json({ ok: true });
}
