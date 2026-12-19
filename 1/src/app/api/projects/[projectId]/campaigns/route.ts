import { guard, ok, fail } from "@/lib/api";
import { listCampaignRuns, listCampaignTemplates, sendProjectCampaign } from "@/services/notifications";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ projectId: string }> };

export async function GET(_request: Request, { params }: Ctx) {
  return guard(async () => {
    const { projectId } = await params;
    const [templates, runs] = await Promise.all([listCampaignTemplates(projectId), listCampaignRuns(projectId)]);
    return ok({ templates, runs });
  });
}

export async function POST(request: Request, { params }: Ctx) {
  return guard(async () => {
    const { projectId } = await params;
    const body = (await request.json().catch(() => ({}))) as { key?: string };
    if (!body.key) return fail("Campaign key is required");
    const result = await sendProjectCampaign({ projectId, key: body.key });
    return ok(result);
  });
}
