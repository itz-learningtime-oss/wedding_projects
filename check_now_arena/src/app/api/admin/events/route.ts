import { NextRequest } from "next/server";
import { db } from "@/db";
import { events } from "@/db/schema";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const b = await req.json();
  const title = String(b.title ?? "").trim();
  if (!title || !b.date || !b.location) return Response.json({ error: "Title, date and location required." }, { status: 400 });
  const [e] = await db
    .insert(events)
    .values({
      title,
      kind: b.kind || "other",
      date: new Date(b.date),
      location: String(b.location),
      description: b.description || "",
      dressCode: b.dressCode || "",
      rsvpRequired: b.rsvpRequired !== false,
    })
    .returning();
  return Response.json({ ok: true, event: e });
}

export async function DELETE(req: NextRequest) {
  const id = Number(req.nextUrl.searchParams.get("id"));
  if (!id) return Response.json({ error: "Missing id." }, { status: 400 });
  await db.delete(events).where(eq(events.id, id));
  return Response.json({ ok: true });
}

export async function PATCH(req: NextRequest) {
  const { id, rsvpRequired } = await req.json();
  await db.update(events).set({ rsvpRequired }).where(eq(events.id, Number(id)));
  return Response.json({ ok: true });
}
