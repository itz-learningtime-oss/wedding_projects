import React from 'react';
import {
  LayoutDashboard,
  Users,
  FolderKanban,
  Images,
  Sparkles,
  BookOpen,
  Film,
  Palette,
  Eye,
  ShieldCheck,
  Settings,
  Flame,
} from 'lucide-react';

export type StudioView =
  | 'dashboard'
  | 'clients'
  | 'projects'
  | 'media'
  | 'ai_analysis'
  | 'story'
  | 'scenes'
  | 'themes'
  | 'preview'
  | 'qa'
  | 'settings';

interface SidebarProps {
  currentView: StudioView;
  onSelectView: (view: StudioView) => void;
  mediaCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onSelectView, mediaCount }) => {
  const navItems: {
    id: StudioView;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: string | number;
    isKeyStage?: boolean;
    statusText?: string;
  }[] = [
    { id: 'dashboard', label: 'Studio Dashboard', icon: LayoutDashboard },
    { id: 'clients', label: 'Clients', icon: Users },
    { id: 'projects', label: 'Projects', icon: FolderKanban },
    { id: 'media', label: 'Media Library', icon: Images, badge: mediaCount > 0 ? mediaCount : undefined, isKeyStage: true },
    { id: 'ai_analysis', label: 'AI Intelligence', icon: Sparkles, statusText: 'Ready' },
    { id: 'story', label: 'Story Director', icon: BookOpen, isKeyStage: true },
    { id: 'scenes', label: 'Scene Studio', icon: Film },
    { id: 'themes', label: 'Themes & Style', icon: Palette },
    { id: 'preview', label: 'Experience Preview', icon: Eye, isKeyStage: true },
    { id: 'qa', label: 'QA Engine', icon: ShieldCheck },
    { id: 'settings', label: 'Project Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 border-r border-neutral-800/70 bg-neutral-950 flex flex-col justify-between py-5 shrink-0 select-none">
      <div>
        <div className="px-5 pb-4 mb-2 border-b border-neutral-900">
          <p className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider">
            Production Pipeline
          </p>
          <div className="mt-1 flex items-center gap-1.5 text-xs text-amber-400/90 font-medium">
            <Flame className="w-3.5 h-3.5" />
            <span>Milestone 1 Active</span>
          </div>
        </div>

        <nav className="space-y-1 px-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;

            return (
              <button
                key={item.id}
                onClick={() => onSelectView(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-medium transition-all group ${
                  isActive
                    ? 'bg-neutral-900 text-amber-400 shadow-sm border border-neutral-800'
                    : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 transition-colors ${
                      isActive ? 'text-amber-400' : 'text-neutral-400 group-hover:text-neutral-300'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  {item.badge !== undefined && (
                    <span className="px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-neutral-800 text-neutral-300 border border-neutral-700">
                      {item.badge}
                    </span>
                  )}
                  {item.statusText && (
                    <span className="text-[9px] px-1.5 py-0.5 rounded text-neutral-400 bg-neutral-900 border border-neutral-800">
                      {item.statusText}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Production Footnote */}
      <div className="px-5 pt-4 border-t border-neutral-900 text-[11px] text-neutral-400">
        <p className="font-semibold text-neutral-400">Wedding Experience Studio</p>
        <p className="text-[10px] text-neutral-400 mt-0.5">Automated Cinema Generator</p>
        <div className="mt-2.5 p-2 rounded bg-neutral-900/80 border border-neutral-800/80 text-[10px] text-neutral-400">
          <span className="text-amber-400/90 font-medium">Core Rule:</span> Raw memories in, cinematic experience out.
        </div>
      </div>
    </aside>
  );
};
