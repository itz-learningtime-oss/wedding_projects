import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { activityLog } from "@/db/schema";
import { guard, ok } from "@/lib/api";
import { listJobs } from "@/services/jobs";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ projectId: string }> };

export async function GET(_request: Request, { params }: Ctx) {
  return guard(async () => {
    const { projectId } = await params;
    const [jobs, logs] = await Promise.all([
      listJobs(projectId, 10),
      db.select().from(activityLog).where(eq(activityLog.projectId, projectId)).orderBy(desc(activityLog.createdAt)).limit(20),
    ]);
    return ok({ jobs, logs });
  });
}
