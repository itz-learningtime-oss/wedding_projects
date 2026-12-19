import React, { useState } from 'react';
import { useStudio } from '../../context/StudioContext';
import { defaultAIProvider, StoryAIOutput } from '../../services/ai/schemas';
import {
  BookOpen,
  Sparkles,
  Check,
  RefreshCw,
  Plus,
  Layers,
  ArrowRight,
  ShieldAlert,
  Clock,
} from 'lucide-react';

export const StoryDirectorView: React.FC = () => {
  const { activeProject, activeMediaAssets, updateProjectStatus } = useStudio();
  const [story, setStory] = useState<StoryAIOutput>(() =>
    defaultAIProvider.generateFallbackStory(
      activeProject?.name || 'Wedding Journey',
      activeProject?.coupleNames
    )
  );
  const [approvedChapters, setApprovedChapters] = useState<Record<number, boolean>>({
    0: true,
    1: false,
    2: false,
    3: false,
  });

  const handleToggleApprove = (idx: number) => {
    setApprovedChapters((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  const handleApproveAll = async () => {
    setApprovedChapters({ 0: true, 1: true, 2: true, 3: true });
    if (activeProject) {
      await updateProjectStatus(activeProject.id, 'STORY_APPROVED');
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 bg-neutral-950">
      <div className="border-b border-neutral-800/80 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 uppercase tracking-wider mb-1">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Section 22 & 24 Story Director & Storyboard</span>
          </div>
          <h2 className="text-xl font-bold text-neutral-100" style={{ fontFamily: 'var(--font-display)' }}>
            Narrative Arc: {story.title}
          </h2>
          <p className="text-xs text-neutral-400 mt-1 max-w-2xl leading-relaxed">
            {story.conceptStatement}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() =>
              setStory(
                defaultAIProvider.generateFallbackStory(
                  activeProject?.name || 'Wedding Journey',
                  activeProject?.coupleNames
                )
              )
            }
            className="px-3.5 py-2 rounded-lg text-xs font-medium text-neutral-300 bg-neutral-900 border border-neutral-800 hover:border-neutral-700 transition flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Regenerate Concept</span>
          </button>

          <button
            onClick={handleApproveAll}
            className="px-4 py-2 rounded-lg text-xs font-semibold text-neutral-950 bg-amber-400 hover:bg-amber-300 transition shadow-sm shadow-amber-500/20 flex items-center gap-1.5 cursor-pointer"
          >
            <Check className="w-4 h-4" />
            <span>Approve Complete Story</span>
          </button>
        </div>
      </div>

      {/* Human Creative Gate Notice (Section 5 & 67) */}
      <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center gap-3 text-xs text-amber-300">
        <Sparkles className="w-4 h-4 shrink-0" />
        <p>
          <span className="font-semibold">Section 5 Rule:</span> AI recommends emotional progression and chapter purpose; you maintain complete directorial authority to approve or adjust each section.
        </p>
      </div>

      {/* Chapters Storyboard */}
      <div className="space-y-5">
        {story.chapters.map((chapter, idx) => {
          const isApproved = approvedChapters[idx];

          return (
            <div
              key={idx}
              className={`rounded-2xl border transition-all p-5 bg-neutral-900/70 ${
                isApproved ? 'border-amber-500/60 shadow-md shadow-amber-500/5' : 'border-neutral-800'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center text-xs font-mono font-bold text-amber-400">
                    {idx + 1}
                  </span>
                  <h3 className="text-base font-bold text-neutral-100">{chapter.title}</h3>
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-neutral-950 border border-neutral-800 text-neutral-400">
                    {chapter.emotionalTone}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleToggleApprove(idx)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition flex items-center gap-1.5 cursor-pointer ${
                      isApproved
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                        : 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>{isApproved ? 'Chapter Approved' : 'Approve Chapter'}</span>
                  </button>
                </div>
              </div>

              <p className="text-xs text-neutral-300 mb-4 leading-relaxed font-light">{chapter.purpose}</p>

              {/* Scene Mappings */}
              <div className="space-y-2 pt-2 border-t border-neutral-800/80">
                <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider">
                  Configured Scene Archetypes:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {chapter.suggestedScenes.map((scene, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-3 rounded-xl bg-neutral-950 border border-neutral-800/90 text-xs flex flex-col justify-between space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-amber-300">{scene.templateId}</span>
                        <span className="text-[10px] text-neutral-400 font-mono">
                          Cam: {scene.cameraMovement}
                        </span>
                      </div>
                      <p className="text-[11px] text-neutral-400 leading-snug">{scene.rationale}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
