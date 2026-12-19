import React from 'react';
import { ProjectStatus } from '../../types';
import { useStudio } from '../../context/StudioContext';
import { Check, Clock, ArrowRight } from 'lucide-react';

const STAGES: { id: ProjectStatus; label: string; short: string }[] = [
  { id: 'NEW', label: 'Project Initialized', short: 'Project' },
  { id: 'IMPORTING', label: 'Media Ingestion', short: 'Import' },
  { id: 'PROCESSING', label: 'Metadata & Hash Extraction', short: 'Process' },
  { id: 'MEDIA_READY', label: 'Media Verified', short: 'Media' },
  { id: 'STORY_GENERATING', label: 'Story Director', short: 'Story' },
  { id: 'STORY_APPROVED', label: 'Story Approved', short: 'Approved' },
  { id: 'EXPERIENCE_GENERATING', label: 'Scene Synthesis', short: 'Scenes' },
  { id: 'PREVIEW', label: 'Experience Preview', short: 'Preview' },
  { id: 'QA', label: 'Quality Assurance', short: 'QA' },
  { id: 'READY_TO_PUBLISH', label: 'Ready for Release', short: 'Ready' },
  { id: 'PUBLISHED', label: 'Published Experience', short: 'Published' },
];

export const ProjectLifecycleBar: React.FC = () => {
  const { activeProject, updateProjectStatus } = useStudio();

  if (!activeProject) return null;

  const currentIdx = STAGES.findIndex((s) => s.id === activeProject.status);
  const activeIndex = currentIdx === -1 ? 0 : currentIdx;

  return (
    <div className="bg-neutral-900/60 border-b border-neutral-800/80 px-6 py-2.5 flex items-center justify-between overflow-x-auto text-xs">
      <div className="flex items-center gap-2 shrink-0 pr-4">
        <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider">
          Stage:
        </span>
        <span className="px-2 py-0.5 rounded text-amber-400 bg-amber-500/10 border border-amber-500/20 font-medium">
          {activeProject.status.replace(/_/g, ' ')}
        </span>
      </div>

      {/* Steps track */}
      <div className="flex items-center gap-1 overflow-x-auto py-1 scrollbar-none">
        {STAGES.map((stage, idx) => {
          const isDone = idx < activeIndex;
          const isCurrent = idx === activeIndex;

          return (
            <React.Fragment key={stage.id}>
              <button
                onClick={() => updateProjectStatus(activeProject.id, stage.id)}
                title={`Set stage to ${stage.label}`}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] whitespace-nowrap transition cursor-pointer ${
                  isCurrent
                    ? 'bg-amber-400 text-neutral-950 font-bold shadow-sm shadow-amber-500/20'
                    : isDone
                    ? 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
                    : 'bg-neutral-900/80 text-neutral-500 hover:text-neutral-300'
                }`}
              >
                {isDone ? (
                  <Check className="w-3 h-3 text-emerald-400" />
                ) : isCurrent ? (
                  <Clock className="w-3 h-3 text-neutral-950 animate-pulse" />
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-600" />
                )}
                <span>{stage.short}</span>
              </button>

              {idx < STAGES.length - 1 && (
                <ArrowRight className="w-2.5 h-2.5 text-neutral-700 shrink-0" />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
