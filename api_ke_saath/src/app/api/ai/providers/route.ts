import { fail, guard, ok, parseBody } from "@/lib/api";
import { AIProviderPatchSchema } from "@/lib/schemas";
import { getAIStatus, saveProviderConfig } from "@/services/ai/manager";

export const dynamic = "force-dynamic";

/**
 * AI provider endpoints (server-side only — keys are never returned).
 * GET   /api/ai/providers → active provider + masked config for gemini/openrouter/pollinations
 * PATCH /api/ai/providers → save key / model / base URL / enabled flag
 */
export async function GET() {
  return guard(async () => ok(await getAIStatus()));
}

export async function PATCH(request: Request) {
  return guard(async () => {
    const { data, response } = await parseBody(request, AIProviderPatchSchema);
    if (response || !data) return response ?? fail("Invalid payload");
    const view = await saveProviderConfig(data);
    return ok(view);
  });
}
