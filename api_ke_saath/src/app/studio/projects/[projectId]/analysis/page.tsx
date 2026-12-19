import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { persons } from "@/db/schema";
import { ActionButton } from "@/components/studio/ActionButton";
import { JobMonitor } from "@/components/studio/JobMonitor";
import { LinkButton, Panel, SectionTitle, Stat, StateTag, Tag } from "@/components/ui";
import { formatDateTime, percent } from "@/lib/format";
import { mediaUrl } from "@/lib/urls";
import { getProjectDetail } from "@/services/projects/service";
import { findSimilarSets } from "@/services/media/pipeline";
import { getAIStatus } from "@/services/ai/manager";
import { ProviderSelector } from "@/features/ai/ProviderSelector";

export const dynamic = "force-dynamic";

export default async function AnalysisPage({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params;
  const detail = await getProjectDetail(projectId);
  if (!detail) notFound();

  const [similar, people] = await Promise.all([
    findSimilarSets(projectId),
    db.select().from(persons).where(eq(persons.projectId, projectId)),
  ]);
  const ai = await getAIStatus();
  const gateApproved = detail.approvals.some((a) => a.gate === "GATE_MEDIA");

  return (
    <div className="space-y-5">
      <Panel>
        <SectionTitle
          eyebrow="Media Intelligence"
          title="Analysis engine"
          description={
            ai.available
              ? `Vision analysis runs on ${ai.provider} (${ai.model}). Results are cached per asset — re-running only touches new media.`
              : "No AI provider reachable. Quality scoring, EXIF, hashing, duplicate detection and chronological clustering still run deterministically; semantic vision analysis is skipped and clearly marked."
          }
          action={
            <div className="flex flex-wrap gap-2">
              <ActionButton url={`/api/projects/${projectId}/analyze`} body={{ mode: "new" }} variant="primary" size="sm">
                Analyse new media
              </ActionButton>
              <ActionButton url={`/api/projects/${projectId}/analyze`} body={{ mode: "all" }} size="sm">
                Re-analyse everything
              </ActionButton>
            </div>
          }
        />
        <div className="mb-4 border-b border-[var(--studio-line)] pb-3">
          <ProviderSelector context="analysis" />
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
          <Stat label="Assets" value={detail.stats.total} />
          <Stat label="Processed" value={detail.stats.analyzed} hint="Metrics + hashes" />
          <Stat label="Semantic" value={detail.stats.semantic} hint={ai.available ? "Vision analysed" : "Heuristic records"} />
          <Stat label="Clusters" value={detail.clusters.length} />
          <Stat label="Similar sets" value={similar.length} />
        </div>
      </Panel>

      <JobMonitor projectId={projectId} />

      <div className="grid gap-5 xl:grid-cols-2">
        <Panel>
          <SectionTitle
            eyebrow="Event discovery"
            title="Chronological clusters"
            description="Suggestions derived from capture timestamps. Rename, merge or split them before the story is generated."
          />
          {detail.clusters.length ? (
            <ul className="space-y-3">
              {detail.clusters.map((c) => (
                <li key={c.id} className="panel-flat p-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[14px]">{c.name}</span>
                    <span className="flex items-center gap-1.5">
                      <Tag>{c.assetIds.length} assets</Tag>
                      <Tag tone={c.uncertain ? "warn" : "ok"}>
                        {c.uncertain ? "uncertain" : `confidence ${percent(c.confidence)}`}
                      </Tag>
                    </span>
                  </div>
                  <p className="mt-1 text-[12px] text-[var(--studio-muted)]">{c.description}</p>
                  <div className="mt-2 text-[11px] text-[var(--studio-faint)]">
                    {c.startDate ? formatDateTime(c.startDate) : "no timestamps"} → {c.endDate ? formatDateTime(c.endDate) : "—"}
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-[13px] text-[var(--studio-muted)]">No clusters yet. Run the analysis pass.</p>
          )}
        </Panel>

        <div className="space-y-5">
          <Panel>
            <SectionTitle
              eyebrow="Duplicates"
              title="Similar sets"
              description="Perceptual hashing (dHash, Hamming ≤ 12) groups near-identical frames and recommends a keeper."
            />
            {similar.length ? (
              <ul className="space-y-3">
                {similar.slice(0, 6).map((set) => (
                  <li key={set.group} className="panel-flat p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px]">Similar set · {set.assetIds.length} photographs</span>
                      <Tag tone="accent">best: recommended</Tag>
                    </div>
                    <div className="mt-2 flex gap-1.5 overflow-x-auto scroll-thin">
                      {set.assetIds.slice(0, 10).map((id) => (
                        <span key={id} className="tile h-14 w-14 shrink-0" data-selected={id === set.bestAssetId}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={mediaUrl(id, "thumb")} alt="" className="h-full w-full object-cover" />
                        </span>
                      ))}
                    </div>
                    <ul className="mt-2 list-inside list-disc text-[11px] text-[var(--studio-faint)]">
                      {set.reasons.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-[13px] text-[var(--studio-muted)]">No near-duplicate groups detected.</p>
            )}
          </Panel>

          <Panel>
            <SectionTitle
              eyebrow="People"
              title="Face grouping"
              action={<StateTag state="NOT_IMPLEMENTED" />}
              description="Face embedding + clustering is not implemented. People can be created and assigned manually today; the data model, appearances table and UI contract are already in place."
            />
            {people.length ? (
              <ul className="space-y-2">
                {people.map((p) => (
                  <li key={p.id} className="flex items-center justify-between text-[13px]">
                    <span>{p.name ?? p.label}</span>
                    <Tag>{p.appearances} appearances</Tag>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-[13px] text-[var(--studio-muted)]">No people recorded for this project.</p>
            )}
          </Panel>
        </div>
      </div>

      <Panel>
        <SectionTitle
          eyebrow="Approval gate 1"
          title="Media analysis reviewed"
          description="Confirm the library is complete and correctly graded before the story director runs."
          action={
            gateApproved ? (
              <Tag tone="ok">Approved</Tag>
            ) : (
              <ActionButton url={`/api/projects/${projectId}/analyze`} body={{ approveGate: true }} variant="primary" size="sm">
                Approve media analysis
              </ActionButton>
            )
          }
        />
        {gateApproved ? (
          <LinkButton href={`/studio/projects/${projectId}/story`} variant="primary" size="sm">
            Continue to the Story Engine
          </LinkButton>
        ) : null}
      </Panel>
    </div>
  );
}
