import { desc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { clients, projects } from "@/db/schema";
import { fail, guard, ok, parseBody } from "@/lib/api";
import { ClientInputSchema } from "@/lib/schemas";
import { ensureStudio } from "@/services/projects/service";

export const dynamic = "force-dynamic";

export async function GET() {
  return guard(async () => {
    const rows = await db
      .select({
        id: clients.id,
        name: clients.name,
        email: clients.email,
        phone: clients.phone,
        notes: clients.notes,
        createdAt: clients.createdAt,
        projectCount: sql<number>`(select count(*) from ${projects} where ${projects.clientId} = ${clients.id})`,
      })
      .from(clients)
      .orderBy(desc(clients.createdAt));
    return ok(rows);
  });
}

export async function POST(request: Request) {
  return guard(async () => {
    const { data, response } = await parseBody(request, ClientInputSchema);
    if (response || !data) return response ?? fail("Invalid payload");
    const studioId = await ensureStudio();
    const [row] = await db
      .insert(clients)
      .values({
        studioId,
        name: data.name,
        email: data.email || null,
        phone: data.phone || null,
        notes: data.notes || null,
      })
      .returning();
    return ok(row, 201);
  });
}

export async function DELETE(request: Request) {
  return guard(async () => {
    const id = new URL(request.url).searchParams.get("id");
    if (!id) return fail("Missing client id");
    await db.delete(clients).where(eq(clients.id, id));
    return ok({ id });
  });
}
