import React, { useState, useEffect } from 'react';
import { useStudio } from '../../context/StudioContext';
import { BUILTIN_THEMES } from '../../services/themes/themeRegistry';
import {
  Monitor,
  Tablet,
  Smartphone,
  RotateCcw,
  Volume2,
  VolumeX,
  Maximize2,
  Sparkles,
  Heart,
  ChevronDown,
  Play,
  Film,
  Calendar,
  MapPin,
  ExternalLink,
} from 'lucide-react';

export const ExperiencePreviewView: React.FC = () => {
  const { activeProject, activeMediaAssets } = useStudio();
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [isMuted, setIsMuted] = useState(true);
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);

  const theme = BUILTIN_THEMES[activeProject?.visualStyle || 'Luxury'];

  const photos = activeMediaAssets.filter((a) => a.type === 'photo');
  const videos = activeMediaAssets.filter((a) => a.type === 'video');

  const heroPhoto = photos[0]?.originalUrl || photos[0]?.thumbnailUrl;
  const portraitPhoto = photos[1]?.originalUrl || photos[1]?.thumbnailUrl;
  const highlightVideo = videos[0]?.originalUrl;

  const coupleTitle = activeProject?.coupleNames
    ? `${activeProject.coupleNames.partner1} & ${activeProject.coupleNames.partner2}`
    : activeProject?.name || 'A Wedding Odyssey';

  const previewWidthClass =
    deviceMode === 'mobile'
      ? 'w-[375px] h-[720px] rounded-[40px] border-[10px] border-neutral-800'
      : deviceMode === 'tablet'
      ? 'w-[768px] h-[800px] rounded-[28px] border-[8px] border-neutral-800'
      : 'w-full h-full rounded-xl border border-neutral-800';

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-neutral-950">
      {/* Top Controls Toolbar */}
      <div className="border-b border-neutral-800 bg-neutral-900/60 px-6 py-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-neutral-300 uppercase tracking-wider">
            Live Preview Simulator
          </span>
          <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            Render Mode: Hybrid DOM/WebGL
          </span>
        </div>

        {/* Device Modes */}
        <div className="flex items-center gap-1 bg-neutral-950 p-1 rounded-lg border border-neutral-800 text-xs">
          <button
            onClick={() => setDeviceMode('desktop')}
            className={`px-2.5 py-1 rounded flex items-center gap-1.5 transition ${
              deviceMode === 'desktop' ? 'bg-neutral-800 text-amber-400 font-semibold' : 'text-neutral-400 hover:text-white'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>Desktop</span>
          </button>
          <button
            onClick={() => setDeviceMode('tablet')}
            className={`px-2.5 py-1 rounded flex items-center gap-1.5 transition ${
              deviceMode === 'tablet' ? 'bg-neutral-800 text-amber-400 font-semibold' : 'text-neutral-400 hover:text-white'
            }`}
          >
            <Tablet className="w-3.5 h-3.5" />
            <span>Tablet</span>
          </button>
          <button
            onClick={() => setDeviceMode('mobile')}
            className={`px-2.5 py-1 rounded flex items-center gap-1.5 transition ${
              deviceMode === 'mobile' ? 'bg-neutral-800 text-amber-400 font-semibold' : 'text-neutral-400 hover:text-white'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Mobile</span>
          </button>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="p-2 rounded-lg bg-neutral-800 text-neutral-300 hover:text-white transition"
            title={isMuted ? 'Unmute Audio Score' : 'Mute Audio Score'}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-neutral-500" /> : <Volume2 className="w-4 h-4 text-amber-400" />}
          </button>
          <button
            onClick={() => setActiveChapterIndex(0)}
            className="p-2 rounded-lg bg-neutral-800 text-neutral-300 hover:text-white transition"
            title="Restart Experience"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Simulator Viewport Container */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8 flex items-center justify-center bg-neutral-950/90">
        <div
          className={`${previewWidthClass} bg-neutral-950 shadow-2xl transition-all duration-300 overflow-y-auto relative flex flex-col`}
          style={{
            backgroundColor: theme.colors.background,
            color: theme.colors.textPrimary,
          }}
        >
          {/* EXPERIENCE HERO SCENE (CinematicHero) */}
          <div className="relative min-h-[500px] md:min-h-[620px] flex flex-col justify-end p-8 md:p-14 overflow-hidden">
            {heroPhoto ? (
              <img
                src={heroPhoto}
                alt="Wedding Hero"
                className="absolute inset-0 w-full h-full object-cover brightness-[0.65] contrast-[1.1] scale-105 transition-transform duration-10000 hover:scale-110"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-900 to-amber-950/30" />
            )}

            {/* Atmospheric overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

            <div className="relative z-10 space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold tracking-widest uppercase">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>The Cinematic Memory</span>
              </div>

              <h1
                className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-none text-white drop-shadow-md"
                style={{ fontFamily: theme.typography.headingFont }}
              >
                {coupleTitle}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-neutral-300 pt-2">
                {activeProject?.eventDate && (
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-amber-400" />
                    <span>{new Date(activeProject.eventDate).toLocaleDateString(undefined, { dateStyle: 'long' })}</span>
                  </span>
                )}
                {activeProject?.location && (
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    <span>{activeProject.location}</span>
                  </span>
                )}
              </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-4 right-8 flex items-center gap-1.5 text-xs text-white/60 animate-bounce">
              <span>Scroll to begin journey</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* CHAPTER 1: THE PROLOGUE & INTIMATE MOMENTS (Tactile Stack & Portrait) */}
          <section className="py-16 px-6 md:px-14 border-t border-white/10 space-y-10">
            <div className="max-w-xl mx-auto text-center space-y-2">
              <span className="text-xs uppercase font-semibold tracking-widest text-amber-400">
                Chapter I
              </span>
              <h2
                className="text-2xl sm:text-4xl font-bold tracking-tight"
                style={{ fontFamily: theme.typography.headingFont }}
              >
                The Sacred Anticipation
              </h2>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                Quiet breaths, morning light upon heirloom lace, and the tender vows spoken with reverence.
              </p>
            </div>

            {photos.length > 1 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center max-w-4xl mx-auto">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl border border-white/10 relative group">
                  <img
                    src={portraitPhoto || heroPhoto}
                    alt="Intimate Portrait"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-6 flex flex-col justify-end">
                    <p className="text-sm font-serif italic text-amber-200">
                      "In your eyes, I found the home I had sought across all horizons."
                    </p>
                  </div>
                </div>

                <div className="space-y-6 text-sm text-neutral-300 leading-relaxed font-light">
                  <p>
                    Every love story possesses an unrepeatable cadence. As the sun crested over the venue,
                    generations gathered to witness two souls unite under an arch of eternal promise.
                  </p>
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    {photos.slice(2, 4).map((p) => (
                      <div key={p.id} className="aspect-square rounded-xl overflow-hidden border border-white/10 shadow-lg">
                        <img src={p.thumbnailUrl || p.originalUrl} alt={p.metadata.fileName} className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-8 text-center text-xs text-neutral-500 border border-dashed border-white/10 rounded-xl">
                Upload more photographs in the Media Library to populate interactive chapter mosaics.
              </div>
            )}
          </section>

          {/* CHAPTER 2: SIGNATURE PHOTO-TO-VIDEO TRANSITION (Section 27) */}
          {highlightVideo && (
            <section className="py-16 px-6 md:px-14 bg-black/40 border-t border-white/10 space-y-6">
              <div className="max-w-xl mx-auto text-center space-y-2">
                <span className="text-xs uppercase font-semibold tracking-widest text-amber-400 flex items-center justify-center gap-1.5">
                  <Film className="w-3.5 h-3.5" />
                  <span>Signature Awakening Moment</span>
                </span>
                <h2
                  className="text-2xl sm:text-3xl font-bold tracking-tight"
                  style={{ fontFamily: theme.typography.headingFont }}
                >
                  The First Dance
                </h2>
                <p className="text-xs text-neutral-400">
                  Section 27: The still memory awakens into fluid motion as sound and light crescendo.
                </p>
              </div>

              <div className="max-w-3xl mx-auto aspect-video rounded-2xl overflow-hidden border border-amber-500/30 shadow-2xl relative bg-black">
                <video
                  src={highlightVideo}
                  controls
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
            </section>
          )}

          {/* CHAPTER 3: CELEBRATION GALLERY */}
          <section className="py-16 px-6 md:px-14 border-t border-white/10 space-y-8">
            <div className="max-w-xl mx-auto text-center space-y-1">
              <span className="text-xs uppercase font-semibold tracking-widest text-amber-400">
                Chapter III
              </span>
              <h2
                className="text-2xl sm:text-3xl font-bold tracking-tight"
                style={{ fontFamily: theme.typography.headingFont }}
              >
                The Euphoric Gathering
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-w-5xl mx-auto">
              {photos.slice(0, 8).map((photo, i) => (
                <div
                  key={photo.id}
                  className="aspect-square rounded-xl overflow-hidden border border-white/10 group relative shadow-md"
                >
                  <img
                    src={photo.thumbnailUrl || photo.originalUrl}
                    alt="Celebration memory"
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-end p-3">
                    <span className="text-[10px] text-white font-mono">{photo.metadata.fileName}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* CLOSING MEMORY */}
          <footer className="py-16 px-6 text-center border-t border-white/10 space-y-4">
            <Heart className="w-6 h-6 text-rose-400 mx-auto" />
            <p className="text-xs tracking-widest uppercase text-neutral-400">
              Forever & Always
            </p>
            <p className="text-base font-serif italic text-neutral-300">
              {coupleTitle}
            </p>
            <p className="text-[10px] text-neutral-500 pt-6">
              Generated by Wedding Experience Studio • Private Client Edition
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
};
