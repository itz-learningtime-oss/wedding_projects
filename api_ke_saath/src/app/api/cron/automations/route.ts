import { and, eq, isNull, lte } from "drizzle-orm";
import { db } from "@/db";
import { automationSchedules } from "@/db/schema";
import { ok, fail, guard } from "@/lib/api";
import { sendProjectCampaign } from "@/services/notifications";

export const dynamic = "force-dynamic";

/**
 * Production-ready hook for external schedulers / platform cron.
 * Works only when CRON_SECRET is supplied.
 */
export async function GET(request: Request) {
  return guard(async () => {
    const secret = process.env.CRON_SECRET;
    if (!secret) return fail("CRON_SECRET not configured", 501);
    if (request.headers.get("authorization") !== `Bearer ${secret}`) return fail("Unauthorized", 401);

    const now = new Date();
    const due = await db
      .select()
      .from(automationSchedules)
      .where(and(eq(automationSchedules.enabled, true), lte(automationSchedules.triggerAt, now)));

    let triggered = 0;
    for (const row of due) {
      const key = String((row.config as Record<string, unknown>)?.campaignKey ?? "");
      if (key) {
        await sendProjectCampaign({ projectId: row.projectId, key }).catch(() => undefined);
        triggered++;
      }
      await db.update(automationSchedules).set({ lastRunAt: now, enabled: false }).where(eq(automationSchedules.id, row.id));
    }
    return ok({ triggered });
  });
}
