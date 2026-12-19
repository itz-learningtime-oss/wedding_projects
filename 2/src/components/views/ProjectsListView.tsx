import React from 'react';
import { useStudio } from '../../context/StudioContext';
import { FolderKanban, Plus, Calendar, MapPin, Film, Sparkles, Check } from 'lucide-react';
import { StudioView } from '../layout/Sidebar';

interface ProjectsListViewProps {
  onOpenNewProject: () => void;
  onNavigate: (view: StudioView) => void;
}

export const ProjectsListView: React.FC<ProjectsListViewProps> = ({
  onOpenNewProject,
  onNavigate,
}) => {
  const { projects, activeProject, setActiveProjectId, clients } = useStudio();

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 bg-neutral-950">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-800/80 pb-6">
        <div>
          <h2 className="text-xl font-bold text-neutral-100" style={{ fontFamily: 'var(--font-display)' }}>
            Studio Wedding Productions
          </h2>
          <p className="text-xs text-neutral-400 mt-1">
            Section 2 Data-Driven Principle: Never hardcode weddings. Manage infinite distinct client projects.
          </p>
        </div>

        <button
          onClick={onOpenNewProject}
          className="px-4 py-2 rounded-lg text-xs font-semibold text-neutral-950 bg-amber-400 hover:bg-amber-300 transition shadow-sm shadow-amber-500/20 flex items-center gap-2 cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>New Wedding Project</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((proj) => {
          const isActive = activeProject?.id === proj.id;
          const client = clients.find((c) => c.id === proj.clientId);

          return (
            <div
              key={proj.id}
              onClick={() => setActiveProjectId(proj.id)}
              className={`bg-neutral-900 rounded-2xl p-5 border transition-all cursor-pointer flex flex-col justify-between shadow-md hover:-translate-y-0.5 ${
                isActive
                  ? 'border-amber-500/80 shadow-amber-500/5 ring-1 ring-amber-500/30'
                  : 'border-neutral-800 hover:border-neutral-700'
              }`}
            >
              <div>
                <div className="flex items-start justify-between mb-3">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-neutral-800 text-neutral-300 border border-neutral-700">
                    {proj.status.replace(/_/g, ' ')}
                  </span>
                  {isActive && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1">
                      <Check className="w-3 h-3 text-amber-400" />
                      <span>Active</span>
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold text-neutral-100" style={{ fontFamily: 'var(--font-display)' }}>
                  {proj.name}
                </h3>
                <p className="text-xs text-amber-400/90 font-medium mt-0.5">
                  Client: {client?.name || 'Unassigned'}
                </p>

                <div className="mt-4 space-y-1.5 text-xs text-neutral-400">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-neutral-500" />
                    <span>{new Date(proj.eventDate).toLocaleDateString()}</span>
                  </div>
                  {proj.location && (
                    <div className="flex items-center gap-2 truncate">
                      <MapPin className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                      <span className="truncate">{proj.location}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-neutral-500" />
                    <span>
                      {proj.visualStyle} Theme • {proj.experiencePreset}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-3 border-t border-neutral-800 flex items-center justify-between">
                <span className="text-[11px] text-neutral-500">
                  {proj.mediaCount?.photos || 0} Photos • {proj.mediaCount?.videos || 0} Videos
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveProjectId(proj.id);
                    onNavigate('media');
                  }}
                  className="px-2.5 py-1 rounded text-xs font-medium text-amber-400 hover:text-amber-300 hover:bg-neutral-800 transition"
                >
                  Open Studio →
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
