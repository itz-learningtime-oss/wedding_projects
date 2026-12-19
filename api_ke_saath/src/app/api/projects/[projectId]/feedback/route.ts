import { eq } from "drizzle-orm";
import { db } from "@/db";
import { experiences } from "@/db/schema";
import { guard, ok, fail } from "@/lib/api";
import { listFeedback, updateFeedbackStatus } from "@/services/feedback";
import type { ExperienceDocument } from "@/lib/schemas";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ projectId: string }> };

export async function GET(_request: Request, { params }: Ctx) {
  return guard(async () => {
    const { projectId } = await params;
    const [rows, experience] = await Promise.all([
      listFeedback(projectId),
      db.select().from(experiences).where(eq(experiences.projectId, projectId)).limit(1),
    ]);
    return ok({ rows, scenes: ((experience[0]?.document as unknown as ExperienceDocument | undefined)?.scenes ?? []).map((s) => ({ id: s.id, title: s.title || s.chapterTitle || s.templateId })) });
  });
}

export async function PATCH(request: Request) {
  return guard(async () => {
    const body = (await request.json().catch(() => ({}))) as { id?: string; status?: "OPEN" | "RESOLVED" | "DISMISSED" };
    if (!body.id || !body.status) return fail("id and status are required");
    const row = await updateFeedbackStatus(body.id, body.status);
    return ok(row);
  });
}
