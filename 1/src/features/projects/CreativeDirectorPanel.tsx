"use client";

import { useEffect, useRef, useState } from "react";
import type { CreativeDirection } from "@/lib/schemas";
import { Panel, SectionTitle } from "@/components/ui";

const SLIDERS: { key: keyof CreativeDirection; label: string }[] = [
  { key: "cinematicIntensity", label: "Cinematic intensity" },
  { key: "threeDIntensity", label: "3D intensity" },
  { key: "minimalism", label: "Minimalism" },
  { key: "emotionalPacing", label: "Emotional pacing" },
  { key: "luxuryLevel", label: "Luxury level" },
  { key: "animationIntensity", label: "Animation intensity" },
];

type SaveState = "saved" | "saving" | "dirty";

export function CreativeDirectorPanel({
  projectId,
  initial,
}: {
  projectId: string;
  initial: CreativeDirection;
}) {
  const [value, setValue] = useState<CreativeDirection>(initial);
  const [state, setState] = useState<SaveState>("saved");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const firstRun = useRef(true);

  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    setState("dirty");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(async () => {
      setState("saving");
      await fetch(`/api/projects/${projectId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ creativeDirection: value }),
      });
      setState("saved");
    }, 700);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [value, projectId]);

  return (
    <Panel>
      <SectionTitle
        eyebrow="Creative Director"
        title="Direction parameters"
        description="These values steer asset selection, scene templates, pacing and theme recommendations."
        action={
          <span className="chip">
            {state === "saved" ? "Saved" : state === "saving" ? "Saving…" : "Unsaved changes"}
          </span>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {SLIDERS.map((s) => (
          <div key={s.key}>
            <div className="mb-1 flex items-center justify-between">
              <label className="label mb-0" htmlFor={`cd-${s.key}`}>{s.label}</label>
              <span className="text-[12px] text-[var(--studio-accent)]">{value[s.key] as number}%</span>
            </div>
            <input
              id={`cd-${s.key}`}
              type="range"
              min={0}
              max={100}
              value={value[s.key] as number}
              onChange={(e) => setValue({ ...value, [s.key]: Number(e.target.value) })}
              className="w-full accent-[var(--studio-accent)]"
            />
          </div>
        ))}
        <div>
          <label className="label" htmlFor="cd-music">Music style</label>
          <input
            id="cd-music"
            className="input"
            value={value.musicStyle}
            onChange={(e) => setValue({ ...value, musicStyle: e.target.value })}
          />
        </div>
        <div>
          <label className="label" htmlFor="cd-mood">Mood notes for the story director</label>
          <input
            id="cd-mood"
            className="input"
            value={value.moodNotes}
            onChange={(e) => setValue({ ...value, moodNotes: e.target.value })}
            placeholder="e.g. restrained, family-heavy, warm"
          />
        </div>
      </div>
    </Panel>
  );
}
