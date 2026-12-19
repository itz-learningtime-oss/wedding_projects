import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  BookOpen,
  Sparkles,
  Layers,
  Heart,
  Eye,
} from 'lucide-react';
import { AlbumSpread, PrintOrderSpec, PhotoItem } from '../../types';

interface InteractiveBookShowcaseProps {
  spreads: AlbumSpread[];
  printSpec: PrintOrderSpec;
  onSelectPhoto: (photo: PhotoItem) => void;
}

export const InteractiveBookShowcase: React.FC<InteractiveBookShowcaseProps> = ({
  spreads,
  printSpec,
  onSelectPhoto,
}) => {
  const [currentSpreadIndex, setCurrentSpreadIndex] = useState(0);
  const [paperTexture, setPaperTexture] = useState<'cotton' | 'lustre'>('cotton');
  const [isFullscreen, setIsFullscreen] = useState(false);

  const activeSpread = spreads[currentSpreadIndex] || spreads[0];
  const isCover = activeSpread.spreadType === 'cover';

  const nextSpread = () => {
    if (currentSpreadIndex < spreads.length - 1) {
      setCurrentSpreadIndex((prev) => prev + 1);
    }
  };

  const prevSpread = () => {
    if (currentSpreadIndex > 0) {
      setCurrentSpreadIndex((prev) => prev - 1);
    }
  };

  return (
    <div
      className={`transition-all duration-300 ${
        isFullscreen
          ? 'fixed inset-0 z-50 bg-neutral-950 text-white p-4 sm:p-8 flex flex-col justify-between'
          : 'relative bg-neutral-900/95 text-neutral-100 rounded-3xl p-4 sm:p-8 border border-neutral-800 shadow-2xl overflow-hidden'
      }`}
    >
      {/* Top Controls Bar */}
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-neutral-800/80 mb-6 text-xs">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <BookOpen className="w-4 h-4" />
          </div>
          <div>
            <div className="font-serif-luxury text-base sm:text-lg text-white font-medium">
              Fine-Art Layflat Heirloom Showcase
            </div>
            <div className="text-[11px] text-neutral-400">
              Spread {currentSpreadIndex + 1} of {spreads.length} · {activeSpread.chapterTitle || 'Spreads View'}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Paper Texture toggle */}
          <div className="hidden sm:flex items-center gap-1 bg-neutral-800/80 p-1 rounded-full border border-neutral-700">
            <button
              onClick={() => setPaperTexture('cotton')}
              className={`px-3 py-1 rounded-full text-[11px] font-medium transition ${
                paperTexture === 'cotton'
                  ? 'bg-neutral-700 text-amber-300 font-semibold'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              Cotton Rag 310gsm
            </button>
            <button
              onClick={() => setPaperTexture('lustre')}
              className={`px-3 py-1 rounded-full text-[11px] font-medium transition ${
                paperTexture === 'lustre'
                  ? 'bg-neutral-700 text-amber-300 font-semibold'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              Crystal Lustre
            </button>
          </div>

          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white transition"
            title="Toggle Fullscreen Showcase"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Main Book Spread Visual Container */}
      <div className="relative flex items-center justify-center min-h-[420px] sm:min-h-[520px] my-auto">
        {/* Navigation arrow Left */}
        <button
          onClick={prevSpread}
          disabled={currentSpreadIndex === 0}
          className="absolute left-1 sm:left-4 z-20 p-3 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-md text-white disabled:opacity-30 disabled:pointer-events-none transition border border-white/10 shadow-lg"
          title="Previous Spread"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* The 3D Book Layout Container */}
        <div
          className={`relative w-full max-w-4xl aspect-[16/10] sm:aspect-[16/9] rounded-2xl shadow-2xl flex overflow-hidden border border-neutral-700/60 transition-all ${
            paperTexture === 'cotton' ? 'bg-[#FAF8F5]' : 'bg-[#FCFCFC]'
          }`}
          style={{
            perspective: '1200px',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7), inset 0 0 100px rgba(0, 0, 0, 0.03)',
          }}
        >
          {/* Subtle center spine fold shadow for realistic layflat gutter */}
          <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-10 bg-gradient-to-r from-black/15 via-black/25 to-black/15 z-10 pointer-events-none" />

          {/* COVER SPREAD VIEW */}
          {isCover ? (
            <div
              className="w-full h-full flex flex-col items-center justify-center text-center p-8 sm:p-12 relative"
              style={{
                backgroundColor: printSpec.coverColor || '#3C4039',
                backgroundImage: `radial-gradient(circle at 50% 40%, rgba(255,255,255,0.06), transparent 80%)`,
              }}
            >
              {/* Foil Debossed Text on Book Cover */}
              <div
                className="max-w-md p-8 rounded-2xl border border-amber-400/30 shadow-inner flex flex-col items-center justify-center"
                style={{
                  background: 'rgba(0, 0, 0, 0.25)',
                  boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.6)',
                }}
              >
                <div className="text-[10px] tracking-[0.3em] uppercase text-amber-300/80 mb-3 font-medium">
                  {printSpec.coverMaterial} · {printSpec.size} Layflat
                </div>

                <h2
                  className="text-3xl sm:text-5xl font-serif-luxury tracking-widest uppercase mb-4"
                  style={{
                    color: '#F3E5AB',
                    textShadow: '0 1px 2px rgba(0,0,0,0.8), 0 0 8px rgba(212, 175, 55, 0.5)',
                  }}
                >
                  {printSpec.debossedTitle}
                </h2>

                <div className="w-12 h-0.5 bg-amber-400/60 my-2" />

                <div
                  className="text-xs sm:text-sm tracking-[0.25em] font-serif-luxury uppercase text-amber-200/90"
                  style={{ textShadow: '0 1px 2px rgba(0,0,0,0.6)' }}
                >
                  {printSpec.debossedSubtitle}
                </div>

                <div className="mt-8 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-[10px] text-amber-300 font-medium">
                  <Sparkles className="w-3 h-3 text-amber-400" />
                  <span>Stamping: {printSpec.foilStamping}</span>
                </div>
              </div>

              {/* Cover Preview helper note */}
              <div className="absolute bottom-4 text-[11px] text-neutral-400">
                Click right arrow to open and view interior album spreads
              </div>
            </div>
          ) : (
            /* INTERIOR LAYFLAT SPREAD */
            <div className="w-full h-full flex text-neutral-900">
              {/* LEFT PAGE */}
              <div className="w-1/2 h-full p-6 sm:p-10 flex flex-col justify-between border-r border-neutral-300/40 relative">
                {activeSpread.leftPhoto ? (
                  <div
                    onClick={() => onSelectPhoto(activeSpread.leftPhoto!)}
                    className="relative w-full h-full rounded-xl overflow-hidden shadow-xs cursor-pointer group bg-neutral-200"
                  >
                    <img
                      src={activeSpread.leftPhoto.url}
                      alt={activeSpread.leftPhoto.narrativeCaption}
                      className="w-full h-full object-cover group-hover:scale-103 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                      <div className="px-3 py-1.5 rounded-full bg-white/90 text-neutral-900 text-xs font-medium flex items-center gap-1.5 shadow-md">
                        <Eye className="w-3.5 h-3.5" />
                        Inspect Details
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-full flex flex-col justify-center px-4">
                    <div className="text-xs tracking-widest uppercase font-semibold text-rose-800/80 mb-3">
                      {activeSpread.chapterTitle}
                    </div>
                    <div className="text-2xl sm:text-3xl font-serif-luxury italic leading-relaxed text-neutral-800">
                      {activeSpread.editorialText || activeSpread.quote}
                    </div>
                  </div>
                )}

                <div className="absolute bottom-2 left-6 text-[10px] text-neutral-400 font-serif-luxury">
                  Page {activeSpread.pageNumber}
                </div>
              </div>

              {/* RIGHT PAGE */}
              <div className="w-1/2 h-full p-6 sm:p-10 flex flex-col justify-between relative">
                {activeSpread.rightPhoto ? (
                  <div
                    onClick={() => onSelectPhoto(activeSpread.rightPhoto!)}
                    className="relative w-full h-full rounded-xl overflow-hidden shadow-xs cursor-pointer group bg-neutral-200"
                  >
                    <img
                      src={activeSpread.rightPhoto.url}
                      alt={activeSpread.rightPhoto.narrativeCaption}
                      className="w-full h-full object-cover group-hover:scale-103 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                      <div className="px-3 py-1.5 rounded-full bg-white/90 text-neutral-900 text-xs font-medium flex items-center gap-1.5 shadow-md">
                        <Eye className="w-3.5 h-3.5" />
                        Inspect Details
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-full flex flex-col justify-center px-4">
                    <div className="text-xs tracking-widest uppercase font-semibold text-rose-800/80 mb-3">
                      {activeSpread.chapterTitle}
                    </div>
                    <p className="text-sm sm:text-base text-neutral-700 leading-relaxed font-serif-luxury">
                      {activeSpread.editorialText}
                    </p>
                  </div>
                )}

                <div className="absolute bottom-2 right-6 text-[10px] text-neutral-400 font-serif-luxury">
                  Page {activeSpread.pageNumber + 1}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Navigation arrow Right */}
        <button
          onClick={nextSpread}
          disabled={currentSpreadIndex === spreads.length - 1}
          className="absolute right-1 sm:right-4 z-20 p-3 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-md text-white disabled:opacity-30 disabled:pointer-events-none transition border border-white/10 shadow-lg"
          title="Next Spread"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Bottom Spread Carousel Thumbnails */}
      <div className="pt-4 border-t border-neutral-800/80 flex items-center justify-center gap-2 overflow-x-auto py-2">
        {spreads.map((s, idx) => (
          <button
            key={s.id}
            onClick={() => setCurrentSpreadIndex(idx)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition shrink-0 flex items-center gap-1.5 ${
              currentSpreadIndex === idx
                ? 'bg-amber-400/20 border-amber-400/60 text-amber-300 font-semibold shadow-xs'
                : 'bg-neutral-800/60 border-neutral-700/60 text-neutral-400 hover:text-neutral-200'
            }`}
          >
            <span>{idx === 0 ? 'Cover' : `Spread ${idx}`}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
