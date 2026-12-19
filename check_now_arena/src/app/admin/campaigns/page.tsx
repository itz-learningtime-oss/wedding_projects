import { db } from "@/db";
import { campaigns } from "@/db/schema";
import { desc } from "drizzle-orm";
import { resolveAudienceCount } from "@/lib/notify";
import PageHeader from "@/components/admin/PageHeader";
import CampaignsClient from "@/components/admin/CampaignsClient";

export const dynamic = "force-dynamic";

export default async function CampaignsPage() {
  const rows = await db.select().from(campaigns).orderBy(desc(campaigns.createdAt));
  const keys = ["all", "pending", "confirmed", "declined", "no-email", "with-phone"] as const;
  const counts: Record<string, number> = {};
  await Promise.all(keys.map(async (k) => { counts[k] = await resolveAudienceCount(k); }));

  return (
    <div className="p-6 sm:p-8">
      <PageHeader
        eyebrow="Reach your guests"
        title="Campaigns"
        desc="Draft and dispatch targeted invitations, reminders and thank-you notes across email and SMS. Every delivery is recorded in the notification log."
      />
      <CampaignsClient
        seed={rows.map((c) => ({
          id: c.id,
          name: c.name,
          templateType: c.templateType,
          audience: c.audience,
          channel: c.channel,
          subject: c.subject ?? "",
          body: c.body ?? "",
          status: c.status,
          sentCount: c.sentCount ?? 0,
          createdAt: (c.createdAt ?? new Date()).toISOString(),
        }))}
        counts={counts}
      />
    </div>
  );
}
