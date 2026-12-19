import { desc, sql } from "drizzle-orm";
import { db } from "@/db";
import { aiUsage } from "@/db/schema";
import { Panel, SectionTitle, StateTag, Stat, Tag } from "@/components/ui";
import { getAIStatus } from "@/services/ai/manager";
import { ProviderManager } from "@/features/ai/ProviderManager";
import { DEPLOYMENT_TARGETS } from "@/services/publishing";
import { SCENE_TEMPLATES } from "@/rendering/scenes/registry";
import { BUILT_IN_THEMES } from "@/rendering/themes/registry";

export const dynamic = "force-dynamic";

const MODULES: { area: string; state: "IMPLEMENTED" | "PLANNED" | "MOCK" | "NOT_IMPLEMENTED"; note: string }[] = [
  { area: "Clients & projects", state: "IMPLEMENTED", note: "CRUD, lifecycle state machine, approval gates, isolation by projectId" },
  { area: "Media import & storage", state: "IMPLEMENTED", note: "Batched upload, originals preserved, StorageProvider abstraction (local-fs)" },
  { area: "Image processing", state: "IMPLEMENTED", note: "sharp: adaptive webp derivatives, EXIF, dHash, sharpness/exposure/composition scoring" },
  { area: "Video processing", state: "MOCK", note: "Container parsing gives duration/dimensions. Poster frames + transcoding need ffmpeg (not present in this runtime)" },
  { area: "Duplicate detection", state: "IMPLEMENTED", note: "SHA-256 exact + perceptual dHash grouping with recommended keeper" },
  { area: "Semantic media analysis", state: "IMPLEMENTED", note: "Gemini / OpenRouter / Pollinations vision when configured; deterministic, clearly-labelled fallback otherwise" },
  { area: "Face / people grouping", state: "NOT_IMPLEMENTED", note: "Schema + appearances table exist; embedding & clustering not built" },
  { area: "Event clustering & timeline", state: "IMPLEMENTED", note: "Deterministic time-gap clustering, optional AI naming, uncertainty flagged" },
  { area: "Story engine", state: "IMPLEMENTED", note: "Versioned stories, chapter editing, per-chapter regeneration, approval gate" },
  { area: "Scene engine", state: "IMPLEMENTED", note: "8 DOM templates live, 8 WebGL templates registered as PLANNED with DOM fallbacks" },
  { area: "Experience engine", state: "IMPLEMENTED", note: "Validated self-contained experience document; scroll-driven DOM renderer" },
  { area: "WebGL / Three.js tier", state: "PLANNED", note: "Phase 6 — texture pooling, LRU disposal, device profiles are specified but not built" },
  { area: "Audio engine", state: "PLANNED", note: "Music mood is stored per story; no playback engine and no bundled music" },
  { area: "QA engine", state: "IMPLEMENTED", note: "Deterministic asset/story/perf/mobile/a11y checks; browser harness reported as skipped" },
  { area: "Playwright E2E", state: "NOT_IMPLEMENTED", note: "Phase 9" },
  { area: "Publishing", state: "IMPLEMENTED", note: "Private link / password / public, build history, portable JSON artifact" },
  { area: "Authentication", state: "NOT_IMPLEMENTED", note: "Single-creator sandbox. Studio/user tables exist for multi-tenant auth later" },
  { area: "Billing / marketplace / analytics", state: "PLANNED", note: "Deliberately excluded until the production engine is proven" },
];

export default async function SettingsPage() {
  const ai = await getAIStatus();
  const usage = await db
    .select({
      agent: aiUsage.agent,
      provider: aiUsage.provider,
      model: aiUsage.model,
      calls: sql<number>`count(*)`,
      failures: sql<number>`count(*) filter (where ${aiUsage.succeeded} = false)`,
    })
    .from(aiUsage)
    .groupBy(aiUsage.agent, aiUsage.provider, aiUsage.model)
    .orderBy(desc(sql`count(*)`))
    .limit(10);

  return (
    <div className="fade-in space-y-5">
      <div>
        <div className="eyebrow">Settings</div>
        <h1 className="display mt-1 text-2xl">Platform status</h1>
        <p className="mt-2 max-w-3xl text-[13px] text-[var(--studio-muted)]">
          The system stays honest about what is actually functional. Anything not implemented is labelled, never faked.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="AI provider" value={ai.available ? ai.provider : "None"} hint={ai.available ? ai.model : "Configure a provider below to enable vision + AI story"} />
        <Stat label="Storage" value="local-fs" hint="StorageProvider abstraction" />
        <Stat label="Scene templates" value={SCENE_TEMPLATES.length} hint={`${SCENE_TEMPLATES.filter((t) => t.state === "IMPLEMENTED").length} live`} />
        <Stat label="Themes" value={BUILT_IN_THEMES.length} hint="Data-driven" />
      </div>

      <Panel>
        <SectionTitle eyebrow="Honesty" title="Implementation status" />
        <ul className="divide-y divide-[var(--studio-line)]">
          {MODULES.map((m) => (
            <li key={m.area} className="flex flex-wrap items-center justify-between gap-3 py-2.5">
              <div className="min-w-0">
                <div className="text-[13px]">{m.area}</div>
                <div className="text-[11px] text-[var(--studio-faint)]">{m.note}</div>
              </div>
              <StateTag state={m.state} />
            </li>
          ))}
        </ul>
      </Panel>

      <div className="grid gap-5 lg:grid-cols-2">
        <Panel>
          <SectionTitle eyebrow="Cost control" title="AI usage" description="Every model call is recorded per agent so spend stays visible and results are cached." />
          {usage.length ? (
            <ul className="space-y-2">
              {usage.map((u) => (
                <li key={`${u.agent}-${u.model}`} className="flex items-center justify-between text-[13px]">
                  <span>
                    {u.agent} <span className="text-[var(--studio-faint)]">({u.model})</span>
                  </span>
                  <span className="flex items-center gap-2">
                    <Tag>{Number(u.calls)} calls</Tag>
                    {Number(u.failures) ? <Tag tone="fail">{Number(u.failures)} failed</Tag> : null}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-[13px] text-[var(--studio-muted)]">No AI calls recorded yet.</p>
          )}
        </Panel>

        <Panel>
          <SectionTitle eyebrow="Deployment" title="Targets" />
          <ul className="space-y-2">
            {DEPLOYMENT_TARGETS.map((t) => (
              <li key={t.id} className="flex items-start justify-between gap-3 text-[13px]">
                <div>
                  <div>{t.name}</div>
                  <div className="text-[11px] text-[var(--studio-faint)]">{t.note}</div>
                </div>
                <StateTag state={t.available ? "IMPLEMENTED" : "PLANNED"} />
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <ProviderManager />

      <Panel>
        <SectionTitle eyebrow="Environment" title="Configuration" />
        <ul className="space-y-1.5 text-[12px] text-[var(--studio-muted)]">
          <li><code>DATABASE_URL</code> — PostgreSQL connection (required)</li>
          <li><code>GEMINI_API_KEY</code> / <code>GEMINI_MODEL</code> — Gemini fallback when no key is saved in the studio. Server-side only.</li>
          <li><code>OPENROUTER_API_KEY</code> / <code>OPENROUTER_MODEL</code> — OpenRouter fallback. Server-side only.</li>
          <li><code>POLLINATIONS_API_KEY</code> / <code>POLLINATIONS_MODEL</code> — optional; Pollinations works without a key.</li>
          <li><code>MEDIA_ROOT</code> — filesystem root for the local storage provider (default <code>.data/media</code>)</li>
        </ul>
      </Panel>
    </div>
  );
}
