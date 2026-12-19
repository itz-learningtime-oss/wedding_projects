import { eq } from "drizzle-orm";
import { db } from "@/db";
import { scenes } from "@/db/schema";
import { fail, guard, ok, parseBody } from "@/lib/api";
import { ScenePatchSchema } from "@/lib/schemas";
import { getSceneTemplate } from "@/rendering/scenes/registry";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ sceneId: string }> };

export async function PATCH(request: Request, { params }: Ctx) {
  return guard(async () => {
    const { sceneId } = await params;
    const { data, response } = await parseBody(request, ScenePatchSchema);
    if (response || !data) return response ?? fail("Invalid payload");
    if (data.templateId && !getSceneTemplate(data.templateId)) return fail("Unknown scene template", 422);
    const [updated] = await db
      .update(scenes)
      .set({ ...data })
      .where(eq(scenes.id, sceneId))
      .returning();
    if (!updated) return fail("Scene not found", 404);
    return ok(updated);
  });
}

export async function DELETE(_request: Request, { params }: Ctx) {
  return guard(async () => {
    const { sceneId } = await params;
    await db.delete(scenes).where(eq(scenes.id, sceneId));
    return ok({ id: sceneId });
  });
}
