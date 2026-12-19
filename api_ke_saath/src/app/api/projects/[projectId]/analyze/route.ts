import { eq } from "drizzle-orm";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { fail, guard, ok } from "@/lib/api";
import { runAnalysis } from "@/services/analysis/orchestrator";
import { findSimilarSets } from "@/services/media/pipeline";
import { advanceStatus, recordApproval } from "@/services/projects/service";
import { activeJobs, listJobs } from "@/services/jobs";

export const dynamic = "force-dynamic";
export const maxDuration = 300;

type Ctx = { params: Promise<{ projectId: string }> };

export async function GET(_request: Request, { params }: Ctx) {
  return guard(async () => {
    const { projectId } = await params;
    const [similar, jobs, running] = await Promise.all([
      findSimilarSets(projectId),
      listJobs(projectId, 8),
      activeJobs(projectId),
    ]);
    return ok({ similar, jobs, running });
  });
}

export async function POST(request: Request, { params }: Ctx) {
  return guard(async () => {
    const { projectId } = await params;
    const [project] = await db.select().from(projects).where(eq(projects.id, projectId)).limit(1);
    if (!project) return fail("Project not found", 404);

    const body = (await request.json().catch(() => ({}))) as {
      mode?: "new" | "all" | "selected";
      assetIds?: string[];
      approveGate?: boolean;
      providerId?: string | null;
    };

    if (body.approveGate) {
      await recordApproval(projectId, "GATE_MEDIA", "Media analysis reviewed");
      await advanceStatus(projectId, "MEDIA_READY");
      return ok({ approved: true });
    }

    await advanceStatus(projectId, "ANALYZING");
    const { jobId } = await runAnalysis({
      projectId,
      projectType: project.type,
      onlyNew: body.mode !== "all",
      assetIds: body.mode === "selected" ? body.assetIds : undefined,
      providerId: body.providerId ?? null,
    });
    return ok({ jobId });
  });
}
