'use client';

import { useState, useMemo } from 'react';
import { photos } from '@/lib/photos-data';
import { analyzePhoto, detectFaces, scoreGalleryRanking, KNOWN_PEOPLE } from '@/lib/ai-simulator';

type SortMode = 'ai-score' | 'timeline' | 'faces';
type CategoryFilter = 'all' | 'ceremony' | 'portrait' | 'reception' | 'details' | 'family' | 'candid';

const CATEGORIES: CategoryFilter[] = ['all', 'ceremony', 'portrait', 'reception', 'details', 'family', 'candid'];

export default function GalleryPage() {
  const [sort, setSort] = useState<SortMode>('ai-score');
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [selectedPerson, setSelectedPerson] = useState<string | null>(null);

  const analyzed = useMemo(() => {
    return photos.map((p) => ({
      ...p,
      analysis: analyzePhoto(p.id, p.category),
      faces: detectFaces(p.id, analyzePhoto(p.id, p.category).detectedFaces),
    }));
  }, []);

  const filtered = useMemo(() => {
    let list = analyzed;
    if (filter !== 'all') list = list.filter((p) => p.category === filter);
    if (selectedPerson) list = list.filter((p) => p.faces.some((f) => f.name === selectedPerson));

    if (sort === 'ai-score') {
      return scoreGalleryRanking(list);
    }
    if (sort === 'timeline') {
      return [...list].sort(
        (a, b) => new Date(a.capturedAt).getTime() - new Date(b.capturedAt).getTime()
      );
    }
    if (sort === 'faces') {
      return [...list].sort((a, b) => b.analysis.detectedFaces - a.analysis.detectedFaces);
    }
    return list;
  }, [analyzed, sort, filter, selectedPerson]);

  const selected = selectedId ? analyzed.find((p) => p.id === selectedId) : null;

  // Count per person
  const peopleCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const p of analyzed) {
      for (const f of p.faces) {
        counts[f.name] = (counts[f.name] || 0) + 1;
      }
    }
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, [analyzed]);

  const avgScore = useMemo(() => {
    const list = analyzed;
    return Math.round(list.reduce((sum, p) => sum + p.analysis.aestheticScore, 0) / list.length);
  }, [analyzed]);

  return (
    <>
      <section className="pt-20 pb-12 px-6 lg:px-10 bg-ivory">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-10">
            <div className="gold-divider mb-4">
              <span className="text-xs tracking-[0.4em] uppercase">AI-Curated Gallery</span>
            </div>
            <h1 className="font-serif text-5xl md:text-6xl text-ink">The Ceremony</h1>
            <p className="mt-4 max-w-2xl mx-auto text-muted">
              Every frame scored by our four-model pipeline. Click any image for the full
              narrative, AI caption, and detected faces.
            </p>

            {/* Live stats */}
            <div className="mt-8 inline-flex items-center gap-8 px-8 py-4 rounded-full glass-card">
              <div className="text-center">
                <div className="font-serif text-2xl text-wine">{filtered.length}</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-muted">Frames</div>
              </div>
              <div className="h-8 w-px bg-gold/30" />
              <div className="text-center">
                <div className="font-serif text-2xl text-wine">{avgScore}</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-muted">Avg AI Score</div>
              </div>
              <div className="h-8 w-px bg-gold/30" />
              <div className="text-center">
                <div className="font-serif text-2xl text-wine">{peopleCounts.length}</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-muted">Faces</div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between mb-10">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setFilter(c)}
                  className={`px-4 py-2 rounded-full text-xs uppercase tracking-[0.2em] transition ${
                    filter === c
                      ? 'bg-wine text-ivory'
                      : 'border border-gold/30 text-muted hover:border-gold hover:text-ink'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-[0.2em] text-muted">Sort:</span>
              {[
                { key: 'ai-score' as const, label: 'AI Score' },
                { key: 'timeline' as const, label: 'Timeline' },
                { key: 'faces' as const, label: 'Faces' },
              ].map((s) => (
                <button
                  key={s.key}
                  onClick={() => setSort(s.key)}
                  className={`px-3 py-1.5 text-xs tracking-wide rounded-full transition ${
                    sort === s.key ? 'bg-gold text-ivory' : 'text-muted hover:text-ink'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* People filter */}
          <div className="mb-10">
            <div className="text-xs uppercase tracking-[0.2em] text-gold mb-3">
              {selectedPerson ? `Filtering by: ${selectedPerson}` : 'Filter by person'}
            </div>
            <div className="flex flex-wrap gap-2">
              {selectedPerson && (
                <button
                  onClick={() => setSelectedPerson(null)}
                  className="px-3 py-1.5 text-xs rounded-full border border-wine/40 text-wine hover:bg-wine hover:text-ivory transition"
                >
                  Clear ×
                </button>
              )}
              {peopleCounts.map(([name, count]) => (
                <button
                  key={name}
                  onClick={() => setSelectedPerson(selectedPerson === name ? null : name)}
                  className={`px-3 py-1.5 text-xs rounded-full transition ${
                    selectedPerson === name
                      ? 'bg-gold text-ivory'
                      : 'border border-gold/30 text-muted hover:border-gold'
                  }`}
                >
                  {name} <span className="opacity-60">· {count}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => (
              <button
                key={p.id}
                onClick={() => setSelectedId(p.id)}
                className="group relative text-left overflow-hidden rounded-xl bg-ink aspect-[4/5] fade-in"
                style={{ animationDelay: `${i * 40}ms` }}
              >
                <img
                  src={p.url}
                  alt={p.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent opacity-70 group-hover:opacity-90 transition" />
                <div className="absolute top-4 right-4 flex items-center gap-2">
                  <div className="bg-black/50 backdrop-blur-sm rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-gold-light">
                    AI {p.analysis.aestheticScore}
                  </div>
                  {p.analysis.detectedFaces > 0 && (
                    <div className="bg-black/50 backdrop-blur-sm rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-white">
                      {p.analysis.detectedFaces} faces
                    </div>
                  )}
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="text-[10px] uppercase tracking-[0.2em] text-gold-light mb-1">
                    {p.category}
                  </div>
                  <h3 className="font-serif text-xl text-white mb-1">{p.title}</h3>
                  <p className="text-xs text-white/70 line-clamp-2">{p.analysis.aiCaption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selected && (
        <div
          className="fixed inset-0 z-[100] bg-ink/95 backdrop-blur-sm overflow-y-auto"
          onClick={() => setSelectedId(null)}
        >
          <div className="min-h-full flex items-center justify-center p-4 md:p-10">
            <div
              className="max-w-6xl w-full bg-ivory rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="grid md:grid-cols-2">
                <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[600px] bg-ink">
                  <img
                    src={selected.url}
                    alt={selected.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
                <div className="p-8 md:p-10 overflow-y-auto max-h-[90vh]">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <div className="text-xs uppercase tracking-[0.3em] text-gold mb-2">
                        {selected.category} · {new Date(selected.capturedAt).toLocaleString('en-US', { month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                      </div>
                      <h2 className="font-serif text-4xl text-ink">{selected.title}</h2>
                    </div>
                    <button
                      onClick={() => setSelectedId(null)}
                      className="p-2 text-muted hover:text-ink"
                    >
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M6 6l12 12M6 18L18 6" />
                      </svg>
                    </button>
                  </div>

                  {/* Scores */}
                  <div className="space-y-3 mt-6">
                    {[
                      { label: 'Aesthetic', value: selected.analysis.aestheticScore },
                      { label: 'Composition', value: selected.analysis.compositionScore },
                      { label: 'Lighting', value: selected.analysis.lightingScore },
                      { label: 'Color Harmony', value: selected.analysis.colorHarmony },
                    ].map((s) => (
                      <div key={s.label}>
                        <div className="flex justify-between text-xs uppercase tracking-[0.2em] text-muted mb-1">
                          <span>{s.label}</span>
                          <span>{s.value}</span>
                        </div>
                        <div className="score-bar">
                          <div className="score-bar-fill" style={{ width: `${s.value}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* AI Caption */}
                  <div className="mt-8 p-6 bg-cream rounded-xl border-l-4 border-gold">
                    <div className="text-xs uppercase tracking-[0.3em] text-gold mb-2 flex items-center gap-2">
                      <span>◆</span> AI Narrative Caption
                    </div>
                    <p className="font-serif text-lg italic text-ink leading-relaxed">
                      {selected.analysis.aiCaption}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {selected.analysis.tags.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 text-xs rounded-full border border-gold/30 text-muted"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>

                  {/* Faces */}
                  {selected.faces.length > 0 && (
                    <div className="mt-8">
                      <div className="text-xs uppercase tracking-[0.3em] text-gold mb-3">
                        Detected Faces ({selected.faces.length})
                      </div>
                      <div className="space-y-2">
                        {selected.faces.map((f, i) => (
                          <div
                            key={i}
                            className="flex items-center gap-3 p-3 rounded-lg bg-cream"
                          >
                            <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold font-serif">
                              {f.name[0]}
                            </div>
                            <div className="flex-1">
                              <div className="text-sm font-medium">{f.name}</div>
                              <div className="text-xs text-muted">
                                {f.confidence}% confidence
                              </div>
                            </div>
                            <div className="text-xs text-muted">
                              {f.bbox.width}×{f.bbox.height}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Print CTA */}
                  <button className="mt-8 w-full px-6 py-3 rounded-full bg-wine text-ivory text-sm tracking-[0.2em] uppercase hover:bg-ink transition">
                    Order Premium Print (300 DPI · Archival)
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
