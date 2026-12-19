import { NextRequest } from "next/server";
import { db } from "@/db";
import { guests, events, rsvps } from "@/db/schema";
import { eq, and } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const { responses } = (await req.json()) as { responses: { id: number; attending: boolean; dietary?: string }[] };
    if (!responses?.length) return Response.json({ error: "No responses provided." }, { status: 400 });

    const requiredEvents = (await db.select().from(events).where(eq(events.rsvpRequired, true))).map((e) => e.id);

    for (const r of responses) {
      const status = r.attending ? "confirmed" : "declined";
      await db
        .update(guests)
        .set({
          rsvpStatus: status,
          attending: r.attending,
          dietary: r.dietary ?? "",
          respondedAt: new Date(),
        })
        .where(eq(guests.id, r.id));

      for (const eventId of requiredEvents) {
        const existing = await db
          .select()
          .from(rsvps)
          .where(and(eq(rsvps.guestId, r.id), eq(rsvps.eventId, eventId)))
          .limit(1);
        if (existing.length) {
          await db.update(rsvps).set({ attending: r.attending }).where(eq(rsvps.id, existing[0].id));
        } else {
          await db.insert(rsvps).values({ guestId: r.id, eventId, attending: r.attending, eventType: "main" });
        }
      }
    }

    return Response.json({ ok: true, updated: responses.length });
  } catch (e) {
    return Response.json({ error: String(e) }, { status: 500 });
  }
}
