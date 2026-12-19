import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { experiences } from "@/db/schema";
import { fail, guard, ok } from "@/lib/api";
import { buildExperience, generateScenes } from "@/services/experience/build";
import { runQA } from "@/services/qa";
import { advanceStatus, recordApproval } from "@/services/projects/service";
import type { ExperienceDocument } from "@/lib/schemas";

export const dynamic = "force-dynamic";
export const maxDuration = 300;

type Ctx = { params: Promise<{ projectId: string }> };

export async function POST(request: Request, { params }: Ctx) {
  return guard(async () => {
    const { projectId } = await params;
    const body = (await request.json().catch(() => ({}))) as {
      action?: "scenes" | "build" | "approve" | "qa";
      label?: string;
      notes?: string;
    };

    switch (body.action) {
      case "scenes": {
        const count = await generateScenes(projectId);
        return ok({ scenes: count });
      }
      case "approve": {
        const [experience] = await db
          .select()
          .from(experiences)
          .where(eq(experiences.projectId, projectId))
          .orderBy(desc(experiences.version))
          .limit(1);
        if (!experience) return fail("Build the experience first", 400);
        await db.update(experiences).set({ approved: true, status: "APPROVED" }).where(eq(experiences.id, experience.id));
        await recordApproval(projectId, "GATE_PREVIEW", body.notes);
        await advanceStatus(projectId, "QA");
        return ok({ approved: true });
      }
      case "qa": {
        const [experience] = await db
          .select()
          .from(experiences)
          .where(eq(experiences.projectId, projectId))
          .orderBy(desc(experiences.version))
          .limit(1);
        if (!experience) return fail("Build the experience first", 400);
        const result = await runQA(projectId, experience.document as unknown as ExperienceDocument, experience.id);
        return ok(result.report);
      }
      case "build":
      default: {
        await advanceStatus(projectId, "EXPERIENCE_GENERATING");
        const built = await buildExperience(projectId, body.label ?? "Version A");
        return ok({ id: built.id, scenes: built.document.scenes.length });
      }
    }
  });
}
