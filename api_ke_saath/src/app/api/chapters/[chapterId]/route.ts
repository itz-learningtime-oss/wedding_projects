import { and, eq, gt, lt, desc, asc } from "drizzle-orm";
import { db } from "@/db";
import { chapters } from "@/db/schema";
import { fail, guard, ok, parseBody } from "@/lib/api";
import { ChapterPatchSchema } from "@/lib/schemas";
import { regenerateChapter } from "@/services/story/service";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ chapterId: string }> };

export async function PATCH(request: Request, { params }: Ctx) {
  return guard(async () => {
    const { chapterId } = await params;
    const { data, response } = await parseBody(request, ChapterPatchSchema);
    if (response || !data) return response ?? fail("Invalid payload");
    const [updated] = await db
      .update(chapters)
      .set({ ...data })
      .where(eq(chapters.id, chapterId))
      .returning();
    if (!updated) return fail("Chapter not found", 404);
    return ok(updated);
  });
}

export async function POST(request: Request, { params }: Ctx) {
  return guard(async () => {
    const { chapterId } = await params;
    const body = (await request.json().catch(() => ({}))) as { action?: "regenerate" | "move"; direction?: "up" | "down" };

    if (body.action === "move") {
      const [current] = await db.select().from(chapters).where(eq(chapters.id, chapterId)).limit(1);
      if (!current) return fail("Chapter not found", 404);
      const [neighbour] = await db
        .select()
        .from(chapters)
        .where(
          and(
            eq(chapters.storyId, current.storyId),
            body.direction === "up" ? lt(chapters.order, current.order) : gt(chapters.order, current.order),
          ),
        )
        .orderBy(body.direction === "up" ? desc(chapters.order) : asc(chapters.order))
        .limit(1);
      if (!neighbour) return ok({ moved: false });
      await db.update(chapters).set({ order: neighbour.order }).where(eq(chapters.id, current.id));
      await db.update(chapters).set({ order: current.order }).where(eq(chapters.id, neighbour.id));
      return ok({ moved: true });
    }

    await regenerateChapter(chapterId);
    return ok({ regenerated: true });
  });
}

export async function DELETE(_request: Request, { params }: Ctx) {
  return guard(async () => {
    const { chapterId } = await params;
    await db.delete(chapters).where(eq(chapters.id, chapterId));
    return ok({ id: chapterId });
  });
}
