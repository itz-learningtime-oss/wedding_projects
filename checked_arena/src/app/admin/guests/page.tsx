'use client';

import { useState, useEffect } from 'react';

type Guest = {
  id: number;
  name: string;
  email: string | null;
  phone: string | null;
  group: string;
  rsvpStatus: string;
  guestsCount: number;
  dietaryNotes: string | null;
};

const DEMO_GUESTS: Guest[] = [
  { id: 1, name: 'Rohan Malhotra', email: 'rohan@example.com', phone: '+919876500001', group: 'Family', rsvpStatus: 'accepted', guestsCount: 3, dietaryNotes: 'Vegetarian' },
  { id: 2, name: 'Meera Iyer', email: 'meera@example.com', phone: '+919876500002', group: 'Family', rsvpStatus: 'accepted', guestsCount: 2, dietaryNotes: null },
  { id: 3, name: 'Vikram Singh', email: 'vikram@example.com', phone: '+919876500003', group: 'Colleagues', rsvpStatus: 'pending', guestsCount: 1, dietaryNotes: null },
  { id: 4, name: 'Ananya Rao', email: 'ananya@example.com', phone: '+919876500004', group: 'Friends', rsvpStatus: 'accepted', guestsCount: 2, dietaryNotes: 'Vegan' },
  { id: 5, name: 'Arjun Reddy', email: 'arjun@example.com', phone: '+919876500005', group: 'College', rsvpStatus: 'declined', guestsCount: 1, dietaryNotes: null },
  { id: 6, name: 'Isha Kapoor', email: 'isha@example.com', phone: '+919876500006', group: 'Friends', rsvpStatus: 'pending', guestsCount: 2, dietaryNotes: 'No onions' },
  { id: 7, name: 'Karan Mehta', email: 'karan@example.com', phone: '+919876500007', group: 'Colleagues', rsvpStatus: 'accepted', guestsCount: 1, dietaryNotes: null },
  { id: 8, name: 'Neha Gupta', email: 'neha@example.com', phone: '+919876500008', group: 'Friends', rsvpStatus: 'accepted', guestsCount: 2, dietaryNotes: null },
  { id: 9, name: 'Aditya Sharma', email: 'aditya@example.com', phone: '+919876500009', group: 'Family', rsvpStatus: 'accepted', guestsCount: 4, dietaryNotes: null },
  { id: 10, name: 'Saanvi Patel', email: 'saanvi@example.com', phone: '+919876500010', group: 'College', rsvpStatus: 'accepted', guestsCount: 1, dietaryNotes: 'Gluten-free' },
  { id: 11, name: 'Dev Joshi', email: 'dev@example.com', phone: '+919876500011', group: 'Colleagues', rsvpStatus: 'pending', guestsCount: 2, dietaryNotes: null },
  { id: 12, name: 'Riya Nair', email: 'riya@example.com', phone: '+919876500012', group: 'Friends', rsvpStatus: 'accepted', guestsCount: 2, dietaryNotes: null },
];

export default function GuestsPage() {
  const [guests, setGuests] = useState<Guest[]>([]);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    group: 'friends',
    guestsCount: 1,
    dietaryNotes: '',
  });

  useEffect(() => {
    fetch('/api/guests')
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setGuests(data);
        else setGuests(DEMO_GUESTS);
      })
      .catch(() => setGuests(DEMO_GUESTS));
  }, []);

  const filtered = guests.filter((g) => {
    const matchesFilter = filter === 'all' || g.rsvpStatus === filter || g.group.toLowerCase() === filter.toLowerCase();
    const matchesSearch = g.name.toLowerCase().includes(search.toLowerCase()) || (g.email ?? '').toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const stats = {
    total: guests.length,
    accepted: guests.filter((g) => g.rsvpStatus === 'accepted').length,
    pending: guests.filter((g) => g.rsvpStatus === 'pending').length,
    declined: guests.filter((g) => g.rsvpStatus === 'declined').length,
    totalAttendees: guests.filter((g) => g.rsvpStatus === 'accepted').reduce((sum, g) => sum + g.guestsCount, 0),
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/guests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, rsvpStatus: 'pending' }),
      });
      const created = await res.json();
      setGuests([created, ...guests]);
    } catch {
      const fake: Guest = {
        id: Date.now(),
        name: form.name,
        email: form.email || null,
        phone: form.phone || null,
        group: form.group,
        rsvpStatus: 'pending',
        guestsCount: Number(form.guestsCount),
        dietaryNotes: form.dietaryNotes || null,
      };
      setGuests([fake, ...guests]);
    }
    setShowForm(false);
    setForm({ name: '', email: '', phone: '', group: 'friends', guestsCount: 1, dietaryNotes: '' });
  };

  return (
    <div className="bg-cream min-h-screen">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-10 gap-4">
          <div>
            <div className="gold-divider mb-3 justify-start">
              <span className="text-xs tracking-[0.4em] uppercase">Admin · Guests</span>
            </div>
            <h1 className="font-serif text-5xl text-ink">Guest Management</h1>
            <p className="mt-2 text-muted">
              Track RSVPs, dietary needs, and group assignments.
            </p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="px-6 py-3 rounded-full bg-wine text-ivory text-xs tracking-[0.2em] uppercase hover:bg-ink transition"
          >
            + Add Guest
          </button>
        </div>

        {/* KPIs */}
        <div className="grid md:grid-cols-5 gap-4 mb-8">
          {[
            { label: 'Total Guests', value: stats.total, color: 'text-wine' },
            { label: 'Attending', value: stats.accepted, color: 'text-green-700' },
            { label: 'Total Attendees', value: stats.totalAttendees, color: 'text-gold' },
            { label: 'Pending', value: stats.pending, color: 'text-yellow-700' },
            { label: 'Declined', value: stats.declined, color: 'text-red-700' },
          ].map((s) => (
            <div key={s.label} className="glass-card rounded-xl p-5">
              <div className={`font-serif text-3xl ${s.color}`}>{s.value}</div>
              <div className="text-xs uppercase tracking-[0.2em] text-muted mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Search + Filter */}
        <div className="glass-card rounded-2xl p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or email..."
              className="flex-1 px-4 py-3 bg-transparent border border-gold/30 rounded-lg focus:border-gold focus:outline-none"
            />
            <div className="flex flex-wrap gap-2">
              {['all', 'accepted', 'pending', 'declined', 'family', 'friends', 'colleagues', 'college'].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 text-xs uppercase tracking-[0.2em] rounded-full transition ${
                    filter === f ? 'bg-wine text-ivory' : 'border border-gold/30 text-muted hover:border-gold'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="glass-card rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-cream">
                <tr className="text-left text-xs uppercase tracking-[0.2em] text-muted">
                  <th className="px-6 py-4">Guest</th>
                  <th className="px-6 py-4">Contact</th>
                  <th className="px-6 py-4">Group</th>
                  <th className="px-6 py-4">RSVP</th>
                  <th className="px-6 py-4">Party Size</th>
                  <th className="px-6 py-4">Dietary</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((g) => (
                  <tr key={g.id} className="border-t border-gold/10 hover:bg-ivory/50 transition">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-full bg-gold/20 flex items-center justify-center text-gold font-serif text-sm">
                          {g.name.split(' ').map((n) => n[0]).join('')}
                        </div>
                        <div className="font-medium text-ink">{g.name}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-ink">{g.email}</div>
                      <div className="text-xs text-muted">{g.phone}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 text-[10px] uppercase tracking-[0.2em] rounded-full bg-gold/20 text-gold">
                        {g.group}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 text-[10px] uppercase tracking-[0.2em] rounded-full ${
                          g.rsvpStatus === 'accepted'
                            ? 'bg-green-100 text-green-700'
                            : g.rsvpStatus === 'declined'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}
                      >
                        {g.rsvpStatus}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-serif text-lg text-ink">{g.guestsCount}</td>
                    <td className="px-6 py-4 text-sm text-muted max-w-[180px] truncate">
                      {g.dietaryNotes || '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* New Guest Modal */}
        {showForm && (
          <div className="fixed inset-0 z-50 bg-ink/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setShowForm(false)}>
            <form onSubmit={handleCreate} className="bg-ivory rounded-2xl p-8 max-w-lg w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
              <h2 className="font-serif text-3xl text-ink mb-6">Add New Guest</h2>
              <div className="space-y-4">
                <div>
                  <label className="text-xs uppercase tracking-[0.2em] text-muted block mb-2">Full Name</label>
                  <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-3 bg-transparent border border-gold/30 rounded-lg focus:border-gold focus:outline-none" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs uppercase tracking-[0.2em] text-muted block mb-2">Email</label>
                    <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-3 bg-transparent border border-gold/30 rounded-lg focus:border-gold focus:outline-none" />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-[0.2em] text-muted block mb-2">Phone</label>
                    <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-3 bg-transparent border border-gold/30 rounded-lg focus:border-gold focus:outline-none" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs uppercase tracking-[0.2em] text-muted block mb-2">Group</label>
                    <select value={form.group} onChange={(e) => setForm({ ...form, group: e.target.value })} className="w-full px-4 py-3 bg-ivory border border-gold/30 rounded-lg focus:border-gold focus:outline-none">
                      <option value="family">Family</option>
                      <option value="friends">Friends</option>
                      <option value="colleagues">Colleagues</option>
                      <option value="college">College</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-[0.2em] text-muted block mb-2">Party Size</label>
                    <input type="number" min="1" max="10" value={form.guestsCount} onChange={(e) => setForm({ ...form, guestsCount: parseInt(e.target.value) })} className="w-full px-4 py-3 bg-transparent border border-gold/30 rounded-lg focus:border-gold focus:outline-none" />
                  </div>
                </div>
                <div>
                  <label className="text-xs uppercase tracking-[0.2em] text-muted block mb-2">Dietary Notes</label>
                  <input type="text" value={form.dietaryNotes} onChange={(e) => setForm({ ...form, dietaryNotes: e.target.value })} className="w-full px-4 py-3 bg-transparent border border-gold/30 rounded-lg focus:border-gold focus:outline-none" placeholder="Vegetarian, allergies, etc." />
                </div>
              </div>
              <div className="mt-6 flex gap-3">
                <button type="button" onClick={() => setShowForm(false)} className="flex-1 py-3 rounded-full border border-gold/30 text-muted hover:border-gold transition text-sm tracking-[0.2em] uppercase">
                  Cancel
                </button>
                <button type="submit" className="flex-1 py-3 rounded-full bg-wine text-ivory text-sm tracking-[0.2em] uppercase hover:bg-ink transition">
                  Add Guest
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
