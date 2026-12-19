import React, { useState } from 'react';
import {
  Heart,
  Calendar,
  MapPin,
  Clock,
  Sparkles,
  CheckCircle2,
  Gift,
  Camera,
  Music,
  Send,
  Plane,
  Building,
  HelpCircle,
  ExternalLink,
  Users,
  ChevronRight,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  WeddingSettings,
  WeddingEvent,
  RegistryItem,
  LivePhotoUpload,
  WeddingGuest,
} from '../../types';

interface WeddingWebsiteProps {
  settings: WeddingSettings;
  events: WeddingEvent[];
  registry: RegistryItem[];
  livePhotos: LivePhotoUpload[];
  onRsvpSubmit: (guestData: Partial<WeddingGuest>) => Promise<void>;
  onContributeRegistry: (itemId: string, amount: number) => void;
  onLikeLivePhoto: (id: string) => void;
  onOpenLiveDropModal: () => void;
  onNavigateToAlbum: () => void;
}

export const WeddingWebsite: React.FC<WeddingWebsiteProps> = ({
  settings,
  events,
  registry,
  livePhotos,
  onRsvpSubmit,
  onContributeRegistry,
  onLikeLivePhoto,
  onOpenLiveDropModal,
  onNavigateToAlbum,
}) => {
  // RSVP Form state
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpEmail, setRsvpEmail] = useState('');
  const [rsvpStatus, setRsvpStatus] = useState<'Attending' | 'Declined'>('Attending');
  const [hasPlusOne, setHasPlusOne] = useState(false);
  const [plusOneName, setPlusOneName] = useState('');
  const [dietary, setDietary] = useState('Standard Tasting Menu');
  const [allergies, setAllergies] = useState('');
  const [songRequest, setSongRequest] = useState('');
  const [rsvpSubmitting, setRsvpSubmitting] = useState(false);
  const [rsvpSuccess, setRsvpSuccess] = useState(false);

  // Registry contribute modal
  const [selectedRegistryItem, setSelectedRegistryItem] = useState<RegistryItem | null>(null);
  const [pledgeAmount, setPledgeAmount] = useState<number>(100);
  const [pledgeName, setPledgeName] = useState('');

  // Countdown calculations
  const eventDate = new Date(settings.eventDate);
  const now = new Date();
  const diffTime = eventDate.getTime() - now.getTime();
  const days = Math.max(0, Math.floor(diffTime / (1000 * 60 * 60 * 24)));
  const hours = Math.max(0, Math.floor((diffTime / (1000 * 60 * 60)) % 24));
  const minutes = Math.max(0, Math.floor((diffTime / 1000 / 60) % 60));

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rsvpName.trim()) return;

    setRsvpSubmitting(true);
    try {
      await onRsvpSubmit({
        name: rsvpName,
        email: rsvpEmail,
        status: rsvpStatus,
        plusOneAllowed: hasPlusOne,
        plusOneAttending: hasPlusOne,
        plusOneName: hasPlusOne ? plusOneName : undefined,
        dietaryPreferences: dietary,
        allergies: allergies || 'None',
        songRequest,
      });

      setRsvpSuccess(true);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#f43f5e', '#fb7185', '#fda4af', '#fbbf24'],
      });
    } catch (err) {
      console.error(err);
    } finally {
      setRsvpSubmitting(false);
    }
  };

  const handlePledgeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRegistryItem) return;
    onContributeRegistry(selectedRegistryItem.id, pledgeAmount);
    setSelectedRegistryItem(null);
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#10b981', '#34d399', '#6ee7b7'],
    });
  };

  return (
    <div className="w-full bg-[#FCFAF8] text-neutral-900 selection:bg-rose-100">
      {/* ================= HERO SECTION ================= */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden px-4 py-20">
        {/* Background Image with warm overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=2000&q=85"
            alt="Elena and Julian Sunset"
            className="w-full h-full object-cover object-center filter brightness-[0.88] saturate-[0.95]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-[#FCFAF8]" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto text-center text-white px-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-xs tracking-widest uppercase mb-6 font-medium">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Celebrate Love in Ravello</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif-luxury font-light tracking-tight leading-none mb-6 drop-shadow-md">
            {settings.coupleNames}
          </h1>

          <p className="text-lg sm:text-xl font-light text-neutral-100 max-w-2xl mx-auto mb-8 tracking-wide">
            {settings.venueFull}
            <br />
            <span className="text-amber-200/90 font-normal">October 18, 2026</span>
          </p>

          {/* Countdown timer */}
          <div className="grid grid-cols-3 gap-3 sm:gap-6 max-w-xs sm:max-w-sm mx-auto mb-10">
            <div className="p-3.5 rounded-2xl bg-black/40 backdrop-blur-md border border-white/15">
              <div className="text-2xl sm:text-3xl font-serif-luxury font-medium text-white">{days}</div>
              <div className="text-[10px] tracking-wider uppercase text-neutral-300 mt-1">Days</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-black/40 backdrop-blur-md border border-white/15">
              <div className="text-2xl sm:text-3xl font-serif-luxury font-medium text-white">{hours}</div>
              <div className="text-[10px] tracking-wider uppercase text-neutral-300 mt-1">Hours</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-black/40 backdrop-blur-md border border-white/15">
              <div className="text-2xl sm:text-3xl font-serif-luxury font-medium text-white">{minutes}</div>
              <div className="text-[10px] tracking-wider uppercase text-neutral-300 mt-1">Mins</div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#rsvp-section"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-neutral-900 text-sm font-semibold tracking-wide hover:bg-neutral-100 transition shadow-lg flex items-center justify-center gap-2"
            >
              <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
              RSVP for the Celebration
            </a>
            <button
              onClick={onNavigateToAlbum}
              className="w-full sm:w-auto px-7 py-4 rounded-full bg-white/15 backdrop-blur-md border border-white/30 text-white text-sm font-medium tracking-wide hover:bg-white/25 transition flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              View Curated AI Photo Album
            </button>
          </div>
        </div>
      </section>

      {/* ================= OUR STORY SECTION ================= */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="text-xs font-semibold uppercase tracking-widest text-rose-800/80 mb-2">Our Journey</div>
          <h2 className="text-3xl sm:text-5xl font-serif-luxury text-neutral-900">{settings.storyTitle}</h2>
          <div className="w-16 h-0.5 bg-rose-300 mx-auto mt-4 mb-6"></div>
          <p className="text-neutral-600 max-w-2xl mx-auto leading-relaxed text-base sm:text-lg">
            {settings.storyDescription}
          </p>
        </div>

        {/* Story Milestones */}
        <div className="space-y-12 sm:space-y-16">
          <div className="flex flex-col md:flex-row items-center gap-8 bg-white p-6 sm:p-8 rounded-3xl border border-neutral-200/80 shadow-xs">
            <div className="w-full md:w-1/2 aspect-4/3 rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80"
                alt="Autumn in Paris"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-full md:w-1/2">
              <div className="text-xs font-semibold uppercase text-rose-600 tracking-wider mb-2">October 2019 · Paris</div>
              <h3 className="text-2xl font-serif-luxury font-medium text-neutral-900 mb-3">A Rainy Table in Montmartre</h3>
              <p className="text-neutral-600 leading-relaxed text-sm sm:text-base">
                Both seeking refuge from sudden autumn rain under the brass awning of a small café, we shared a single table and three hours of conversation about typography, architectural ruins, and homemade pasta.
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row-reverse items-center gap-8 bg-white p-6 sm:p-8 rounded-3xl border border-neutral-200/80 shadow-xs">
            <div className="w-full md:w-1/2 aspect-4/3 rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80"
                alt="Ravello Proposal"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-full md:w-1/2">
              <div className="text-xs font-semibold uppercase text-rose-600 tracking-wider mb-2">May 2025 · Amalfi Coast</div>
              <h3 className="text-2xl font-serif-luxury font-medium text-neutral-900 mb-3">On the Terrazza dell’Infinito</h3>
              <p className="text-neutral-600 leading-relaxed text-sm sm:text-base">
                Julian surprised Elena at sunset along the marble busts of Villa Cimbrone overlooking the sea. With tears in our eyes and an antique sapphire in hand, the easiest “Yes” in history echoed over the Mediterranean.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SCHEDULE OF EVENTS ================= */}
      <section className="py-20 bg-neutral-100/70 border-y border-neutral-200/80 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-2">The Weekend</div>
            <h2 className="text-3xl sm:text-5xl font-serif-luxury text-neutral-900">Schedule of Celebrations</h2>
            <p className="text-neutral-600 max-w-xl mx-auto mt-3 text-sm sm:text-base">
              Each moment is thoughtfully timed so our loved ones can savor both Italian repose and spirited festivities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {events.map((evt, idx) => (
              <div
                key={evt.id}
                className="bg-white p-6 sm:p-7 rounded-3xl border border-neutral-200/80 shadow-xs hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-medium border border-rose-200/60">
                      <Clock className="w-3 h-3 text-rose-500" />
                      {evt.time}
                    </span>
                    <span className="text-xs text-neutral-400 font-medium">Part 0{idx + 1}</span>
                  </div>

                  <h3 className="text-2xl font-serif-luxury font-medium text-neutral-900 mb-2">{evt.title}</h3>
                  <div className="text-xs font-medium text-neutral-500 mb-3">{evt.date}</div>

                  <p className="text-neutral-600 text-sm leading-relaxed mb-4">{evt.description}</p>
                </div>

                <div className="pt-4 border-t border-neutral-100 space-y-2 text-xs text-neutral-600">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-neutral-800">{evt.venueName}</strong>
                      <div className="text-neutral-500">{evt.address}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-neutral-500">
                    <span className="font-semibold text-neutral-700">Attire:</span>
                    <span>{evt.dressCode}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TRAVEL & STAY GUIDE ================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-2">Guest Logistics</div>
          <h2 className="text-3xl sm:text-5xl font-serif-luxury text-neutral-900">Travel & Accommodation</h2>
          <p className="text-neutral-600 max-w-xl mx-auto mt-3 text-sm sm:text-base">
            Ravello sits atop the cliffs of the Amalfi coast. Here is everything you need for effortless arrival.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white rounded-3xl border border-neutral-200/80 shadow-xs">
            <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center mb-4">
              <Plane className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-serif-luxury font-medium text-neutral-900 mb-2">Nearest Airport</h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Fly into <strong>Naples International Airport (NAP)</strong> (approx. 70 mins by private car to Ravello) or <strong>Rome Fiumicino (FCO)</strong> with a high-speed train connection to Salerno.
            </p>
          </div>

          <div className="p-6 bg-white rounded-3xl border border-neutral-200/80 shadow-xs">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4">
              <Building className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-serif-luxury font-medium text-neutral-900 mb-2">Curated Hotels</h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              We have held room blocks under <strong>#ThorneVance</strong> at <em>Hotel Rufolo</em>, <em>Villa Maria</em>, and <em>Palazzo Avino</em>. Early booking is strongly advised.
            </p>
          </div>

          <div className="p-6 bg-white rounded-3xl border border-neutral-200/80 shadow-xs">
            <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-700 flex items-center justify-center mb-4">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-serif-luxury font-medium text-neutral-900 mb-2">Private Shuttles</h3>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Complimentary group shuttles will run between Naples Centrale and Ravello town square on Friday afternoon and Sunday morning.
            </p>
          </div>
        </div>
      </section>

      {/* ================= INTERACTIVE RSVP SECTION ================= */}
      <section id="rsvp-section" className="py-24 bg-rose-50/40 border-t border-rose-100/70 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-semibold tracking-wider uppercase mb-3">
              RSVP by September 1st, 2026
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif-luxury text-neutral-900">Will You Join Us?</h2>
            <p className="text-neutral-600 mt-2 text-sm">
              Please let us know your attendance, dinner choices, and party size so we may welcome you warmly.
            </p>
          </div>

          <div className="bg-white p-6 sm:p-10 rounded-3xl border border-neutral-200/80 shadow-lg">
            {rsvpSuccess ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-serif-luxury font-medium text-neutral-900 mb-2">
                  Thank You, {rsvpName}!
                </h3>
                <p className="text-neutral-600 text-sm max-w-md mx-auto mb-6">
                  {rsvpStatus === 'Attending'
                    ? 'Your RSVP has been confirmed! We cannot wait to celebrate under the Amalfi stars together.'
                    : 'We will miss you deeply, but thank you for letting us know and sending your blessings!'}
                </p>
                <button
                  onClick={() => setRsvpSuccess(false)}
                  className="text-xs font-semibold text-rose-700 hover:text-rose-900 underline underline-offset-4"
                >
                  Submit another RSVP or update details
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={rsvpName}
                    onChange={(e) => setRsvpName(e.target.value)}
                    placeholder="e.g. Sofia Vance or David Thorne"
                    className="w-full px-4 py-3 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={rsvpEmail}
                      onChange={(e) => setRsvpEmail(e.target.value)}
                      placeholder="your.email@domain.com"
                      className="w-full px-4 py-3 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-2">
                      Attendance Status *
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setRsvpStatus('Attending')}
                        className={`py-3 px-3 rounded-xl text-xs font-medium border text-center transition ${
                          rsvpStatus === 'Attending'
                            ? 'bg-rose-50 border-rose-500 text-rose-800 font-semibold ring-1 ring-rose-500'
                            : 'border-neutral-200 text-neutral-600 hover:bg-neutral-50'
                        }`}
                      >
                        Joyfully Accept
                      </button>
                      <button
                        type="button"
                        onClick={() => setRsvpStatus('Declined')}
                        className={`py-3 px-3 rounded-xl text-xs font-medium border text-center transition ${
                          rsvpStatus === 'Declined'
                            ? 'bg-neutral-100 border-neutral-400 text-neutral-800 font-semibold'
                            : 'border-neutral-200 text-neutral-600 hover:bg-neutral-50'
                        }`}
                      >
                        Regretfully Decline
                      </button>
                    </div>
                  </div>
                </div>

                {rsvpStatus === 'Attending' && (
                  <>
                    {/* Plus-one toggle */}
                    <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200/80">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-xs font-semibold text-neutral-800">Bringing a Plus-One / Partner?</div>
                          <div className="text-[11px] text-neutral-500">Includes companion in headcounts & seating</div>
                        </div>
                        <input
                          type="checkbox"
                          checked={hasPlusOne}
                          onChange={(e) => setHasPlusOne(e.target.checked)}
                          className="w-4 h-4 text-rose-600 rounded border-neutral-300 focus:ring-rose-500"
                        />
                      </div>

                      {hasPlusOne && (
                        <div className="mt-3 pt-3 border-t border-neutral-200">
                          <label className="block text-xs font-medium text-neutral-700 mb-1">
                            Plus-One Full Name
                          </label>
                          <input
                            type="text"
                            value={plusOneName}
                            onChange={(e) => setPlusOneName(e.target.value)}
                            placeholder="Companion's full name"
                            className="w-full px-3 py-2 rounded-lg border border-neutral-300 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                          />
                        </div>
                      )}
                    </div>

                    {/* Dining & Allergies */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-2">
                          Dinner Course Preference
                        </label>
                        <select
                          value={dietary}
                          onChange={(e) => setDietary(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                        >
                          <option value="Standard Tasting Menu">Coastal Seafood & Roast Veal Tasting</option>
                          <option value="Vegetarian">Campania Artisanal Vegetarian</option>
                          <option value="Vegan">Southern Italian Plant-Based Vegan</option>
                          <option value="Gluten-Free">Gluten-Free Chef’s Tasting</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-2">
                          Specific Allergies
                        </label>
                        <input
                          type="text"
                          value={allergies}
                          onChange={(e) => setAllergies(e.target.value)}
                          placeholder="e.g. Shellfish, Peanuts, Dairy (or None)"
                          className="w-full px-4 py-3 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                        />
                      </div>
                    </div>

                    {/* Song Request */}
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 uppercase tracking-wider mb-2">
                        Song Request for the Dance Floor 🎶
                      </label>
                      <input
                        type="text"
                        value={songRequest}
                        onChange={(e) => setSongRequest(e.target.value)}
                        placeholder="e.g. Earth Wind & Fire - September"
                        className="w-full px-4 py-3 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                      />
                    </div>
                  </>
                )}

                <button
                  type="submit"
                  disabled={rsvpSubmitting}
                  className="w-full py-4 rounded-xl bg-rose-600 text-white font-semibold text-sm hover:bg-rose-700 transition shadow-md flex items-center justify-center gap-2"
                >
                  {rsvpSubmitting ? (
                    <span>Submitting RSVP...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Confirm RSVP Details</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ================= CURATED REGISTRY & HONEYMOON FUND ================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="text-xs font-semibold uppercase tracking-widest text-neutral-500 mb-2">Gifts & Blessings</div>
          <h2 className="text-3xl sm:text-5xl font-serif-luxury text-neutral-900">Honeymoon & Gift Registry</h2>
          <p className="text-neutral-600 max-w-xl mx-auto mt-3 text-sm sm:text-base">
            Your presence at our wedding is the greatest gift of all. For those wishing to honor us with a token, we have curated honeymoon memories and artisan home treasures.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {registry.map((item) => {
            const percent = Math.min(100, Math.round((item.fundedAmount / item.targetAmount) * 100));
            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl border border-neutral-200/80 overflow-hidden shadow-xs hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className="h-48 overflow-hidden relative">
                    <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-xs text-[10px] font-semibold text-neutral-800 uppercase tracking-wider">
                      {item.category}
                    </span>
                  </div>

                  <div className="p-5">
                    <h3 className="text-lg font-serif-luxury font-medium text-neutral-900 mb-2">{item.title}</h3>
                    <p className="text-xs text-neutral-600 line-clamp-2 leading-relaxed mb-4">
                      {item.description}
                    </p>

                    {/* Progress Bar */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-medium">
                        <span className="text-emerald-700 font-semibold">${item.fundedAmount} raised</span>
                        <span className="text-neutral-500">${item.targetAmount} goal</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-neutral-100 overflow-hidden">
                        <div
                          className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <button
                    onClick={() => setSelectedRegistryItem(item)}
                    className="w-full py-2.5 rounded-xl border border-neutral-300 text-xs font-semibold text-neutral-800 hover:bg-neutral-50 hover:border-neutral-400 transition flex items-center justify-center gap-1.5"
                  >
                    <Gift className="w-3.5 h-3.5 text-rose-500" />
                    <span>Contribute to Gift</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= LIVE GUEST PHOTO WALL (Forkuku style) ================= */}
      <section className="py-20 bg-neutral-900 text-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-medium text-amber-300 mb-2">
                <Camera className="w-3.5 h-3.5" />
                <span>Live Event Photo Drop</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif-luxury font-light">The Guests’ Live Lens</h2>
              <p className="text-neutral-400 text-xs sm:text-sm mt-1">
                Scan the QR code during the wedding or tap upload to share candid memories instantly to the live wall.
              </p>
            </div>

            <button
              onClick={onOpenLiveDropModal}
              className="px-6 py-3 rounded-full bg-rose-500 hover:bg-rose-600 text-white font-semibold text-xs tracking-wide transition shadow-lg flex items-center gap-2 shrink-0"
            >
              <Camera className="w-4 h-4" />
              <span>Drop a Photo Now</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {livePhotos.map((photo) => (
              <div
                key={photo.id}
                className="bg-neutral-800/80 rounded-2xl border border-neutral-700/80 overflow-hidden group shadow-md"
              >
                <div className="aspect-4/3 relative overflow-hidden bg-neutral-950">
                  <img
                    src={photo.url}
                    alt={photo.caption || 'Live photo'}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <button
                    onClick={() => onLikeLivePhoto(photo.id)}
                    className="absolute top-3 right-3 px-2.5 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-white text-xs flex items-center gap-1.5 hover:bg-rose-600 transition"
                  >
                    <Heart className="w-3.5 h-3.5 fill-rose-400 text-rose-400" />
                    <span>{photo.likes}</span>
                  </button>
                </div>
                <div className="p-4">
                  <div className="text-xs font-semibold text-rose-300">{photo.uploaderName}</div>
                  {photo.caption && <p className="text-xs text-neutral-300 mt-1">{photo.caption}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= REGISTRY CONTRIBUTE MODAL ================= */}
      {selectedRegistryItem && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full border border-neutral-200 shadow-2xl">
            <h3 className="text-2xl font-serif-luxury font-medium text-neutral-900 mb-1">
              Contribute to Gift
            </h3>
            <p className="text-xs text-neutral-600 mb-4">{selectedRegistryItem.title}</p>

            <form onSubmit={handlePledgeSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={pledgeName}
                  onChange={(e) => setPledgeName(e.target.value)}
                  placeholder="e.g. Uncle Marcus or The Miller Family"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">Pledge Amount ($USD)</label>
                <div className="grid grid-cols-4 gap-2 mb-2">
                  {[50, 100, 200, 500].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setPledgeAmount(amt)}
                      className={`py-2 rounded-lg text-xs font-medium border transition ${
                        pledgeAmount === amt
                          ? 'bg-rose-50 border-rose-500 text-rose-700 font-semibold'
                          : 'border-neutral-200 text-neutral-600'
                      }`}
                    >
                      ${amt}
                    </button>
                  ))}
                </div>
                <input
                  type="number"
                  min={10}
                  value={pledgeAmount}
                  onChange={(e) => setPledgeAmount(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/20"
                />
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setSelectedRegistryItem(null)}
                  className="flex-1 py-3 rounded-xl border border-neutral-300 text-xs font-medium text-neutral-700 hover:bg-neutral-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 shadow-md"
                >
                  Send Pledge Blessing
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
