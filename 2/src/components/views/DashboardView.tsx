import React from 'react';
import { useStudio } from '../../context/StudioContext';
import {
  Film,
  Camera,
  HardDrive,
  Users,
  FolderKanban,
  Sparkles,
  Calendar,
  MapPin,
  Heart,
  Sliders,
  Play,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { StudioView } from '../layout/Sidebar';

interface DashboardViewProps {
  onNavigate: (view: StudioView) => void;
  onOpenNewProject: () => void;
  onOpenNewClient: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  onNavigate,
  onOpenNewProject,
  onOpenNewClient,
}) => {
  const { activeProject, activeMediaAssets, projects, clients } = useStudio();

  const totalPhotos = activeMediaAssets.filter((a) => a.type === 'photo').length;
  const totalVideos = activeMediaAssets.filter((a) => a.type === 'video').length;
  const totalBytes = activeMediaAssets.reduce((acc, curr) => acc + curr.metadata.fileSize, 0);

  const formatStorage = (bytes: number) => {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 bg-neutral-950">
      {/* Welcome Banner (Section 62) */}
      <div className="relative rounded-2xl bg-gradient-to-r from-neutral-900 via-neutral-900 to-amber-950/40 border border-neutral-800 p-6 md:p-8 overflow-hidden shadow-xl">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/20 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Creative Production Platform</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-neutral-100 tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
            Welcome to Wedding Experience Studio
          </h1>
          <p className="text-sm text-neutral-400 mt-2 leading-relaxed">
            Turn thousands of raw client wedding photographs and videos into a private, high-fidelity cinematic digital story. AI organizes memories; you direct the experience.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigate('media')}
              className="px-4 py-2 rounded-lg text-xs font-semibold text-neutral-950 bg-amber-400 hover:bg-amber-300 transition shadow-md shadow-amber-500/20 flex items-center gap-2 cursor-pointer"
            >
              <Camera className="w-4 h-4" />
              <span>Import Project Media</span>
            </button>
            <button
              onClick={() => onNavigate('preview')}
              className="px-4 py-2 rounded-lg text-xs font-semibold text-neutral-200 bg-neutral-800 hover:bg-neutral-700 transition flex items-center gap-2 cursor-pointer"
            >
              <Play className="w-4 h-4 text-amber-400" />
              <span>Launch Experience Preview</span>
            </button>
          </div>
        </div>

        {/* Ambient subtle glow */}
        <div className="absolute right-0 top-0 bottom-0 w-80 bg-gradient-to-l from-amber-500/10 to-transparent pointer-events-none" />
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-neutral-900/70 border border-neutral-800">
          <div className="flex items-center justify-between text-neutral-400 mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Active Project</span>
            <FolderKanban className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-lg font-bold text-neutral-100 truncate">{activeProject?.name || 'None'}</p>
          <p className="text-[11px] text-amber-400/90 mt-1 font-medium">{activeProject?.type} • {activeProject?.visualStyle}</p>
        </div>

        <div className="p-4 rounded-xl bg-neutral-900/70 border border-neutral-800">
          <div className="flex items-center justify-between text-neutral-400 mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Ingested Media</span>
            <Camera className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-lg font-bold text-neutral-100">{activeMediaAssets.length} Assets</p>
          <p className="text-[11px] text-neutral-400 mt-1">{totalPhotos} Photos • {totalVideos} Videos</p>
        </div>

        <div className="p-4 rounded-xl bg-neutral-900/70 border border-neutral-800">
          <div className="flex items-center justify-between text-neutral-400 mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Local Storage</span>
            <HardDrive className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-lg font-bold text-neutral-100">{formatStorage(totalBytes)}</p>
          <p className="text-[11px] text-emerald-400 mt-1 font-medium">Persisted in IndexedDB</p>
        </div>

        <div className="p-4 rounded-xl bg-neutral-900/70 border border-neutral-800">
          <div className="flex items-center justify-between text-neutral-400 mb-2">
            <span className="text-xs font-medium uppercase tracking-wider">Registered Clients</span>
            <Users className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-lg font-bold text-neutral-100">{clients.length} Clients</p>
          <p className="text-[11px] text-neutral-400 mt-1">{projects.length} Total Projects</p>
        </div>
      </div>

      {/* Active Project Dossier */}
      {activeProject && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Event Profile */}
          <div className="lg:col-span-2 space-y-6">
            <div className="p-6 rounded-2xl bg-neutral-900/60 border border-neutral-800 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-semibold text-amber-400 uppercase tracking-wider">
                    Current Production
                  </span>
                  <h2 className="text-xl font-bold text-neutral-100 mt-0.5" style={{ fontFamily: 'var(--font-display)' }}>
                    {activeProject.name}
                  </h2>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-neutral-800 text-neutral-300 border border-neutral-700">
                  {activeProject.status.replace(/_/g, ' ')}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                {activeProject.coupleNames && (
                  <div className="flex items-center gap-2 text-neutral-300 p-2.5 rounded-lg bg-neutral-950 border border-neutral-800/80">
                    <Heart className="w-4 h-4 text-rose-400 shrink-0" />
                    <span>
                      {activeProject.coupleNames.partner1} & {activeProject.coupleNames.partner2}
                    </span>
                  </div>
                )}
                <div className="flex items-center gap-2 text-neutral-300 p-2.5 rounded-lg bg-neutral-950 border border-neutral-800/80">
                  <Calendar className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{new Date(activeProject.eventDate).toLocaleDateString(undefined, { dateStyle: 'long' })}</span>
                </div>
                {activeProject.location && (
                  <div className="flex items-center gap-2 text-neutral-300 p-2.5 rounded-lg bg-neutral-950 border border-neutral-800/80 sm:col-span-2">
                    <MapPin className="w-4 h-4 text-sky-400 shrink-0" />
                    <span>{activeProject.location}</span>
                  </div>
                )}
              </div>

              {activeProject.additionalInfo && (
                <div className="p-3 rounded-lg bg-neutral-950/60 border border-neutral-800/60 text-xs text-neutral-400 leading-relaxed">
                  <span className="text-neutral-300 font-medium">Creative Notes: </span>
                  {activeProject.additionalInfo}
                </div>
              )}

              {/* Next Steps Prompt */}
              <div className="pt-2 border-t border-neutral-800/80 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-neutral-400">
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                  <span>
                    {activeMediaAssets.length === 0
                      ? 'Action needed: Ingest client photographs and video to begin AI understanding.'
                      : 'Media assets ready. Proceed to Story Director or Experience Preview.'}
                  </span>
                </div>
                <button
                  onClick={() => onNavigate(activeMediaAssets.length === 0 ? 'media' : 'preview')}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 transition flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{activeMediaAssets.length === 0 ? 'Go to Uploader' : 'Launch Preview'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Media Reel Snippet */}
            <div className="p-6 rounded-2xl bg-neutral-900/60 border border-neutral-800">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-neutral-200 uppercase tracking-wider">
                  Ingested Memories Preview
                </h3>
                <button
                  onClick={() => onNavigate('media')}
                  className="text-xs text-amber-400 hover:text-amber-300 font-medium flex items-center gap-1"
                >
                  <span>Open Full Gallery ({activeMediaAssets.length})</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              {activeMediaAssets.length === 0 ? (
                <div className="p-8 text-center border border-dashed border-neutral-800 rounded-xl">
                  <Camera className="w-8 h-8 text-neutral-600 mx-auto mb-2" />
                  <p className="text-xs text-neutral-400">No media uploaded to this project yet.</p>
                  <button
                    onClick={() => onNavigate('media')}
                    className="mt-3 px-4 py-1.5 rounded-lg text-xs font-semibold bg-amber-400 text-neutral-950 hover:bg-amber-300 transition"
                  >
                    Upload Media Now
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                  {activeMediaAssets.slice(0, 6).map((a) => (
                    <div
                      key={a.id}
                      onClick={() => onNavigate('media')}
                      className="aspect-square rounded-lg overflow-hidden bg-neutral-950 border border-neutral-800 relative group cursor-pointer"
                    >
                      <img
                        src={a.thumbnailUrl || a.originalUrl}
                        alt={a.metadata.fileName}
                        className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                      />
                      {a.type === 'video' && (
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                          <Play className="w-4 h-4 text-white" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Creative Director Controls (Section 36) */}
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-neutral-900/60 border border-neutral-800 space-y-4">
              <div className="flex items-center gap-2 text-neutral-200">
                <Sliders className="w-4 h-4 text-amber-400" />
                <h3 className="text-sm font-semibold uppercase tracking-wider">
                  Creative Director Controls
                </h3>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Section 36 parameters governing camera velocity, spatial density, and emotional pacing:
              </p>

              <div className="space-y-3.5 pt-2">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-neutral-400">Cinematic Intensity</span>
                    <span className="font-mono text-amber-400 font-semibold">
                      {activeProject.creatorControls.cinematicIntensity}%
                    </span>
                  </div>
                  <div className="w-full bg-neutral-800 rounded-full h-1.5">
                    <div
                      className="bg-amber-400 h-full rounded-full"
                      style={{ width: `${activeProject.creatorControls.cinematicIntensity}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-neutral-400">3D Spatial Immersion</span>
                    <span className="font-mono text-amber-400 font-semibold">
                      {activeProject.creatorControls.threeDIntensity}%
                    </span>
                  </div>
                  <div className="w-full bg-neutral-800 rounded-full h-1.5">
                    <div
                      className="bg-amber-400 h-full rounded-full"
                      style={{ width: `${activeProject.creatorControls.threeDIntensity}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-neutral-400">Emotional Pacing</span>
                    <span className="font-mono text-amber-400 font-semibold">
                      {activeProject.creatorControls.emotionalPacing}%
                    </span>
                  </div>
                  <div className="w-full bg-neutral-800 rounded-full h-1.5">
                    <div
                      className="bg-amber-400 h-full rounded-full"
                      style={{ width: `${activeProject.creatorControls.emotionalPacing}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-neutral-400">Luxury Tier Treatment</span>
                    <span className="font-mono text-amber-400 font-semibold">
                      {activeProject.creatorControls.luxuryLevel}%
                    </span>
                  </div>
                  <div className="w-full bg-neutral-800 rounded-full h-1.5">
                    <div
                      className="bg-amber-400 h-full rounded-full"
                      style={{ width: `${activeProject.creatorControls.luxuryLevel}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-neutral-800 flex items-center justify-between text-xs">
                <span className="text-neutral-500">Visual Archetype:</span>
                <span className="font-semibold text-neutral-200 px-2 py-0.5 rounded bg-neutral-950 border border-neutral-800">
                  {activeProject.visualStyle}
                </span>
              </div>
            </div>

            {/* Quality Assurance Card */}
            <div className="p-6 rounded-2xl bg-neutral-900/60 border border-neutral-800 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <h3 className="text-sm font-semibold text-neutral-200">System Readiness</h3>
                </div>
                <span className="text-xs font-bold font-mono text-emerald-400">100%</span>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed">
                IndexedDB persistence active. Fast browser canvas decoding and video seeking operational.
              </p>
              <button
                onClick={() => onNavigate('qa')}
                className="w-full py-2 rounded-lg text-xs font-medium text-neutral-300 bg-neutral-950 border border-neutral-800 hover:border-neutral-700 transition"
              >
                Run Quality Assurance Audit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
