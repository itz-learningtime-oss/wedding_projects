import { fail, guard, ok } from "@/lib/api";
import { createFeedback, resolveClientToken } from "@/services/feedback";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ token: string }> };

export async function GET(_request: Request, { params }: Ctx) {
  return guard(async () => {
    const { token } = await params;
    const resolved = await resolveClientToken(token);
    if (!resolved) return fail("Preview not found", 404);
    return ok({
      project: {
        id: resolved.project.id,
        name: resolved.project.name,
        publicNotes: resolved.project.publicNotes,
        previewPasswordEnabled: Boolean(resolved.project.previewPassword),
      },
      scenes: resolved.scenes,
      experience: resolved.experience,
    });
  });
}

export async function POST(request: Request, { params }: Ctx) {
  return guard(async () => {
    const { token } = await params;
    const resolved = await resolveClientToken(token);
    if (!resolved) return fail("Preview not found", 404);
    const body = (await request.json().catch(() => ({}))) as {
      authorName?: string;
      authorEmail?: string;
      sceneId?: string | null;
      rating?: number | null;
      message?: string;
      password?: string;
    };
    if (resolved.project.previewPassword && body.password !== resolved.project.previewPassword) {
      return fail("Invalid preview password", 403);
    }
    if (!body.message?.trim()) return fail("Message is required");
    const row = await createFeedback({
      projectId: resolved.project.id,
      experienceId: resolved.experience?.id ?? null,
      sceneId: body.sceneId ?? null,
      authorName: body.authorName ?? null,
      authorEmail: body.authorEmail ?? null,
      rating: body.rating ?? null,
      type: body.sceneId ? "SCENE" : "GENERAL",
      message: body.message.trim(),
    });
    return ok(row, 201);
  });
}
