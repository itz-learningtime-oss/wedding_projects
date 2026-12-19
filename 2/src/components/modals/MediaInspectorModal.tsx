import React, { useState } from 'react';
import { useStudio } from '../../context/StudioContext';
import {
  X,
  Film,
  Camera,
  Calendar,
  Layers,
  Sparkles,
  Info,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Play,
  Pause,
  Maximize2,
} from 'lucide-react';

export const MediaInspectorModal: React.FC = () => {
  const { selectedAsset, setSelectedAsset, deleteMediaAsset } = useStudio();
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoRef, setVideoRef] = useState<HTMLVideoElement | null>(null);

  if (!selectedAsset) return null;

  const { metadata, semanticAnalysis, qualityScore, qualityTier, type } = selectedAsset;

  const handleTogglePlay = () => {
    if (!videoRef) return;
    if (videoRef.paused) {
      videoRef.play();
      setIsPlaying(true);
    } else {
      videoRef.pause();
      setIsPlaying(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm(`Permanently delete "${metadata.fileName}" from this project?`)) {
      await deleteMediaAsset(selectedAsset.id);
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl w-full max-w-5xl shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[92vh]">
        {/* Left Side: Media Preview Canvas */}
        <div className="flex-1 bg-black/95 relative flex items-center justify-center overflow-hidden min-h-[320px] md:min-h-[500px]">
          {type === 'video' ? (
            <div className="relative w-full h-full flex items-center justify-center group">
              <video
                ref={(ref) => setVideoRef(ref)}
                src={selectedAsset.originalUrl}
                poster={selectedAsset.thumbnailUrl}
                controls
                playsInline
                className="max-h-[85vh] max-w-full object-contain"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
              />
              {!isPlaying && (
                <button
                  onClick={handleTogglePlay}
                  className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-black/60 hover:bg-amber-500 hover:text-neutral-950 text-white flex items-center justify-center backdrop-blur-sm border border-white/20 transition shadow-2xl cursor-pointer"
                >
                  <Play className="w-8 h-8 ml-1" />
                </button>
              )}
            </div>
          ) : (
            <div className="w-full h-full flex items-center justify-center p-4">
              <img
                src={selectedAsset.originalUrl || selectedAsset.thumbnailUrl}
                alt={metadata.fileName}
                className="max-h-[85vh] max-w-full object-contain rounded shadow-2xl"
              />
            </div>
          )}

          {/* Top floating badge */}
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-black/70 backdrop-blur-md text-neutral-200 border border-neutral-700/60 flex items-center gap-1.5">
              {type === 'video' ? <Film className="w-3.5 h-3.5 text-amber-400" /> : <Camera className="w-3.5 h-3.5 text-amber-400" />}
              <span className="uppercase tracking-wider text-[10px]">{type}</span>
            </span>

            {metadata.resolutionLabel && (
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                {metadata.resolutionLabel}
              </span>
            )}
          </div>
        </div>

        {/* Right Side: Technical EXIF & Semantic Intelligence */}
        <div className="w-full md:w-96 border-t md:border-t-0 md:border-l border-neutral-800 bg-neutral-900 flex flex-col justify-between overflow-y-auto">
          {/* Header */}
          <div className="p-5 border-b border-neutral-800 flex items-center justify-between sticky top-0 bg-neutral-900 z-10">
            <div className="truncate pr-2">
              <h3 className="text-sm font-semibold text-neutral-100 truncate" title={metadata.fileName}>
                {metadata.fileName}
              </h3>
              <p className="text-xs text-neutral-400 mt-0.5">Asset ID: {selectedAsset.id.substring(0, 16)}...</p>
            </div>
            <button
              onClick={() => setSelectedAsset(null)}
              className="p-1 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Inspector Body */}
          <div className="p-5 space-y-5 flex-1">
            {/* Quality Tier Banner */}
            <div className="p-3.5 rounded-xl bg-neutral-950 border border-neutral-800 flex items-center justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-neutral-400 font-semibold">
                  Quality Ranking
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span
                    className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                      qualityTier === 'Recommended'
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : qualityTier === 'Usable'
                        ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                        : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                    }`}
                  >
                    {qualityTier}
                  </span>
                  <span className="text-xs text-neutral-300 font-mono font-semibold">
                    {qualityScore}/100
                  </span>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[10px] text-neutral-400">Composition</span>
                <p className="text-xs font-mono text-neutral-200">{selectedAsset.compositionScore || 85}%</p>
              </div>
            </div>

            {/* AI Selection Explanation (Section 45) */}
            {semanticAnalysis?.whyRecommended && (
              <div className="p-3.5 rounded-xl bg-amber-500/5 border border-amber-500/20 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-300">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Why Selected by AI?</span>
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  {semanticAnalysis.whyRecommended}
                </p>
              </div>
            )}

            {/* Technical EXIF Table */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5" />
                <span>Technical Specifications</span>
              </h4>

              <div className="bg-neutral-950 rounded-xl p-3 border border-neutral-800 space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-neutral-900">
                  <span className="text-neutral-500">Dimensions</span>
                  <span className="font-mono text-neutral-200">
                    {metadata.width} × {metadata.height} px
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-neutral-900">
                  <span className="text-neutral-500">Aspect Ratio</span>
                  <span className="font-mono text-neutral-200">
                    {metadata.aspectRatio} ({metadata.orientation})
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-neutral-900">
                  <span className="text-neutral-500">File Size</span>
                  <span className="font-mono text-neutral-200">{formatFileSize(metadata.fileSize)}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-neutral-900">
                  <span className="text-neutral-500">MIME Type</span>
                  <span className="font-mono text-neutral-200">{metadata.mimeType}</span>
                </div>
                {metadata.duration !== undefined && (
                  <div className="flex justify-between py-1 border-b border-neutral-900">
                    <span className="text-neutral-500">Video Duration</span>
                    <span className="font-mono text-amber-300">{metadata.duration} seconds</span>
                  </div>
                )}
                <div className="flex justify-between py-1">
                  <span className="text-neutral-500">Capture Timestamp</span>
                  <span className="text-neutral-300 text-[11px]">
                    {metadata.captureDate ? new Date(metadata.captureDate).toLocaleDateString() : 'N/A'}
                  </span>
                </div>
              </div>
            </div>

            {/* Semantic Tags */}
            {semanticAnalysis?.visualTags && semanticAnalysis.visualTags.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  Visual Tags & Emotion
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {semanticAnalysis.visualTags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded-md text-[11px] bg-neutral-800 text-neutral-300 border border-neutral-700/60"
                    >
                      #{tag}
                    </span>
                  ))}
                  {semanticAnalysis.detectedEmotion && (
                    <span className="px-2 py-0.5 rounded-md text-[11px] bg-amber-500/20 text-amber-300 border border-amber-500/30 font-medium">
                      ♥ {semanticAnalysis.detectedEmotion}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          <div className="p-4 border-t border-neutral-800 bg-neutral-950 flex items-center justify-between">
            <button
              onClick={handleDelete}
              className="px-3 py-1.5 rounded-lg text-xs font-medium text-rose-400 hover:bg-rose-500/10 border border-rose-500/20 transition flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Delete Asset</span>
            </button>

            <button
              onClick={() => setSelectedAsset(null)}
              className="px-4 py-1.5 rounded-lg text-xs font-semibold text-neutral-950 bg-amber-400 hover:bg-amber-300 transition"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
