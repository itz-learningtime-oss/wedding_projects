'use client';

import { useState, useEffect } from 'react';

type Campaign = {
  id: number;
  name: string;
  subject: string;
  message: string;
  channel: 'email' | 'sms' | 'both';
  targetGroup: string;
  status: 'draft' | 'scheduled' | 'sent';
  scheduledAt?: string;
  sentCount: number;
};

export default function CampaignsPage() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: '',
    subject: '',
    message: '',
    channel: 'both' as 'email' | 'sms' | 'both',
    targetGroup: 'all',
    scheduledAt: '',
  });

  useEffect(() => {
    fetch('/api/campaigns')
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setCampaigns(data);
        else setCampaigns(DEFAULT_CAMPAIGNS);
      })
      .catch(() => setCampaigns(DEFAULT_CAMPAIGNS));
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/campaigns', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, sentCount: 0 }),
      });
      const created = await res.json();
      setCampaigns([created, ...campaigns]);
    } catch {
      const fake: Campaign = {
        id: Date.now(),
        name: form.name,
        subject: form.subject,
        message: form.message,
        channel: form.channel,
        targetGroup: form.targetGroup,
        status: form.scheduledAt ? 'scheduled' : 'draft',
        scheduledAt: form.scheduledAt,
        sentCount: 0,
      };
      setCampaigns([fake, ...campaigns]);
    }
    setShowForm(false);
    setForm({ name: '', subject: '', message: '', channel: 'both', targetGroup: 'all', scheduledAt: '' });
  };

  return (
    <div className="bg-cream min-h-screen">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-10 gap-4">
          <div>
            <div className="gold-divider mb-3 justify-start">
              <span className="text-xs tracking-[0.4em] uppercase">Admin · Campaigns</span>
            </div>
            <h1 className="font-serif text-5xl text-ink">Multi-channel Campaigns</h1>
            <p className="mt-2 text-muted">
              Schedule Email + SMS campaigns targeting specific guest groups.
            </p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="px-6 py-3 rounded-full bg-wine text-ivory text-xs tracking-[0.2em] uppercase hover:bg-ink transition"
          >
            + New Campaign
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          {['all', 'email', 'sms', 'both', 'draft', 'scheduled', 'sent'].map((f) => (
            <span
              key={f}
              className="px-4 py-2 text-xs uppercase tracking-[0.2em] rounded-full border border-gold/30 text-muted"
            >
              {f}
            </span>
          ))}
        </div>

        {/* Campaigns table */}
        <div className="glass-card rounded-2xl overflow-hidden">
          <table className="w-full">
            <thead className="bg-cream">
              <tr className="text-left text-xs uppercase tracking-[0.2em] text-muted">
                <th className="px-6 py-4">Campaign</th>
                <th className="px-6 py-4">Channel</th>
                <th className="px-6 py-4">Audience</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Sent</th>
                <th className="px-6 py-4">Created</th>
              </tr>
            </thead>
            <tbody>
              {campaigns.map((c) => (
                <tr key={c.id} className="border-t border-gold/10 hover:bg-ivory/50 transition">
                  <td className="px-6 py-4">
                    <div className="font-medium text-ink">{c.name}</div>
                    <div className="text-xs text-muted mt-0.5 truncate max-w-xs">{c.subject || c.message.slice(0, 50)}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 text-[10px] uppercase tracking-[0.2em] rounded-full ${
                        c.channel === 'email'
                          ? 'bg-wine/10 text-wine'
                          : c.channel === 'sms'
                          ? 'bg-gold/20 text-gold'
                          : 'bg-ink/10 text-ink'
                      }`}
                    >
                      {c.channel === 'email' ? '✉' : c.channel === 'sms' ? '◈' : '◆'} {c.channel}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm capitalize text-ink">{c.targetGroup}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 text-[10px] uppercase tracking-[0.2em] rounded-full ${
                        c.status === 'sent'
                          ? 'bg-green-100 text-green-700'
                          : c.status === 'scheduled'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {c.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-serif text-lg text-ink">{c.sentCount}</td>
                  <td className="px-6 py-4 text-xs text-muted">
                    {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* New Campaign Modal */}
        {showForm && (
          <div className="fixed inset-0 z-50 bg-ink/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setShowForm(false)}>
            <form onSubmit={handleCreate} className="bg-ivory rounded-2xl p-8 max-w-lg w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
              <h2 className="font-serif text-3xl text-ink mb-6">New Campaign</h2>
              <div className="space-y-4">
                <div>
                  <label className="text-xs uppercase tracking-[0.2em] text-muted block mb-2">Campaign Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 bg-transparent border border-gold/30 rounded-lg focus:border-gold focus:outline-none"
                    placeholder="RSVP Reminder"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-[0.2em] text-muted block mb-2">Subject / First Line</label>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full px-4 py-3 bg-transparent border border-gold/30 rounded-lg focus:border-gold focus:outline-none"
                    placeholder="Don't forget to RSVP!"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-[0.2em] text-muted block mb-2">Message</label>
                  <textarea
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 bg-transparent border border-gold/30 rounded-lg focus:border-gold focus:outline-none"
                    placeholder="We're so excited to celebrate with you..."
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs uppercase tracking-[0.2em] text-muted block mb-2">Channel</label>
                    <select
                      value={form.channel}
                      onChange={(e) => setForm({ ...form, channel: e.target.value as 'email' | 'sms' | 'both' })}
                      className="w-full px-4 py-3 bg-ivory border border-gold/30 rounded-lg focus:border-gold focus:outline-none"
                    >
                      <option value="both">Email + SMS</option>
                      <option value="email">Email only</option>
                      <option value="sms">SMS only</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-[0.2em] text-muted block mb-2">Audience</label>
                    <select
                      value={form.targetGroup}
                      onChange={(e) => setForm({ ...form, targetGroup: e.target.value })}
                      className="w-full px-4 py-3 bg-ivory border border-gold/30 rounded-lg focus:border-gold focus:outline-none"
                    >
                      <option value="all">All guests</option>
                      <option value="pending">Pending RSVPs</option>
                      <option value="family">Family</option>
                      <option value="friends">Friends</option>
                      <option value="colleagues">Colleagues</option>
                      <option value="college">College</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-xs uppercase tracking-[0.2em] text-muted block mb-2">
                    Schedule (leave blank to save as draft)
                  </label>
                  <input
                    type="datetime-local"
                    value={form.scheduledAt}
                    onChange={(e) => setForm({ ...form, scheduledAt: e.target.value })}
                    className="w-full px-4 py-3 bg-transparent border border-gold/30 rounded-lg focus:border-gold focus:outline-none"
                  />
                </div>
              </div>
              <div className="mt-6 flex gap-3">
                <button type="button" onClick={() => setShowForm(false)} className="flex-1 py-3 rounded-full border border-gold/30 text-muted hover:border-gold transition text-sm tracking-[0.2em] uppercase">
                  Cancel
                </button>
                <button type="submit" className="flex-1 py-3 rounded-full bg-wine text-ivory text-sm tracking-[0.2em] uppercase hover:bg-ink transition">
                  Create Campaign
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

const DEFAULT_CAMPAIGNS: Campaign[] = [
  { id: 1, name: 'Save the Date — Official', subject: 'You\'re invited · June 15, 2024', message: 'We\'re getting married! Save the date.', channel: 'both', targetGroup: 'all', status: 'sent', sentCount: 128 },
  { id: 2, name: 'Week-1 Reminder', subject: 'One week to go!', message: 'Can\'t wait to see you this Saturday.', channel: 'email', targetGroup: 'all', status: 'sent', sentCount: 112 },
  { id: 3, name: 'Sangeet Night — SMS', subject: '', message: 'Sangeet night at 7 PM tomorrow! Don\'t miss it.', channel: 'sms', targetGroup: 'family', status: 'sent', sentCount: 48 },
  { id: 4, name: 'RSVP Follow-up', subject: 'Have you RSVP\'d yet?', message: 'We\'d love to hear from you.', channel: 'email', targetGroup: 'pending', status: 'scheduled', scheduledAt: '2024-06-10T10:00', sentCount: 0 },
  { id: 5, name: 'Final Week Itinerary', subject: 'Your complete wedding itinerary', message: 'Here\'s what to expect this week.', channel: 'both', targetGroup: 'all', status: 'draft', sentCount: 0 },
  { id: 6, name: 'Thank You — Post-Wedding', subject: 'Thank you for celebrating with us', message: 'We had the best day of our lives.', channel: 'email', targetGroup: 'all', status: 'draft', sentCount: 0 },
];
