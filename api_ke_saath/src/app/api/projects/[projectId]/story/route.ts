import { guard, fail, ok } from "@/lib/api";
import {
  approveStory,
  duplicateStoryVersion,
  generateStoryVersion,
  listStoryVersions,
} from "@/services/story/service";

export const dynamic = "force-dynamic";
export const maxDuration = 300;

type Ctx = { params: Promise<{ projectId: string }> };

export async function GET(_request: Request, { params }: Ctx) {
  return guard(async () => {
    const { projectId } = await params;
    return ok(await listStoryVersions(projectId));
  });
}

export async function POST(request: Request, { params }: Ctx) {
  return guard(async () => {
    const { projectId } = await params;
    const body = (await request.json().catch(() => ({}))) as {
      action?: "generate" | "approve" | "duplicate";
      storyId?: string;
      notes?: string;
      providerId?: string | null;
    };

    switch (body.action) {
      case "approve": {
        if (!body.storyId) return fail("storyId is required");
        await approveStory(projectId, body.storyId, body.notes);
        return ok({ approved: true });
      }
      case "duplicate": {
        if (!body.storyId) return fail("storyId is required");
        const id = await duplicateStoryVersion(projectId, body.storyId);
        return ok({ storyId: id });
      }
      case "generate":
      default: {
        const result = await generateStoryVersion(projectId, body.providerId ?? null);
        return ok(result);
      }
    }
  });
}
