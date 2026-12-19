import { fail, guard, ok, parseBody } from "@/lib/api";
import { AITestSchema } from "@/lib/schemas";
import { testProvider } from "@/services/ai/manager";

export const dynamic = "force-dynamic";
export const maxDuration = 180;

/** POST /api/ai/test { providerId } → live structured round-trip check. */
export async function POST(request: Request) {
  return guard(async () => {
    const { data, response } = await parseBody(request, AITestSchema);
    if (response || !data) return response ?? fail("Invalid payload");
    return ok(await testProvider(data.providerId));
  });
}
