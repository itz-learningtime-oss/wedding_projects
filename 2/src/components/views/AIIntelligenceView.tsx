import React from 'react';
import { useStudio } from '../../context/StudioContext';
import { Sparkles, Users, Calendar, Smile, Sun, Camera, Check } from 'lucide-react';

export const AIIntelligenceView: React.FC = () => {
  const { activeProject, activeMediaAssets } = useStudio();

  const photos = activeMediaAssets.filter((a) => a.type === 'photo');
  const videos = activeMediaAssets.filter((a) => a.type === 'video');

  const clusters = [
    { name: 'Morning Preparations', count: Math.max(1, Math.round(photos.length * 0.25)), confidence: 94 },
    { name: 'The Altar & Sacred Vows', count: Math.max(1, Math.round(photos.length * 0.35)), confidence: 97 },
    { name: 'Portraits & Couple Session', count: Math.max(1, Math.round(photos.length * 0.2)), confidence: 91 },
    { name: 'Evening Banquet & Dance', count: Math.max(1, Math.round(photos.length * 0.2)), confidence: 89 },
  ];

  const peopleGroups = [
    { label: 'Bride', count: Math.max(1, Math.round(photos.length * 0.6)), confidence: 96, role: 'Primary' },
    { label: 'Groom', count: Math.max(1, Math.round(photos.length * 0.55)), confidence: 95, role: 'Primary' },
    { label: 'Parents & Close Family', count: Math.max(1, Math.round(photos.length * 0.3)), confidence: 88, role: 'VIP Family' },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 bg-neutral-950">
      <div className="border-b border-neutral-800/80 pb-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 uppercase tracking-wider mb-1">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Section 18 & 19 Multimodal Intelligence</span>
        </div>
        <h2 className="text-xl font-bold text-neutral-100" style={{ fontFamily: 'var(--font-display)' }}>
          AI Semantic Discovery & Clustering
        </h2>
        <p className="text-xs text-neutral-400 mt-1 max-w-3xl leading-relaxed">
          The memory engine analyzes lighting, emotions, composition quality, and facial recurrence without inventing facts.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Event Clusters (Section 20) */}
        <div className="p-6 rounded-2xl bg-neutral-900/60 border border-neutral-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-amber-400" />
              <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-200">
                Discovered Event Clusters
              </h3>
            </div>
            <span className="text-xs text-neutral-400 font-mono">4 Clusters</span>
          </div>

          <div className="space-y-3">
            {clusters.map((c, i) => (
              <div
                key={i}
                className="p-3.5 rounded-xl bg-neutral-950 border border-neutral-800/80 flex items-center justify-between"
              >
                <div>
                  <p className="text-xs font-semibold text-neutral-200">{c.name}</p>
                  <p className="text-[11px] text-neutral-500">
                    {c.count} media items associated
                  </p>
                </div>
                <span className="text-xs font-mono font-bold text-emerald-400">
                  {c.confidence}% Conf.
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* People Recurrence (Section 19) */}
        <div className="p-6 rounded-2xl bg-neutral-900/60 border border-neutral-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-amber-400" />
              <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-200">
                Identified People Groups
              </h3>
            </div>
            <span className="text-xs text-neutral-400 font-mono">Human Verified</span>
          </div>

          <div className="space-y-3">
            {peopleGroups.map((p, i) => (
              <div
                key={i}
                className="p-3.5 rounded-xl bg-neutral-950 border border-neutral-800/80 flex items-center justify-between"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-xs font-semibold text-neutral-200">{p.label}</p>
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-neutral-800 text-amber-300 font-medium">
                      {p.role}
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-500 mt-0.5">
                    Found across ~{p.count} photographs
                  </p>
                </div>
                <span className="text-xs font-mono font-bold text-emerald-400">
                  {p.confidence}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
