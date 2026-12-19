import { fail, guard, ok, parseBody } from "@/lib/api";
import { AIActiveProviderSchema } from "@/lib/schemas";
import { getAIStatus, setDefaultProvider } from "@/services/ai/manager";

export const dynamic = "force-dynamic";

/** POST /api/ai/active { providerId } → set the default AI provider for analysis + story. */
export async function POST(request: Request) {
  return guard(async () => {
    const { data, response } = await parseBody(request, AIActiveProviderSchema);
    if (response || !data) return response ?? fail("Invalid payload");
    await setDefaultProvider(data.providerId);
    return ok(await getAIStatus());
  });
}
