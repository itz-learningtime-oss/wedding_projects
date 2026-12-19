import { NextRequest } from "next/server";
import { db } from "@/db";
import { guests, events, rsvps } from "@/db/schema";
import { eq, and } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const { id, status } = await req.json();
  const gid = Number(id);
  if (!gid || !["pending", "confirmed", "declined"].includes(status)) {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
  const attending = status === "confirmed";
  await db
    .update(guests)
    .set({ rsvpStatus: status, attending, respondedAt: status !== "pending" ? new Date() : null })
    .where(eq(guests.id, gid));

  // mirror onto rsvp-required events
  const requiredEvents = (await db.select().from(events).where(eq(events.rsvpRequired, true))).map((e) => e.id);
  for (const eventId of requiredEvents) {
    const existing = await db.select().from(rsvps).where(and(eq(rsvps.guestId, gid), eq(rsvps.eventId, eventId))).limit(1);
    if (existing.length) {
      await db.update(rsvps).set({ attending }).where(eq(rsvps.id, existing[0].id));
    } else {
      await db.insert(rsvps).values({ guestId: gid, eventId, attending, eventType: "main" });
    }
  }

  return Response.json({ ok: true });
}
