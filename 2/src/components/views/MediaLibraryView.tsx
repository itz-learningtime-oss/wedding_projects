import React, { useState, useRef, useMemo } from 'react';
import { useStudio } from '../../context/StudioContext';
import {
  UploadCloud,
  Film,
  Camera,
  Search,
  SlidersHorizontal,
  CheckCircle2,
  Trash2,
  AlertCircle,
  Eye,
  Sparkles,
  Layers,
  Copy,
  Plus,
} from 'lucide-react';
import { MediaAsset, MediaType, QualityTier } from '../../types';

export const MediaLibraryView: React.FC = () => {
  const {
    activeProject,
    activeMediaAssets,
    importMediaFiles,
    deleteMediaAsset,
    setSelectedAsset,
    activeJob,
  } = useStudio();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [filterType, setFilterType] = useState<'all' | 'photo' | 'video'>('all');
  const [filterTier, setFilterTier] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [layoutMode, setLayoutMode] = useState<'grid' | 'compact'>('grid');

  // Handle Drag and Drop
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      await importMediaFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleFileInputChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      await importMediaFiles(Array.from(e.target.files));
      e.target.value = '';
    }
  };

  // Seed sample real-resolution test memories if the user wants instant verification
  const handleLoadSampleMedia = async () => {
    if (!activeProject) return;

    // Load sample photographs and a video snippet
    const sampleImages = [
      {
        url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
        name: 'como_vows_portraits.jpg',
        type: 'image/jpeg',
      },
      {
        url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80',
        name: 'bridal_morning_reflection.jpg',
        type: 'image/jpeg',
      },
      {
        url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
        name: 'wedding_rings_botanical.jpg',
        type: 'image/jpeg',
      },
      {
        url: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=80',
        name: 'banquet_first_dance.jpg',
        type: 'image/jpeg',
      },
      {
        url: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1200&q=80',
        name: 'twilight_departure_sparklers.jpg',
        type: 'image/jpeg',
      },
    ];

    try {
      const files: File[] = [];
      for (const sample of sampleImages) {
        const response = await fetch(sample.url);
        const blob = await response.blob();
        const file = new File([blob], sample.name, { type: sample.type, lastModified: Date.now() });
        files.push(file);
      }
      await importMediaFiles(files);
    } catch (err) {
      console.error('Failed to load sample media:', err);
    }
  };

  // Filtered Assets
  const filteredAssets = useMemo(() => {
    return activeMediaAssets.filter((asset) => {
      // Type filter
      if (filterType !== 'all' && asset.type !== filterType) return false;

      // Tier filter
      if (filterTier === 'duplicate' && !asset.duplicateGroupId) return false;
      if (filterTier !== 'all' && filterTier !== 'duplicate' && asset.qualityTier !== filterTier) return false;

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = asset.metadata.fileName.toLowerCase().includes(q);
        const matchTag = asset.semanticAnalysis?.visualTags.some((t) => t.toLowerCase().includes(q));
        const matchEvent = asset.semanticAnalysis?.identifiedEvent?.toLowerCase().includes(q);
        if (!matchName && !matchTag && !matchEvent) return false;
      }

      return true;
    });
  }, [activeMediaAssets, filterType, filterTier, searchQuery]);

  const stats = useMemo(() => {
    const photos = activeMediaAssets.filter((a) => a.type === 'photo').length;
    const videos = activeMediaAssets.filter((a) => a.type === 'video').length;
    const recommended = activeMediaAssets.filter((a) => a.qualityTier === 'Recommended').length;
    const duplicates = activeMediaAssets.filter((a) => a.duplicateGroupId).length;
    return { photos, videos, recommended, duplicates };
  }, [activeMediaAssets]);

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-neutral-950">
      {/* Top Controls Bar */}
      <div className="border-b border-neutral-800/80 bg-neutral-900/50 p-6 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-xl font-bold text-neutral-100" style={{ fontFamily: 'var(--font-display)' }}>
                Media Ingestion Engine
              </h2>
              <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-neutral-800 text-neutral-300 border border-neutral-700">
                {activeMediaAssets.length} Assets
              </span>
            </div>
            <p className="text-xs text-neutral-400 mt-1">
              Project: <span className="text-amber-400 font-medium">{activeProject?.name}</span> • Automatic EXIF, quality ranking, and hash deduplication
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={handleLoadSampleMedia}
              className="px-3.5 py-2 rounded-lg text-xs font-medium text-neutral-300 bg-neutral-900 border border-neutral-700/80 hover:border-amber-500/50 hover:text-amber-300 transition flex items-center gap-1.5 cursor-pointer"
              title="Load 5 curated editorial wedding photographs for instant verification"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Load Sample Memories</span>
            </button>

            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-4 py-2 rounded-lg text-xs font-semibold text-neutral-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 transition shadow-sm shadow-amber-500/20 flex items-center gap-2 cursor-pointer"
            >
              <UploadCloud className="w-4 h-4 text-neutral-950" />
              <span>Upload Photographs / Videos</span>
            </button>

            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*,video/*"
              onChange={handleFileInputChange}
              className="hidden"
            />
          </div>
        </div>

        {/* Real-time Job Progress Indicator (Section 42) */}
        {activeJob && activeJob.status === 'running' && (
          <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 animate-pulse">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-semibold text-amber-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 animate-spin" />
                <span>{activeJob.currentStep}</span>
              </span>
              <span className="font-mono text-amber-200 font-bold">{activeJob.progress}%</span>
            </div>
            <div className="w-full bg-neutral-800 rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-gradient-to-r from-amber-400 to-amber-500 h-full transition-all duration-300"
                style={{ width: `${activeJob.progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Filters and Search Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex flex-wrap items-center gap-2">
            {/* Search */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search filename or tags..."
                className="pl-8 pr-3 py-1.5 rounded-lg bg-neutral-950 border border-neutral-800 text-xs text-neutral-200 placeholder-neutral-500 focus:outline-none focus:border-amber-500 w-48 sm:w-60 transition"
              />
            </div>

            {/* Type Filter */}
            <div className="flex items-center bg-neutral-950 p-0.5 rounded-lg border border-neutral-800 text-xs">
              <button
                onClick={() => setFilterType('all')}
                className={`px-3 py-1 rounded-md transition ${
                  filterType === 'all' ? 'bg-neutral-800 text-neutral-100 font-semibold' : 'text-neutral-400 hover:text-neutral-200'
                }`}
              >
                All ({activeMediaAssets.length})
              </button>
              <button
                onClick={() => setFilterType('photo')}
                className={`px-3 py-1 rounded-md transition flex items-center gap-1 ${
                  filterType === 'photo' ? 'bg-neutral-800 text-neutral-100 font-semibold' : 'text-neutral-400 hover:text-neutral-200'
                }`}
              >
                <Camera className="w-3 h-3 text-amber-400" />
                <span>Photos ({stats.photos})</span>
              </button>
              <button
                onClick={() => setFilterType('video')}
                className={`px-3 py-1 rounded-md transition flex items-center gap-1 ${
                  filterType === 'video' ? 'bg-neutral-800 text-neutral-100 font-semibold' : 'text-neutral-400 hover:text-neutral-200'
                }`}
              >
                <Film className="w-3 h-3 text-amber-400" />
                <span>Videos ({stats.videos})</span>
              </button>
            </div>

            {/* Quality Tier Filter */}
            <select
              value={filterTier}
              onChange={(e) => setFilterTier(e.target.value)}
              className="px-3 py-1.5 rounded-lg bg-neutral-950 border border-neutral-800 text-xs text-neutral-300 focus:outline-none focus:border-amber-500 cursor-pointer"
            >
              <option value="all">All Quality Tiers</option>
              <option value="Recommended">Recommended Tier ({stats.recommended})</option>
              <option value="Usable">Usable Tier</option>
              <option value="Low Quality">Low Quality Tier</option>
              <option value="duplicate">Duplicates ({stats.duplicates})</option>
            </select>
          </div>

          {/* Layout Toggle */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setLayoutMode('grid')}
              className={`p-1.5 rounded-lg border text-xs transition ${
                layoutMode === 'grid' ? 'bg-neutral-800 border-neutral-700 text-amber-400' : 'bg-neutral-950 border-neutral-800 text-neutral-500'
              }`}
              title="Standard Grid"
            >
              <Layers className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Drag-Drop & Gallery Content */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`flex-1 overflow-y-auto p-6 transition-colors ${
          isDragging ? 'bg-amber-500/5 border-2 border-dashed border-amber-500/50' : ''
        }`}
      >
        {activeMediaAssets.length === 0 ? (
          /* Empty State (Section 63) */
          <div className="h-full min-h-[380px] flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-neutral-800 rounded-2xl bg-neutral-900/30">
            <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-4 shadow-xl">
              <UploadCloud className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-neutral-200" style={{ fontFamily: 'var(--font-display)' }}>
              Drop Client Wedding Media Here
            </h3>
            <p className="text-xs text-neutral-400 max-w-md mt-1 mb-6 leading-relaxed">
              Drag and drop high-resolution photographs and cinematic videos directly from your local drive. The engine extracts dimensions, orientation, duration, and generates instant thumbnails.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="px-5 py-2.5 rounded-xl text-xs font-semibold text-neutral-950 bg-amber-400 hover:bg-amber-300 transition shadow-lg shadow-amber-500/20 flex items-center gap-2 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Select Files From Computer</span>
              </button>

              <button
                onClick={handleLoadSampleMedia}
                className="px-5 py-2.5 rounded-xl text-xs font-semibold text-neutral-300 bg-neutral-900 border border-neutral-700 hover:border-amber-500/40 hover:text-amber-300 transition flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Load Curated Sample Photos</span>
              </button>
            </div>
          </div>
        ) : filteredAssets.length === 0 ? (
          /* Filter zero state */
          <div className="py-16 text-center text-neutral-500">
            <AlertCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm font-medium">No media matches current filter or search criteria.</p>
          </div>
        ) : (
          /* Media Grid */
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {filteredAssets.map((asset) => (
              <div
                key={asset.id}
                onClick={() => setSelectedAsset(asset)}
                className="group relative bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden hover:border-amber-500/60 transition-all cursor-pointer shadow-md hover:shadow-xl hover:-translate-y-0.5"
              >
                {/* Thumbnail Aspect Box */}
                <div className="aspect-square bg-neutral-950 relative overflow-hidden flex items-center justify-center">
                  <img
                    src={asset.thumbnailUrl || asset.originalUrl}
                    alt={asset.metadata.fileName}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />

                  {/* Top Badges */}
                  <div className="absolute top-2 left-2 flex items-center gap-1">
                    <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-black/70 backdrop-blur-md text-neutral-200 border border-neutral-700/60 uppercase">
                      {asset.type}
                    </span>

                    {asset.type === 'video' && asset.metadata.duration !== undefined && (
                      <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-semibold bg-amber-500/90 text-neutral-950">
                        {asset.metadata.duration}s
                      </span>
                    )}

                    {asset.duplicateGroupId && (
                      <span
                        className="px-1.5 py-0.5 rounded text-[9px] font-semibold bg-rose-500/90 text-white flex items-center gap-0.5"
                        title="Perceptual duplicate detected"
                      >
                        <Copy className="w-2.5 h-2.5" />
                        <span>Dup</span>
                      </span>
                    )}
                  </div>

                  {/* Quality Score Pill Bottom Right */}
                  <div className="absolute bottom-2 right-2">
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[9px] font-mono font-bold shadow-sm ${
                        asset.qualityTier === 'Recommended'
                          ? 'bg-emerald-500/90 text-neutral-950'
                          : asset.qualityTier === 'Usable'
                          ? 'bg-amber-400/90 text-neutral-950'
                          : 'bg-rose-500/90 text-white'
                      }`}
                    >
                      {asset.qualityScore}
                    </span>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-neutral-950/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedAsset(asset);
                      }}
                      className="p-2 rounded-lg bg-neutral-800 hover:bg-amber-500 hover:text-neutral-950 text-neutral-200 transition"
                      title="Inspect Metadata & EXIF"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteMediaAsset(asset.id);
                      }}
                      className="p-2 rounded-lg bg-neutral-800 hover:bg-rose-500 hover:text-white text-neutral-400 transition"
                      title="Delete Asset"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Card Caption */}
                <div className="p-2.5 border-t border-neutral-800/80 bg-neutral-900">
                  <p className="text-[11px] font-medium text-neutral-200 truncate" title={asset.metadata.fileName}>
                    {asset.metadata.fileName}
                  </p>
                  <div className="flex items-center justify-between text-[10px] text-neutral-500 mt-1">
                    <span>
                      {asset.metadata.width} × {asset.metadata.height}
                    </span>
                    <span className="capitalize">{asset.metadata.orientation}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
