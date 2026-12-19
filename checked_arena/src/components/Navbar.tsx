'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const mainLinks = [
  { href: '/', label: 'Home' },
  { href: '/story', label: 'Our Story' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/events', label: 'Events' },
  { href: '/registry', label: 'Registry' },
  { href: '/rsvp', label: 'RSVP' },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isAdmin = pathname.startsWith('/admin');

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-ivory/85 border-b border-gold/20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full border border-gold flex items-center justify-center text-gold font-serif text-lg">
              M
            </div>
            <div className="leading-tight">
              <div className="font-serif text-xl tracking-wide text-ink">MemoryLane</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-gold">AI · Albums · Events</div>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-8">
            {mainLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm tracking-wide transition-colors ${
                  pathname === link.href ? 'text-wine font-medium' : 'text-muted hover:text-ink'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/admin"
              className="text-xs uppercase tracking-[0.2em] px-4 py-2 rounded-full border border-gold/40 text-gold hover:bg-gold hover:text-ivory transition"
            >
              Admin
            </Link>
          </nav>

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 text-ink"
            aria-label="Toggle menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              {open ? (
                <path d="M6 6l12 12M6 18L18 6" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>

        {open && (
          <div className="lg:hidden pb-6 space-y-2">
            {mainLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`block py-2 px-1 text-sm ${
                  pathname === link.href ? 'text-wine font-medium' : 'text-muted'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="block py-2 px-1 text-sm text-gold"
            >
              Admin Dashboard
            </Link>
          </div>
        )}
      </div>

      {isAdmin && (
        <div className="border-t border-gold/10 bg-wine text-ivory/90 text-xs tracking-[0.2em] uppercase text-center py-2">
          Admin · Dashboard · Campaigns · Guests
        </div>
      )}
    </header>
  );
}
