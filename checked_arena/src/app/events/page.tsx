import { db } from '@/db';
import { events } from '@/db/schema';
import { asc } from 'drizzle-orm';

export const dynamic = 'force-dynamic';

const FALLBACK_EVENTS = [
  {
    id: 1,
    title: 'Sangeet Night',
    description: 'An evening of music, dance, and family performances. Dress code: festive ethnic.',
    date: new Date('2024-06-13T19:00:00Z'),
    location: 'The Terrace at Oberoi',
    address: '42 MG Road, Bangalore',
    eventType: 'rehearsal',
  },
  {
    id: 2,
    title: 'Mehendi Ceremony',
    description: 'Intimate henna afternoon with close family. Traditional Rajasthani motifs.',
    date: new Date('2024-06-14T14:00:00Z'),
    location: 'Priya\'s Family Residence',
    address: 'Koramangala, Bangalore',
    eventType: 'ceremony',
  },
  {
    id: 3,
    title: 'The Wedding Ceremony',
    description: 'A traditional Hindu ceremony under a mandap draped in ten thousand jasmine flowers.',
    date: new Date('2024-06-15T16:00:00Z'),
    location: 'Palace Grounds',
    address: 'Palace Road, Bangalore',
    eventType: 'ceremony',
  },
  {
    id: 4,
    title: 'Reception & Dinner',
    description: 'Candlelit dinner, first dance, and an evening of celebration under the stars.',
    date: new Date('2024-06-15T19:30:00Z'),
    location: 'The Leela Palace Ballroom',
    address: 'Airport Road, Bangalore',
    eventType: 'reception',
  },
  {
    id: 5,
    title: 'Farewell Brunch',
    description: 'A relaxed brunch for out-of-town guests. Goodbye for now — see you on the other side of forever.',
    date: new Date('2024-06-16T10:30:00Z'),
    location: 'Botanical House',
    address: 'Lalbagh, Bangalore',
    eventType: 'reception',
  },
];

export default async function EventsPage() {
  let eventList;
  try {
    const rows = await db.select().from(events).orderBy(asc(events.date));
    eventList = rows.length ? rows : FALLBACK_EVENTS;
  } catch {
    eventList = FALLBACK_EVENTS;
  }

  const iconFor = (type: string) => {
    switch (type) {
      case 'ceremony': return '◆';
      case 'reception': return '◇';
      case 'rehearsal': return '◈';
      default: return '◆';
    }
  };

  return (
    <>
      <section className="pt-20 pb-10 px-6 lg:px-10 bg-cream">
        <div className="mx-auto max-w-5xl text-center">
          <div className="gold-divider mb-4">
            <span className="text-xs tracking-[0.4em] uppercase">Schedule of Events</span>
          </div>
          <h1 className="font-serif text-5xl md:text-6xl text-ink">Three days of forever</h1>
          <p className="mt-4 text-muted max-w-2xl mx-auto">
            Every moment, planned down to the last jasmine petal. Join us for any or all of the
            celebrations.
          </p>
        </div>
      </section>

      <section className="py-20 px-6 lg:px-10 bg-ivory">
        <div className="mx-auto max-w-4xl">
          <div className="relative">
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gold/30" />
            {eventList.map((e, i) => (
              <div
                key={e.id}
                className={`relative mb-12 flex ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } items-start gap-8`}
              >
                <div className="hidden md:block md:w-1/2" />
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-ivory border-2 border-gold flex items-center justify-center text-gold font-serif text-xl z-10">
                  {iconFor(e.eventType ?? '')}
                </div>
                <div className="md:w-1/2 pl-20 md:pl-8 md:px-8">
                  <div className="glass-card rounded-2xl p-6 md:p-8 hover:shadow-lg transition">
                    <div className="text-xs uppercase tracking-[0.3em] text-gold mb-2">
                      {new Date(e.date).toLocaleDateString('en-US', {
                        weekday: 'long',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </div>
                    <div className="text-xs text-muted mb-3">
                      {new Date(e.date).toLocaleTimeString('en-US', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </div>
                    <h3 className="font-serif text-3xl text-ink mb-3">{e.title}</h3>
                    <p className="text-sm text-muted leading-relaxed mb-4">{e.description}</p>
                    <div className="pt-4 border-t border-gold/20">
                      <div className="text-xs uppercase tracking-[0.2em] text-gold mb-1">
                        Venue
                      </div>
                      <div className="text-sm text-ink">{e.location}</div>
                      <div className="text-xs text-muted mt-1">{e.address}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
