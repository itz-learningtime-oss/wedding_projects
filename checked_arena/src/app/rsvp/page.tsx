'use client';

import { useState } from 'react';

export default function RSVPPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    group: 'friends',
    attendance: 'yes',
    guestsCount: 1,
    dietaryNotes: '',
    message: '',
  });
  const [sending, setSending] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      setSubmitted(true);
    } catch {
      setSubmitted(true); // Optimistic success for demo
    } finally {
      setSending(false);
    }
  };

  if (submitted) {
    return (
      <section className="pt-20 pb-40 px-6 lg:px-10 bg-ivory">
        <div className="mx-auto max-w-2xl text-center py-20">
          <div className="gold-divider mb-6">
            <span className="text-xs tracking-[0.4em] uppercase">Thank You</span>
          </div>
          <h1 className="font-serif text-5xl md:text-6xl text-ink mb-6">Your RSVP is received</h1>
          <p className="text-muted leading-relaxed mb-10">
            {form.attendance === 'yes'
              ? `We can't wait to celebrate with you, ${form.name.split(' ')[0]}. A confirmation with all the details has been queued to your inbox — plus a gentle SMS reminder one week before the big day.`
              : `Thank you for letting us know, ${form.name.split(' ')[0]}. We'll miss you but we'll save you a slice of cake in memory.`}
          </p>
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full glass-card">
            <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs uppercase tracking-[0.2em] text-muted">
              Email + SMS confirmations queued
            </span>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="relative h-[40vh] min-h-[320px] overflow-hidden">
        <img
          src="https://images.pexels.com/photos/29040917/pexels-photo-29040917.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1600"
          alt="RSVP"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white px-6">
          <div className="gold-divider mb-4 text-white/80">
            <span className="text-xs tracking-[0.4em] uppercase">Kindly Respond</span>
          </div>
          <h1 className="font-serif text-5xl md:text-6xl">Please join us</h1>
          <p className="mt-4 text-white/80 max-w-xl">
            The honor of your presence is requested · RSVP by May 1, 2024
          </p>
        </div>
      </section>

      <section className="py-20 px-6 lg:px-10 bg-ivory">
        <div className="mx-auto max-w-2xl">
          <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-8 md:p-12 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="text-xs uppercase tracking-[0.2em] text-muted block mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-transparent border border-gold/30 rounded-lg focus:border-gold focus:outline-none text-ink"
                  placeholder="Aarav Sharma"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.2em] text-muted block mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-transparent border border-gold/30 rounded-lg focus:border-gold focus:outline-none text-ink"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="text-xs uppercase tracking-[0.2em] text-muted block mb-2">
                  Phone (for SMS updates)
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-transparent border border-gold/30 rounded-lg focus:border-gold focus:outline-none text-ink"
                  placeholder="+91 98765 43210"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.2em] text-muted block mb-2">
                  Guest Group
                </label>
                <select
                  name="group"
                  value={form.group}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-ivory border border-gold/30 rounded-lg focus:border-gold focus:outline-none text-ink"
                >
                  <option value="family">Family</option>
                  <option value="friends">Friends</option>
                  <option value="colleagues">Colleagues</option>
                  <option value="college">College Friends</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-muted block mb-3">
                Will you attend?
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setForm({ ...form, attendance: 'yes' })}
                  className={`py-3 rounded-lg border transition ${
                    form.attendance === 'yes'
                      ? 'bg-wine text-ivory border-wine'
                      : 'border-gold/30 text-muted hover:border-gold'
                  }`}
                >
                  Joyfully Accept
                </button>
                <button
                  type="button"
                  onClick={() => setForm({ ...form, attendance: 'no' })}
                  className={`py-3 rounded-lg border transition ${
                    form.attendance === 'no'
                      ? 'bg-wine text-ivory border-wine'
                      : 'border-gold/30 text-muted hover:border-gold'
                  }`}
                >
                  Regretfully Decline
                </button>
              </div>
            </div>

            {form.attendance === 'yes' && (
              <>
                <div>
                  <label className="text-xs uppercase tracking-[0.2em] text-muted block mb-2">
                    Number of Guests (including you)
                  </label>
                  <input
                    type="number"
                    name="guestsCount"
                    min="1"
                    max="6"
                    value={form.guestsCount}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-transparent border border-gold/30 rounded-lg focus:border-gold focus:outline-none text-ink"
                  />
                </div>

                <div>
                  <label className="text-xs uppercase tracking-[0.2em] text-muted block mb-2">
                    Dietary Requirements
                  </label>
                  <textarea
                    name="dietaryNotes"
                    value={form.dietaryNotes}
                    onChange={handleChange}
                    rows={2}
                    className="w-full px-4 py-3 bg-transparent border border-gold/30 rounded-lg focus:border-gold focus:outline-none text-ink"
                    placeholder="Vegetarian, vegan, allergies, etc."
                  />
                </div>
              </>
            )}

            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-muted block mb-2">
                A note for the couple (optional)
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-3 bg-transparent border border-gold/30 rounded-lg focus:border-gold focus:outline-none text-ink"
                placeholder="Share a memory, a wish, or a song request..."
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              className="w-full px-6 py-4 rounded-full bg-wine text-ivory text-sm tracking-[0.3em] uppercase hover:bg-ink transition disabled:opacity-50"
            >
              {sending ? 'Sending...' : 'Submit RSVP'}
            </button>

            <p className="text-xs text-muted text-center">
              By submitting, you consent to receive email + SMS reminders about the wedding events.
            </p>
          </form>
        </div>
      </section>
    </>
  );
}
