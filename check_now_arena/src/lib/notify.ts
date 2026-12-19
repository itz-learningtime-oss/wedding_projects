import { db } from "@/db";
import { campaigns, guests, rsvps, couple, messages } from "@/db/schema";
import { eq } from "drizzle-orm";

export type Channel = "email" | "sms";

interface Render {
  channel: Channel;
  to: string;
  subject: string;
  body: string;
  provider: string;
}

// ---------------------------------------------------------------------------
// Template helpers
// ---------------------------------------------------------------------------
function firstName(full: string): string {
  return full.split(" ")[0] || full;
}

function renderBody(template: string, vars: Record<string, string>): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_, k) => vars[k] ?? "");
}

export type GuestRow = typeof guests.$inferSelect;
export type CoupleRow = typeof couple.$inferSelect;

export async function getCouple(): Promise<CoupleRow | null> {
  const rows = await db.select().from(couple).limit(1);
  return rows[0] ?? null;
}

export function buildMessage(
  templateType: string,
  subjectTemplate: string,
  bodyTemplate: string,
  guest: GuestRow,
  coupleNames: { a: string; b: string },
  eventLabel?: string,
): { email?: Render; sms?: Render } {
  const fn = firstName(guest.name);
  const vars: Record<string, string> = {
    first_name: fn,
    name: guest.name,
    partner_a: coupleNames.a,
    partner_b: coupleNames.b,
    event: eventLabel ?? "",
    hashtag: "#" + coupleNames.a + "And" + coupleNames.b,
  };

  const out: { email?: Render; sms?: Render } = {};

  const subject = renderBody(subjectTemplate, vars);
  const emailBody = renderBody(bodyTemplate, vars);
  const smsBody = renderBody(
    bodyTemplate.replace(/Dear\s+\{\{first_name\}\},?\s*/g, "").replace(/\s+/g, " ").trim(),
    vars,
  );

  if (guest.email) {
    out.email = {
      channel: "email",
      to: guest.email,
      subject,
      body: emailBody,
      provider: templateType === "rsvp" ? "postmark" : templateType === "thankyou" ? "resend" : "resend",
    };
  }
  if (guest.phone) {
    out.sms = {
      channel: "sms",
      to: guest.phone,
      subject: "",
      body: smsBody.slice(0, 160),
      provider: "twilio",
    };
  }
  return out;
}

// ---------------------------------------------------------------------------
// Audience resolution
// ---------------------------------------------------------------------------
export async function resolveAudience(campaign: typeof campaigns.$inferSelect): Promise<GuestRow[]> {
  const all = await db.select().from(guests);
  const status = campaign.audience;
  if (status === "all") return all;
  if (status === "pending" || status === "confirmed" || status === "declined") {
    return all.filter((g) => g.rsvpStatus === status);
  }
  if (status === "no-email") return all.filter((g) => !g.email);
  if (status === "with-phone") return all.filter((g) => g.phone);
  if (status.startsWith("event:")) {
    const eventId = Number(status.split(":")[1]);
    const attending = await db.select({ guestId: rsvps.guestId }).from(rsvps).where(eq(rsvps.eventId, eventId));
    const ids = new Set(attending.map((r) => r.guestId));
    return all.filter((g) => ids.has(g.id));
  }
  return all;
}

export async function resolveAudienceCount(audience: string): Promise<number> {
  // cheap count reusing resolver through a fake campaign row
  const fake = { audience } as typeof campaigns.$inferSelect;
  return (await resolveAudience(fake)).length;
}

// ---------------------------------------------------------------------------
// Dispatch: persists message rows and marks the campaign sent.
// ---------------------------------------------------------------------------
export async function dispatchCampaign(campaign: typeof campaigns.$inferSelect): Promise<number> {
  const audience = await resolveAudience(campaign);
  const coupleRow = await getCouple();
  const names = { a: coupleRow?.partnerA ?? "Ava", b: coupleRow?.partnerB ?? "Liam" };

  const channel = campaign.channel; // 'email' | 'sms' | 'all'
  const wantEmail = channel === "email" || channel === "all";
  const wantSms = channel === "sms" || channel === "all";

  const rows: any[] = [];
  let count = 0;

  for (const g of audience) {
    const built = buildMessage(campaign.templateType, campaign.subject ?? "", campaign.body ?? "", g, names);
    if (!built.email && !built.sms) continue;
    if (wantEmail && built.email) {
      rows.push({ guestId: g.id, campaignId: campaign.id, ...built.email });
      count++;
    }
    if (wantSms && built.sms) {
      rows.push({ guestId: g.id, campaignId: campaign.id, ...built.sms });
      count++;
    }
  }

  if (rows.length) {
    await db.insert(messages).values(rows);
  }

  await db
    .update(campaigns)
    .set({ status: "sent", sentCount: count, sendAt: new Date() })
    .where(eq(campaigns.id, campaign.id));

  return count;
}

export const CHANNEL_LABEL: Record<Channel, string> = { email: "Email", sms: "SMS" };
