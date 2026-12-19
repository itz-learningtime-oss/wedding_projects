"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Panel, SectionTitle, Tag } from "@/components/ui";

interface JobRow {
  id: string;
  label: string;
  kind: string;
  status: string;
  total: number;
  completed: number;
  failed: number;
  message: string | null;
  errors: { ref?: string; message: string }[];
}

export function JobMonitor({ projectId }: { projectId: string }) {
  const router = useRouter();
  const [jobs, setJobs] = useState<JobRow[]>([]);
  const [showErrors, setShowErrors] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    let hadRunning = false;

    async function tick() {
      const res = await fetch(`/api/projects/${projectId}/jobs`);
      const json = await res.json();
      if (!mounted || !json.ok) return;
      const rows: JobRow[] = json.data.jobs;
      setJobs(rows);
      const running = rows.some((j) => j.status === "RUNNING" || j.status === "QUEUED");
      if (hadRunning && !running) router.refresh();
      hadRunning = running;
    }

    void tick();
    const id = setInterval(tick, 2500);
    return () => {
      mounted = false;
      clearInterval(id);
    };
  }, [projectId, router]);

  if (!jobs.length) return null;

  return (
    <Panel>
      <SectionTitle eyebrow="Jobs" title="Processing" description="Long-running work reports progress, failures and retries." />
      <ul className="space-y-3">
        {jobs.slice(0, 5).map((job) => {
          const pct = job.total ? Math.round((job.completed / job.total) * 100) : job.status === "COMPLETED" ? 100 : 0;
          return (
            <li key={job.id}>
              <div className="flex items-center justify-between gap-3 text-[13px]">
                <span className="truncate">{job.label}</span>
                <span className="flex items-center gap-2 text-[11px] text-[var(--studio-faint)]">
                  {job.completed}/{job.total || "?"}
                  {job.failed ? ` · ${job.failed} failed` : ""}
                  <Tag tone={job.status === "COMPLETED" ? "ok" : job.status === "FAILED" ? "fail" : "warn"}>{job.status}</Tag>
                </span>
              </div>
              <div className="mt-1.5 track">
                <span style={{ width: `${pct}%` }} />
              </div>
              {job.errors?.length ? (
                <div className="mt-1">
                  <button className="btn btn-sm btn-ghost" onClick={() => setShowErrors(showErrors === job.id ? null : job.id)}>
                    {showErrors === job.id ? "Hide errors" : `View ${job.errors.length} errors`}
                  </button>
                  {showErrors === job.id ? (
                    <ul className="mt-1 max-h-32 space-y-1 overflow-auto text-[11px] text-[var(--studio-warn)] scroll-thin">
                      {job.errors.map((e, i) => (
                        <li key={i}>
                          {e.ref ? `${e.ref}: ` : ""}
                          {e.message}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}
