import { NextResponse } from "next/server";
import { guard } from "@/lib/api";
import { exportProject } from "@/services/publishing";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ projectId: string }> };

export async function GET(_request: Request, { params }: Ctx) {
  return guard(async () => {
    const { projectId } = await params;
    const payload = await exportProject(projectId);
    return new NextResponse(JSON.stringify(payload, null, 2), {
      headers: {
        "Content-Type": "application/json",
        "Content-Disposition": `attachment; filename="project-${projectId}.json"`,
      },
    });
  });
}
