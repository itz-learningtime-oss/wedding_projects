import { eq } from "drizzle-orm";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { guard, ok, fail } from "@/lib/api";
import { ingestFile } from "@/services/media/pipeline";
import { logActivity } from "@/services/jobs";

export const dynamic = "force-dynamic";
export const maxDuration = 300;

type Ctx = { params: Promise<{ token: string }> };

export async function GET(_request: Request, { params }: Ctx) {
  return guard(async () => {
    const { token } = await params;
    const [project] = await db.select().from(projects).where(eq(projects.guestUploadToken, token)).limit(1);
    if (!project || !project.guestUploadEnabled) return fail("Guest uploads are not available", 404);
    return ok({ project: { name: project.name, notes: project.publicNotes } });
  });
}

export async function POST(request: Request, { params }: Ctx) {
  return guard(async () => {
    const { token } = await params;
    const [project] = await db.select().from(projects).where(eq(projects.guestUploadToken, token)).limit(1);
    if (!project || !project.guestUploadEnabled) return fail("Guest uploads are not available", 404);

    const form = await request.formData();
    const files = form.getAll("files").filter((f): f is File => f instanceof File);
    const name = String(form.get("name") ?? "Guest").slice(0, 120);
    const email = String(form.get("email") ?? "").slice(0, 200) || null;
    if (!files.length) return fail("No files supplied");

    const results: { fileName: string; status: string; message?: string }[] = [];
    for (const file of files) {
      const buffer = Buffer.from(await file.arrayBuffer());
      const result = await ingestFile({
        projectId: project.id,
        fileName: file.name,
        mimeType: file.type,
        buffer,
        source: "GUEST",
        moderationStatus: "PENDING",
        uploadedByName: name,
        uploadedByEmail: email,
      });
      results.push({ fileName: file.name, status: result.status, message: result.message });
    }
    await logActivity({ projectId: project.id, area: "guest-upload", message: `${name} uploaded ${files.length} guest file(s) for moderation.` });
    return ok({ uploaded: results.length, results });
  });
}
