import { eq } from "drizzle-orm";
import { db } from "@/db";
import { mediaAssets, mediaVariants, personAppearances, persons } from "@/db/schema";
import { fail, guard, ok, parseBody } from "@/lib/api";
import { MediaPatchSchema } from "@/lib/schemas";
import { getStorage } from "@/services/storage";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ assetId: string }> };

export async function PATCH(request: Request, { params }: Ctx) {
  return guard(async () => {
    const { assetId } = await params;
    const { data, response } = await parseBody(request, MediaPatchSchema);
    if (response || !data) return response ?? fail("Invalid payload");

    const patch: Record<string, unknown> = { updatedAt: new Date() };
    if (data.grade !== undefined) {
      patch.grade = data.grade;
      patch.gradeLockedByHuman = true;
    }
    if (data.selected !== undefined) patch.selected = data.selected;
    if (data.tags !== undefined) patch.tags = data.tags;
    if (data.captureDate !== undefined) {
      const d = data.captureDate ? new Date(data.captureDate) : null;
      patch.captureDate = d && !Number.isNaN(d.getTime()) ? d : null;
    }
    if (data.moderationStatus !== undefined) patch.moderationStatus = data.moderationStatus;

    const [updated] = await db.update(mediaAssets).set(patch).where(eq(mediaAssets.id, assetId)).returning();
    if (!updated) return fail("Asset not found", 404);

    if (data.personIds) {
      await db.delete(personAppearances).where(eq(personAppearances.assetId, assetId));
      if (data.personIds.length) {
        await db
          .insert(personAppearances)
          .values(data.personIds.map((personId) => ({ personId, assetId, confidence: 1 })))
          .onConflictDoNothing();
      }
      const all = await db.select().from(persons).where(eq(persons.projectId, updated.projectId));
      for (const person of all) {
        const rows = await db.select().from(personAppearances).where(eq(personAppearances.personId, person.id));
        await db.update(persons).set({ appearances: rows.length }).where(eq(persons.id, person.id));
      }
    }
    return ok(updated);
  });
}

export async function DELETE(_request: Request, { params }: Ctx) {
  return guard(async () => {
    const { assetId } = await params;
    const [asset] = await db.select().from(mediaAssets).where(eq(mediaAssets.id, assetId)).limit(1);
    if (!asset) return fail("Asset not found", 404);
    const storage = getStorage();
    const variants = await db.select().from(mediaVariants).where(eq(mediaVariants.assetId, assetId));
    await Promise.all([asset.storageKey, ...variants.map((v) => v.storageKey)].map((k) => storage.delete(k)));
    await db.delete(mediaAssets).where(eq(mediaAssets.id, assetId));
    return ok({ id: assetId });
  });
}
