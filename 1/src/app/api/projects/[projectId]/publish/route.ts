import { fail, guard, ok, parseBody } from "@/lib/api";
import { PublishInputSchema } from "@/lib/schemas";
import { checkPublishReadiness, listBuilds, publishProject, unpublishProject } from "@/services/publishing";

export const dynamic = "force-dynamic";
export const maxDuration = 300;

type Ctx = { params: Promise<{ projectId: string }> };

export async function GET(_request: Request, { params }: Ctx) {
  return guard(async () => {
    const { projectId } = await params;
    const [readiness, builds] = await Promise.all([checkPublishReadiness(projectId), listBuilds(projectId)]);
    return ok({ readiness, builds });
  });
}

export async function POST(request: Request, { params }: Ctx) {
  return guard(async () => {
    const { projectId } = await params;
    const { data, response } = await parseBody(request, PublishInputSchema);
    if (response || !data) return response ?? fail("Invalid payload");
    if (data.visibility === "PASSWORD_PROTECTED" && !data.password) {
      return fail("A password is required for password-protected sharing", 422);
    }
    const result = await publishProject({
      projectId,
      visibility: data.visibility,
      password: data.password,
      target: data.target,
    });
    return ok(result);
  });
}

export async function DELETE(_request: Request, { params }: Ctx) {
  return guard(async () => {
    const { projectId } = await params;
    await unpublishProject(projectId);
    return ok({ unpublished: true });
  });
}
