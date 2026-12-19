import { NextRequest } from "next/server";
import { db } from "@/db";
import { guests, parties, events } from "@/db/schema";
import { asc, or, ilike, inArray } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const q = (req.nextUrl.searchParams.get("q") ?? "").trim().toLowerCase();
  if (!q) return Response.json({ parties: [] });

  const partyMatches = await db.select().from(parties).where(ilike(parties.name, `%${q}%`));
  const guestMatches = await db
    .select()
    .from(guests)
    .where(or(ilike(guests.name, `%${q}%`), ilike(guests.email, `%${q}%`)));

  const partyIds = new Set<number>();
  partyMatches.forEach((p) => partyIds.add(p.id));
  guestMatches.forEach((g) => {
    if (g.partyId) partyIds.add(g.partyId);
  });

  const ids = Array.from(partyIds);
  let guestRows = guestMatches;
  if (ids.length) {
    const inParty = await db.select().from(guests).where(inArray(guests.partyId, ids));
    const map = new Map<number, any>();
    guestRows.concat(inParty).forEach((g) => map.set(g.id, g));
    guestRows = Array.from(map.values());
  }
  if (guestRows.length === 0) return Response.json({ parties: [] });

  const allEvents = await db.select().from(events).orderBy(asc(events.date));

  const partyMap = new Map<string, { id: number | null; name: string; guests: any[] }>();
  for (const g of guestRows) {
    const key = g.partyId ? `p-${g.partyId}` : `solo-${g.id}`;
    if (!partyMap.has(key)) {
      const pname = partyMatches.find((p) => p.id === g.partyId)?.name ?? `${g.name.split(" ")[0]}'s invitation`;
      partyMap.set(key, { id: g.partyId, name: pname, guests: [] });
    }
    partyMap.get(key)!.guests.push({
      id: g.id,
      name: g.name,
      email: g.email,
      phone: g.phone,
      dietary: g.dietary ?? "",
      child: g.isChild,
      rsvpStatus: g.rsvpStatus,
    });
  }

  return Response.json({
    parties: Array.from(partyMap.values()),
    events: allEvents.map((e) => ({ id: e.id, title: e.title, kind: e.kind, date: e.date.toISOString(), rsvpRequired: e.rsvpRequired })),
  });
}
