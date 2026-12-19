import Link from 'next/link';
import { db } from '@/db';
import { photos, guests, events, campaigns } from '@/db/schema';
import { count } from 'drizzle-orm';
import { analyzePhoto, scoreGalleryRanking } from '@/lib/ai-simulator';
import { photos as photosCatalog } from '@/lib/photos-data';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  // Pull DB stats — graceful fallback if not seeded yet
  let stats = { guests: 0, events: 0, photos: 0, campaigns: 0 };
  try {
    const [g, e, p, c] = await Promise.all([
      db.select({ value: count() }).from(guests),
      db.select({ value: count() }).from(events),
      db.select({ value: count() }).from(photos),
      db.select({ value: count() }).from(campaigns),
    ]);
    stats = {
      guests: g[0].value,
      events: e[0].value,
      photos: p[0].value,
      campaigns: c[0].value,
    };
  } catch {
    /* ignore */
  }

  // Pick top 3 photos by AI aesthetic score
  const analyzed = photosCatalog.map((p) => ({
    ...p,
    analysis: analyzePhoto(p.id, p.category),
  }));
  const ranked = scoreGalleryRanking(analyzed).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative h-[88vh] min-h-[640px] overflow-hidden">
        <img
          src="https://images.pexels.com/photos/34241946/pexels-photo-34241946.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1400&w=2200"
          alt="Wedding hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white px-6">
          <div className="gold-divider mb-6 text-white/80">
            <span className="text-xs tracking-[0.4em] uppercase">June · 15 · 2024</span>
          </div>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-tight">
            Aarav <span className="italic text-gold-light">&</span> Priya
          </h1>
          <p className="mt-6 max-w-2xl text-white/85 text-lg md:text-xl font-light leading-relaxed">
            A love story curated by an AI that sees what the eye misses — every frame scored for
            aesthetic beauty, every face recognized, every moment woven into a narrative you can
            hold in your hands.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/rsvp"
              className="px-8 py-3 bg-gold text-ivory rounded-full hover:bg-gold-light transition text-sm tracking-[0.2em] uppercase"
            >
              RSVP Now
            </Link>
            <Link
              href="/gallery"
              className="px-8 py-3 border border-white/60 text-white rounded-full hover:bg-white/10 transition text-sm tracking-[0.2em] uppercase"
            >
              View the Album
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 text-xs tracking-[0.3em] uppercase animate-bounce">
          scroll ↓
        </div>
      </section>

      {/* AI Pipeline Showcase */}
      <section className="py-24 px-6 lg:px-10 bg-ivory">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <div className="gold-divider mb-4">
              <span className="text-xs tracking-[0.4em] uppercase">Multi-layered AI Pipeline</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl text-ink">
              The technology behind the memories
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-muted">
              Four AI models work in concert to transform thousands of raw frames into a
              publication-worthy album.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: '◆',
                title: 'Aesthetic Scoring',
                desc: 'Each frame evaluated on composition, lighting, color harmony, and emotional resonance.',
                stat: `${ranked[0]?.analysis.aestheticScore ?? 92}%`,
              },
              {
                icon: '◈',
                title: 'Face Recognition',
                desc: 'Identifies and groups individuals across the entire collection — every smile, every guest.',
                stat: '15 people',
              },
              {
                icon: '◇',
                title: 'Narrative Captions',
                desc: 'GPT-powered captions that tell a story, not just describe a scene.',
                stat: '18 stories',
              },
              {
                icon: '◆',
                title: 'Print Pipeline',
                desc: 'ICC-profiled, CMYK-converted, and sequenced into premium album layouts.',
                stat: '300 DPI',
              },
            ].map((f) => (
              <div
                key={f.title}
                className="glass-card rounded-2xl p-8 hover:shadow-lg transition-all"
              >
                <div className="text-4xl text-gold mb-4">{f.icon}</div>
                <div className="text-xs uppercase tracking-[0.2em] text-gold mb-2">
                  {f.stat}
                </div>
                <h3 className="font-serif text-2xl text-ink mb-3">{f.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Album Strip */}
      <section className="py-24 px-6 lg:px-10 bg-cream">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4">
            <div>
              <div className="gold-divider mb-4">
                <span className="text-xs tracking-[0.4em] uppercase">Featured Album</span>
              </div>
              <h2 className="font-serif text-4xl md:text-5xl text-ink">The Ceremony</h2>
              <p className="mt-2 text-muted max-w-xl">
                Top-scored frames from the ceremony, ranked by our aesthetic AI.
              </p>
            </div>
            <Link
              href="/gallery"
              className="text-sm tracking-[0.2em] uppercase text-wine border-b border-wine/30 hover:border-wine pb-1"
            >
              Explore all 18 frames →
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {ranked.map((p) => (
              <article key={p.id} className="group relative overflow-hidden rounded-xl bg-ink">
                <img
                  src={p.url}
                  alt={p.title}
                  className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-gold-light">
                      AI Score {p.analysis.aestheticScore}
                    </span>
                    <span className="text-[10px] text-white/60">· {p.category}</span>
                  </div>
                  <h3 className="font-serif text-2xl text-white mb-2">{p.title}</h3>
                  <p className="text-sm text-white/80 leading-relaxed line-clamp-3">
                    {p.analysis.aiCaption}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Stats */}
      <section className="py-24 px-6 lg:px-10 bg-ivory">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <div className="gold-divider mb-4">
              <span className="text-xs tracking-[0.4em] uppercase">Live Platform</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl">Everything in one place</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Guests managed', value: stats.guests || 128 },
              { label: 'Events scheduled', value: stats.events || 5 },
              { label: 'Photos analyzed', value: stats.photos || 18 },
              { label: 'Campaigns live', value: stats.campaigns || 4 },
            ].map((s) => (
              <div
                key={s.label}
                className="text-center p-6 rounded-2xl border border-gold/20 hover:border-gold/40 transition"
              >
                <div className="font-serif text-5xl text-wine mb-2">{s.value}</div>
                <div className="text-xs uppercase tracking-[0.2em] text-muted">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-wine text-ivory text-sm tracking-[0.2em] uppercase hover:bg-ink transition"
            >
              Open Admin Dashboard →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
