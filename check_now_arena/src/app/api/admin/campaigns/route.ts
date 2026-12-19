import { NextRequest } from "next/server";
import { db } from "@/db";
import { campaigns } from "@/db/schema";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const b = await req.json();
  const name = String(b.name ?? "").trim();
  if (!name) return Response.json({ error: "Campaign name required." }, { status: 400 });
  const [row] = await db
    .insert(campaigns)
    .values({
      name,
      templateType: b.templateType || "custom",
      audience: b.audience || "all",
      channel: b.channel || "all",
      subject: b.subject || "",
      body: b.body || "",
      status: "draft",
    })
    .returning();
  return Response.json({ ok: true, campaign: row });
}

export async function DELETE(req: NextRequest) {
  const id = Number(req.nextUrl.searchParams.get("id"));
  if (!id) return Response.json({ error: "Missing id." }, { status: 400 });
  await db.delete(campaigns).where(eq(campaigns.id, id));
  return Response.json({ ok: true });
}
