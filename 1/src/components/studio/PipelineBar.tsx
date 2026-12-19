import Link from "next/link";
import { PIPELINE_STEPS, type PipelineState } from "@/lib/lifecycle";

export function PipelineBar({ projectId, pipeline }: { projectId: string; pipeline: PipelineState[] }) {
  const map = new Map(pipeline.map((p) => [p.step, p]));
  return (
    <div className="flex flex-wrap items-center gap-x-1 gap-y-2">
      {PIPELINE_STEPS.map((step, i) => {
        const state = map.get(step.id);
        const status = state?.state ?? "todo";
        const glyph = status === "done" ? "✓" : status === "active" ? "●" : "○";
        const color =
          status === "done"
            ? "text-[var(--studio-ok)]"
            : status === "active"
              ? "text-[var(--studio-accent)]"
              : "text-[var(--studio-faint)]";
        return (
          <div key={step.id} className="flex items-center gap-1">
            <Link
              href={step.href(projectId)}
              title={`${step.description}${state?.detail ? ` — ${state.detail}` : ""}`}
              className="group flex items-center gap-2 rounded-md px-2 py-1 transition-colors hover:bg-white/5"
            >
              <span className={`text-[11px] ${color}`}>{glyph}</span>
              <span
                className={`text-[12px] ${status === "todo" ? "text-[var(--studio-faint)]" : "text-[var(--studio-ink)]"}`}
              >
                {step.label}
              </span>
              {state?.detail ? (
                <span className="hidden text-[11px] text-[var(--studio-faint)] lg:inline">{state.detail}</span>
              ) : null}
            </Link>
            {i < PIPELINE_STEPS.length - 1 ? <span className="text-[var(--studio-faint)]">·</span> : null}
          </div>
        );
      })}
    </div>
  );
}
