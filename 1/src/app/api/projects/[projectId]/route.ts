import { eq } from "drizzle-orm";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { fail, guard, ok, parseBody } from "@/lib/api";
import { ProjectPatchSchema } from "@/lib/schemas";
import { creativeDirectionOf, getProjectDetail } from "@/services/projects/service";
import { getStorage, storageKeys } from "@/services/storage";
import { logActivity } from "@/services/jobs";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ projectId: string }> };

export async function GET(_request: Request, { params }: Ctx) {
  return guard(async () => {
    const { projectId } = await params;
    const detail = await getProjectDetail(projectId);
    if (!detail) return fail("Project not found", 404);
    return ok(detail);
  });
}

export async function PATCH(request: Request, { params }: Ctx) {
  return guard(async () => {
    const { projectId } = await params;
    const { data, response } = await parseBody(request, ProjectPatchSchema);
    if (response || !data) return response ?? fail("Invalid payload");

    const [current] = await db.select().from(projects).where(eq(projects.id, projectId)).limit(1);
    if (!current) return fail("Project not found", 404);

    const patch: Record<string, unknown> = { updatedAt: new Date() };
    if (data.name !== undefined) patch.name = data.name;
    if (data.status !== undefined) patch.status = data.status;
    if (data.themeId !== undefined) patch.themeId = data.themeId;
    if (data.location !== undefined) patch.location = data.location;
    if (data.briefing !== undefined) patch.briefing = data.briefing;
    if (data.subjectNames !== undefined) patch.subjectNames = data.subjectNames;
    if (data.publishStatus !== undefined) patch.publishStatus = data.publishStatus;
    if (data.accessPassword !== undefined) patch.accessPassword = data.accessPassword;
    if (data.previewPassword !== undefined) patch.previewPassword = data.previewPassword;
    if (data.guestUploadEnabled !== undefined) patch.guestUploadEnabled = data.guestUploadEnabled;
    if (data.publicNotes !== undefined) patch.publicNotes = data.publicNotes;
    if (data.eventDate !== undefined) {
      const d = data.eventDate ? new Date(data.eventDate) : null;
      patch.eventDate = d && !Number.isNaN(d.getTime()) ? d : null;
    }
    if (data.creativeDirection) {
      const merged = { ...creativeDirectionOf(current.settings), ...data.creativeDirection };
      patch.settings = { ...(current.settings ?? {}), creativeDirection: merged };
    }

    const [updated] = await db.update(projects).set(patch).where(eq(projects.id, projectId)).returning();
    return ok(updated);
  });
}

export async function DELETE(_request: Request, { params }: Ctx) {
  return guard(async () => {
    const { projectId } = await params;
    const [row] = await db.select().from(projects).where(eq(projects.id, projectId)).limit(1);
    if (!row) return fail("Project not found", 404);
    await getStorage().deletePrefix(storageKeys.projectPrefix(projectId));
    await db.delete(projects).where(eq(projects.id, projectId));
    await logActivity({ projectId: null, area: "project", message: `Project "${row.name}" and all of its media were deleted.` });
    return ok({ id: projectId });
  });
}
