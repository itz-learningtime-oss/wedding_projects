import React, { useState } from 'react';
import { useStudio } from '../../context/StudioContext';
import {
  Settings,
  Download,
  Lock,
  MessageSquare,
  Volume2,
  HardDrive,
  Trash2,
  Check,
} from 'lucide-react';

export const SettingsView: React.FC = () => {
  const { activeProject, activeMediaAssets } = useStudio();
  const [savedNotice, setSavedNotice] = useState(false);

  // Export JSON configuration (Section 52)
  const handleExportConfig = () => {
    if (!activeProject) return;

    const manifest = {
      project: activeProject,
      exportedAt: new Date().toISOString(),
      mediaAssetsCount: activeMediaAssets.length,
      assets: activeMediaAssets.map((a) => ({
        id: a.id,
        fileName: a.metadata.fileName,
        type: a.type,
        qualityScore: a.qualityScore,
        tier: a.qualityTier,
        dimensions: `${a.metadata.width}x${a.metadata.height}`,
      })),
    };

    const blob = new Blob([JSON.stringify(manifest, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${activeProject.name.toLowerCase().replace(/\s+/g, '_')}_manifest.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 bg-neutral-950">
      <div className="border-b border-neutral-800/80 pb-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 uppercase tracking-wider mb-1">
          <Settings className="w-3.5 h-3.5" />
          <span>Project Configuration & Privacy</span>
        </div>
        <h2 className="text-xl font-bold text-neutral-100" style={{ fontFamily: 'var(--font-display)' }}>
          Production Controls & Exports
        </h2>
        <p className="text-xs text-neutral-400 mt-1">
          Section 52 & 56: Secure client sharing, password gating, and portable JSON manifest exports.
        </p>
      </div>

      <div className="max-w-3xl space-y-6">
        {/* Export Section */}
        <div className="p-6 rounded-2xl bg-neutral-900/60 border border-neutral-800 space-y-4">
          <div className="flex items-center gap-2 text-neutral-200">
            <Download className="w-4 h-4 text-amber-400" />
            <h3 className="text-sm font-semibold uppercase tracking-wider">Export Production Manifest</h3>
          </div>
          <p className="text-xs text-neutral-400 leading-relaxed">
            Export complete data-driven project definitions, timeline milestones, and media metadata manifest. Avoids proprietary vendor lock-in.
          </p>

          <button
            onClick={handleExportConfig}
            className="px-4 py-2 rounded-lg text-xs font-semibold text-neutral-950 bg-amber-400 hover:bg-amber-300 transition flex items-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download Project Manifest (JSON)</span>
          </button>
        </div>

        {/* Security & Access Controls */}
        <div className="p-6 rounded-2xl bg-neutral-900/60 border border-neutral-800 space-y-4">
          <div className="flex items-center gap-2 text-neutral-200">
            <Lock className="w-4 h-4 text-amber-400" />
            <h3 className="text-sm font-semibold uppercase tracking-wider">Client Privacy Protection</h3>
          </div>

          <div className="space-y-3">
            <label className="flex items-center justify-between p-3 rounded-xl bg-neutral-950 border border-neutral-800 cursor-pointer">
              <div>
                <span className="text-xs font-semibold text-neutral-200">Password Protected Portal</span>
                <p className="text-[11px] text-neutral-400">Require private passcode before viewing generated experience</p>
              </div>
              <input type="checkbox" defaultChecked={false} className="accent-amber-400 w-4 h-4" />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl bg-neutral-950 border border-neutral-800 cursor-pointer">
              <div>
                <span className="text-xs font-semibold text-neutral-200">Client Feedback Annotations</span>
                <p className="text-[11px] text-neutral-400">Allow bride & groom to submit revision requests directly in preview</p>
              </div>
              <input type="checkbox" defaultChecked={true} className="accent-amber-400 w-4 h-4" />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl bg-neutral-950 border border-neutral-800 cursor-pointer">
              <div>
                <span className="text-xs font-semibold text-neutral-200">Background Audio Symphony</span>
                <p className="text-[11px] text-neutral-400">Include adaptive audio scoring linked to chapter progression</p>
              </div>
              <input type="checkbox" defaultChecked={true} className="accent-amber-400 w-4 h-4" />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};
