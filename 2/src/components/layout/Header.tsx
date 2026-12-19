import React from 'react';
import { useStudio } from '../../context/StudioContext';
import {
  Sparkles,
  FolderKanban,
  Plus,
  ChevronDown,
  Film,
  HardDrive,
} from 'lucide-react';

interface HeaderProps {
  onOpenNewProject: () => void;
  onOpenNewClient: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenNewProject, onOpenNewClient }) => {
  const { user, projects, activeProject, setActiveProjectId } = useStudio();

  return (
    <header className="h-16 border-b border-neutral-800/80 bg-neutral-950/80 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-30">
      {/* Brand & Studio Identity */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-400 to-amber-700 flex items-center justify-center shadow-lg shadow-amber-900/20 text-neutral-950 font-bold">
            <Film className="w-5 h-5 text-neutral-950" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold tracking-wider text-sm text-neutral-100 uppercase" style={{ fontFamily: 'var(--font-display)' }}>
                Wedding Experience Studio
              </span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-medium tracking-wide bg-amber-500/10 text-amber-300 border border-amber-500/20 uppercase">
                Creator
              </span>
            </div>
            <p className="text-[11px] text-neutral-400">Cinematic Memory Engine</p>
          </div>
        </div>

        <div className="h-5 w-[1px] bg-neutral-800 hidden md:block" />

        {/* Project Selector Dropdown */}
        <div className="relative group hidden md:block">
          <label htmlFor="project-select" className="sr-only">Select Active Project</label>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-neutral-900/90 border border-neutral-800 text-xs hover:border-neutral-700 transition cursor-pointer">
            <FolderKanban className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-neutral-400">Project:</span>
            <select
              id="project-select"
              aria-label="Select Active Project"
              value={activeProject?.id || ''}
              onChange={(e) => setActiveProjectId(e.target.value)}
              className="bg-transparent text-neutral-200 font-medium focus:outline-none cursor-pointer pr-4"
            >
              {projects.map((p) => (
                <option key={p.id} value={p.id} className="bg-neutral-900 text-neutral-200">
                  {p.name} ({p.visualStyle})
                </option>
              ))}
            </select>
            <ChevronDown className="w-3 h-3 text-neutral-500 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Action Buttons & Studio Profile */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenNewClient}
          className="px-3 py-1.5 rounded-lg text-xs font-medium text-neutral-300 bg-neutral-900 border border-neutral-800 hover:border-neutral-700 hover:text-white transition flex items-center gap-1.5"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New Client</span>
        </button>

        <button
          onClick={onOpenNewProject}
          className="px-3.5 py-1.5 rounded-lg text-xs font-medium text-neutral-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 transition shadow-sm shadow-amber-500/10 flex items-center gap-1.5 font-medium cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-neutral-950" />
          <span>Create Project</span>
        </button>

        <div className="h-5 w-[1px] bg-neutral-800 hidden sm:block mx-1" />

        {/* User Identity / Role */}
        <div className="flex items-center gap-2.5 pl-1">
          <div className="w-8 h-8 rounded-full bg-neutral-800 border border-neutral-700/60 flex items-center justify-center text-xs font-semibold text-amber-300">
            CD
          </div>
          <div className="hidden lg:block text-left">
            <p className="text-xs font-medium text-neutral-200">{user.name}</p>
            <div className="flex items-center gap-1 text-[10px] text-neutral-500">
              <HardDrive className="w-2.5 h-2.5" />
              <span>Local IDB Storage</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
