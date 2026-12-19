import { eq } from "drizzle-orm";
import { db } from "@/db";
import { clients, projects } from "@/db/schema";
import { fail, guard, ok, parseBody } from "@/lib/api";
import { DEFAULT_CREATIVE_DIRECTION, ProjectInputSchema } from "@/lib/schemas";
import { ensureStudio, listProjectSummaries, uniqueSlug } from "@/services/projects/service";
import { logActivity } from "@/services/jobs";

export const dynamic = "force-dynamic";

export async function GET() {
  return guard(async () => ok(await listProjectSummaries()));
}

export async function POST(request: Request) {
  return guard(async () => {
    const { data, response } = await parseBody(request, ProjectInputSchema);
    if (response || !data) return response ?? fail("Invalid payload");

    const [client] = await db.select().from(clients).where(eq(clients.id, data.clientId)).limit(1);
    if (!client) return fail("Client not found", 404);

    const studioId = await ensureStudio();
    const slug = await uniqueSlug(data.name);
    const eventDate = data.eventDate ? new Date(data.eventDate) : null;

    const [project] = await db
      .insert(projects)
      .values({
        studioId,
        clientId: data.clientId,
        name: data.name,
        slug,
        type: data.type,
        experiencePreset: data.experiencePreset,
        themeId: data.themeId,
        eventDate: eventDate && !Number.isNaN(eventDate.getTime()) ? eventDate : null,
        location: data.location || null,
        subjectNames: data.subjectNames.filter(Boolean),
        briefing: data.briefing || null,
        status: "NEW",
        guestUploadToken: slug,
        clientPortalToken: slug,
        settings: { creativeDirection: DEFAULT_CREATIVE_DIRECTION },
      })
      .returning();

    await logActivity({ projectId: project.id, area: "project", message: `Project "${project.name}" created for ${client.name}.` });
    return ok(project, 201);
  });
}
