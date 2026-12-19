import React from 'react';
import { SCENE_TEMPLATES } from '../../services/scenes/sceneRegistry';
import { Film, Camera, Sparkles, Smartphone, Layers, Clock } from 'lucide-react';

export const SceneStudioView: React.FC = () => {
  const templates = Object.values(SCENE_TEMPLATES);

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 bg-neutral-950">
      <div className="border-b border-neutral-800/80 pb-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 uppercase tracking-wider mb-1">
          <Film className="w-3.5 h-3.5" />
          <span>Section 25 & 26 Reusable Scene Registry</span>
        </div>
        <h2 className="text-xl font-bold text-neutral-100" style={{ fontFamily: 'var(--font-display)' }}>
          15 Cinematic Scene Archetypes
        </h2>
        <p className="text-xs text-neutral-400 mt-1">
          Parametric scene definitions combining Three.js 3D spatial coordinate systems with accessible DOM typography overlays.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {templates.map((tmpl) => (
          <div
            key={tmpl.templateId}
            className="rounded-2xl border border-neutral-800 bg-neutral-900/60 p-5 flex flex-col justify-between hover:border-neutral-700 transition shadow-md"
          >
            <div>
              <div className="flex items-start justify-between mb-2.5">
                <span className="text-xs font-bold text-amber-300 font-mono">
                  {tmpl.templateId}
                </span>
                <span className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-neutral-950 border border-neutral-800 text-neutral-400">
                  {tmpl.category}
                </span>
              </div>

              <h3 className="text-base font-bold text-neutral-100 mb-1">{tmpl.name}</h3>
              <p className="text-xs text-neutral-400 leading-relaxed mb-4">{tmpl.description}</p>

              <div className="space-y-2 bg-neutral-950/80 p-3 rounded-xl border border-neutral-800/80 text-xs">
                <div className="flex justify-between">
                  <span className="text-neutral-500">Camera Velocity</span>
                  <span className="text-neutral-300 font-mono">{tmpl.defaultCameraMovement}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Default Duration</span>
                  <span className="text-neutral-300 font-mono">{tmpl.defaultDurationSeconds}s</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Supported Media</span>
                  <div className="flex items-center gap-1">
                    {tmpl.supportedMedia.map((m) => (
                      <span
                        key={m}
                        className="text-[10px] px-1.5 py-0.2 rounded bg-neutral-800 text-neutral-300 capitalize"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-neutral-800/80 flex items-center justify-between text-xs">
              <span className="text-[11px] text-neutral-500 italic">
                {tmpl.mobileOptimized ? 'Mobile Optimized' : 'Desktop Spatial'}
              </span>
              <span className="text-amber-400/90 font-medium">Ready in engine</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
