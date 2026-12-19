import { Suspense } from "react";
import { NewProjectWizard } from "@/features/projects/NewProjectWizard";

export const dynamic = "force-dynamic";

export default function NewProjectPage() {
  return (
    <div className="fade-in mx-auto max-w-4xl space-y-6">
      <div>
        <div className="eyebrow">New project</div>
        <h1 className="display mt-1 text-2xl">Set up a production</h1>
        <p className="mt-2 max-w-2xl text-[13px] text-[var(--studio-muted)]">
          Five short steps. Nothing here is hard-coded into the platform — every value becomes project data that drives
          the generated experience.
        </p>
      </div>
      <Suspense fallback={<div className="panel p-6 text-[13px] text-[var(--studio-muted)]">Loading…</div>}>
        <NewProjectWizard />
      </Suspense>
    </div>
  );
}
