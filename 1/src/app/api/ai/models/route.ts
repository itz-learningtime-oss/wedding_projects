import { fail, guard, ok } from "@/lib/api";
import { getProviderDef, listRemoteModels } from "@/services/ai/manager";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

/** GET /api/ai/models?provider=openrouter|pollinations|gemini → remote catalogue (best-effort). */
export async function GET(request: Request) {
  return guard(async () => {
    const provider = new URL(request.url).searchParams.get("provider") ?? "";
    const def = getProviderDef(provider);
    if (!def) return fail("Unknown provider", 404);
    try {
      const models = await listRemoteModels(def.id);
      return ok({ provider: def.id, models, source: "remote" });
    } catch {
      return ok({ provider: def.id, models: def.suggestedModels, source: "suggested" });
    }
  });
}
