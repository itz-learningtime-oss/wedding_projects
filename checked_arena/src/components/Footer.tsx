import Link from 'next/link';

export function Footer() {
  return (
    <footer className="mt-24 border-t border-gold/20 bg-cream">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-full border border-gold flex items-center justify-center text-gold font-serif text-lg">
                M
              </div>
              <div>
                <div className="font-serif text-2xl tracking-wide">MemoryLane</div>
                <div className="text-[10px] uppercase tracking-[0.25em] text-gold">curated by AI</div>
              </div>
            </div>
            <p className="text-sm text-muted max-w-md leading-relaxed">
              A multi-layered AI pipeline that curates, sequences, captions, and hosts premium
              digital & print photo albums — alongside a complete wedding management suite.
            </p>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-gold mb-4">Explore</div>
            <ul className="space-y-2 text-sm">
              <li><Link href="/story" className="text-muted hover:text-ink">Our Story</Link></li>
              <li><Link href="/gallery" className="text-muted hover:text-ink">AI Gallery</Link></li>
              <li><Link href="/events" className="text-muted hover:text-ink">Events</Link></li>
              <li><Link href="/registry" className="text-muted hover:text-ink">Registry</Link></li>
              <li><Link href="/rsvp" className="text-muted hover:text-ink">RSVP</Link></li>
            </ul>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-gold mb-4">Platform</div>
            <ul className="space-y-2 text-sm">
              <li><Link href="/admin" className="text-muted hover:text-ink">Admin Dashboard</Link></li>
              <li><Link href="/admin/campaigns" className="text-muted hover:text-ink">Campaigns</Link></li>
              <li><Link href="/admin/guests" className="text-muted hover:text-ink">Guest Management</Link></li>
              <li><span className="text-muted">Email + SMS notifications</span></li>
              <li><span className="text-muted">Print-on-demand</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gold/20 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted tracking-wider">
            © 2024 Aarav & Priya · Curated with MemoryLane AI
          </p>
          <p className="text-xs text-muted italic">
            "Every photograph is a little piece of eternity held in the hand."
          </p>
        </div>
      </div>
    </footer>
  );
}
