import { NextRequest } from "next/server";
import { db } from "@/db";
import { campaigns } from "@/db/schema";
import { eq } from "drizzle-orm";
import { dispatchCampaign } from "@/lib/notify";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const { id } = await req.json();
  const rows = await db.select().from(campaigns).where(eq(campaigns.id, Number(id))).limit(1);
  const campaign = rows[0];
  if (!campaign) return Response.json({ error: "Campaign not found." }, { status: 404 });
  if (campaign.status === "sent") return Response.json({ error: "Campaign already sent." }, { status: 400 });

  const sent = await dispatchCampaign(campaign);
  return Response.json({ ok: true, sent });
}
