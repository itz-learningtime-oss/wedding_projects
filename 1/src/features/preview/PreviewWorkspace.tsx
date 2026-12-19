"use client";

import { useState } from "react";
import type { ExperienceDocument } from "@/lib/schemas";
import { ExperiencePlayer } from "@/rendering/player/ExperiencePlayer";

const SIZES = {
  desktop: { width: "100%", height: "72vh", label: "Desktop" },
  tablet: { width: "820px", height: "72vh", label: "Tablet" },
  mobile: { width: "390px", height: "76vh", label: "Mobile" },
} as const;

type Device = keyof typeof SIZES;

export function PreviewWorkspace({ doc }: { doc: ExperienceDocument }) {
  const [device, setDevice] = useState<Device>("desktop");
  const [nonce, setNonce] = useState(0);
  const size = SIZES[device];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        {(Object.keys(SIZES) as Device[]).map((d) => (
          <button
            key={d}
            className={`btn btn-sm ${device === d ? "btn-primary" : ""}`}
            onClick={() => setDevice(d)}
          >
            {SIZES[d].label}
          </button>
        ))}
        <button className="btn btn-sm btn-ghost" onClick={() => setNonce((n) => n + 1)}>
          Restart experience
        </button>
        <span className="ml-auto text-[11px] text-[var(--studio-faint)]">
          Render profile: {doc.renderProfiles[device]} · {doc.scenes.length} scenes
        </span>
      </div>

      <div className="flex justify-center">
        <div
          className="overflow-hidden rounded-lg border border-[var(--studio-line)]"
          style={{ width: size.width, maxWidth: "100%", height: size.height }}
        >
          <ExperiencePlayer key={`${device}-${nonce}`} doc={doc} embedded device={device} />
        </div>
      </div>
    </div>
  );
}
