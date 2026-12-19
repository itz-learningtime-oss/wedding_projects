import { desc, eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { db } from "@/db";
import { experiences, projects } from "@/db/schema";
import type { ExperienceDocument } from "@/lib/schemas";
import { ExperiencePlayer } from "@/rendering/player/ExperiencePlayer";

export const dynamic = "force-dynamic";

/**
 * The generated experience. Deliberately isolated from the studio: no
 * dashboard components, no studio data access beyond this project's own
 * published document (spec §53, §54).
 */
export default async function PublishedExperiencePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ password?: string }>;
}) {
  const { slug } = await params;
  const { password } = await searchParams;

  const [project] = await db.select().from(projects).where(eq(projects.slug, slug)).limit(1);
  if (!project) notFound();

  if (project.publishStatus === "UNPUBLISHED") {
    return (
      <main className="flex min-h-screen items-center justify-center px-6 text-center">
        <div>
          <h1 className="display text-2xl">This experience is not published</h1>
          <p className="mt-2 text-[13px] text-[var(--studio-muted)]">
            The studio has not shared this project yet.
          </p>
        </div>
      </main>
    );
  }

  if (project.publishStatus === "PASSWORD_PROTECTED" && password !== project.accessPassword) {
    return (
      <main className="flex min-h-screen items-center justify-center px-6">
        <form className="panel w-full max-w-sm p-6" method="get">
          <h1 className="display text-xl">Private experience</h1>
          <p className="mt-2 text-[13px] text-[var(--studio-muted)]">Enter the password shared by your studio.</p>
          <input className="input mt-4" type="password" name="password" placeholder="Password" autoFocus />
          <button className="btn btn-primary mt-3 w-full" type="submit">
            View experience
          </button>
        </form>
      </main>
    );
  }

  const [experience] = await db
    .select()
    .from(experiences)
    .where(eq(experiences.projectId, project.id))
    .orderBy(desc(experiences.version))
    .limit(1);
  if (!experience) notFound();

  const doc = experience.document as unknown as ExperienceDocument;
  return <ExperiencePlayer doc={doc} />;
}
