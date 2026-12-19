import Link from "next/link";
import type { ReactNode } from "react";
import { StudioNav } from "@/components/studio/StudioNav";
import { getAIStatus } from "@/services/ai/manager";

export const dynamic = "force-dynamic";

export default async function StudioLayout({ children }: { children: ReactNode }) {
  const ai = await getAIStatus().catch(() => ({ available: false, provider: "none", model: "none" }));
  return (
    <div className="min-h-screen lg:flex">
      <aside className="border-b border-[var(--studio-line)] bg-[var(--studio-bg-elev)] lg:h-screen lg:w-[228px] lg:shrink-0 lg:border-b-0 lg:border-r lg:sticky lg:top-0 lg:overflow-y-auto scroll-thin">
        <div className="flex items-center justify-between p-4 lg:block">
          <Link href="/studio" className="block">
            <div className="display text-[15px] leading-tight">Wedding Experience</div>
            <div className="display text-[15px] leading-tight text-[var(--studio-accent)]">Studio</div>
          </Link>
          <div className="eyebrow mt-1 hidden lg:block">Creative production platform</div>
        </div>
        <div className="px-3 pb-4">
          <StudioNav />
        </div>
        <div className="hidden border-t border-[var(--studio-line)] p-4 lg:block">
          <div className="eyebrow mb-2">System</div>
          <div className="space-y-1.5 text-[11px] text-[var(--studio-faint)]">
            <div className="flex items-center justify-between gap-2">
              <span>AI provider</span>
              <span className={ai.available ? "text-[var(--studio-ok)]" : "text-[var(--studio-warn)]"}>
                {ai.available ? `${ai.provider} · ${ai.model}` : "deterministic"}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span>Storage</span>
              <span className="text-[var(--studio-muted)]">local-fs</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span>Renderer</span>
              <span className="text-[var(--studio-muted)]">DOM cinematic</span>
            </div>
          </div>
        </div>
      </aside>
      <main className="min-w-0 flex-1">
        <div className="mx-auto max-w-[1400px] px-5 py-6 lg:px-8 lg:py-8">{children}</div>
      </main>
    </div>
  );
}
