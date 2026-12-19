import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { WeddingWebsite } from './components/wedding/WeddingWebsite';
import { AlbumCurator } from './components/album/AlbumCurator';
import { PrintStudio } from './components/print/PrintStudio';
import { AdminDashboard } from './components/admin/AdminDashboard';
import {
  WeddingSettings,
  WeddingEvent,
  RegistryItem,
  LivePhotoUpload,
  WeddingGuest,
  PhotoItem,
  AlbumSpread,
  CampaignMessage,
  PrintOrderSpec,
} from './types';
import {
  mockWeddingSettings,
  mockEvents,
  mockPhotos,
  mockAlbumSpreads,
  mockGuests,
  mockCampaigns,
  mockPrintSpec,
  mockRegistryItems,
  mockLivePhotos,
} from './data/mockData';
import { Camera, X, Upload, CheckCircle2, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function App() {
  const [currentTab, setCurrentTab] = useState<'website' | 'album' | 'print' | 'admin'>('website');

  // Core App State
  const [settings, setSettings] = useState<WeddingSettings>(mockWeddingSettings);
  const [events, setEvents] = useState<WeddingEvent[]>(mockEvents);
  const [registry, setRegistry] = useState<RegistryItem[]>(mockRegistryItems);
  const [livePhotos, setLivePhotos] = useState<LivePhotoUpload[]>(mockLivePhotos);
  const [photos, setPhotos] = useState<PhotoItem[]>(mockPhotos);
  const [spreads, setSpreads] = useState<AlbumSpread[]>(mockAlbumSpreads);
  const [guests, setGuests] = useState<WeddingGuest[]>(mockGuests);
  const [campaigns, setCampaigns] = useState<CampaignMessage[]>(mockCampaigns);
  const [printSpec, setPrintSpec] = useState<PrintOrderSpec>(mockPrintSpec);

  // Live Drop Modal for Guests
  const [showLiveDropModal, setShowLiveDropModal] = useState<boolean>(false);
  const [dropUploaderName, setDropUploaderName] = useState<string>('');
  const [dropPhotoUrl, setDropPhotoUrl] = useState<string>('');
  const [dropCaption, setDropCaption] = useState<string>('');
  const [dropTableNumber, setDropTableNumber] = useState<string>('Table 4');

  // Fetch initial data from server if available
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [settingsRes, guestsRes, photosRes, eventsRes, liveRes] = await Promise.allSettled([
          fetch('/api/settings'),
          fetch('/api/guests'),
          fetch('/api/photos'),
          fetch('/api/events'),
          fetch('/api/live-photos'),
        ]);

        if (settingsRes.status === 'fulfilled' && settingsRes.value.ok) {
          const s = await settingsRes.value.json();
          if (s) setSettings((prev) => ({ ...prev, ...s }));
        }
        if (guestsRes.status === 'fulfilled' && guestsRes.value.ok) {
          const g = await guestsRes.value.json();
          if (Array.isArray(g) && g.length > 0) setGuests(g);
        }
        if (photosRes.status === 'fulfilled' && photosRes.value.ok) {
          const p = await photosRes.value.json();
          if (Array.isArray(p) && p.length > 0) setPhotos(p);
        }
        if (eventsRes.status === 'fulfilled' && eventsRes.value.ok) {
          const ev = await eventsRes.value.json();
          if (Array.isArray(ev) && ev.length > 0) setEvents(ev);
        }
        if (liveRes.status === 'fulfilled' && liveRes.value.ok) {
          const lp = await liveRes.value.json();
          if (Array.isArray(lp) && lp.length > 0) setLivePhotos(lp);
        }
      } catch (err) {
        console.warn('Using local mock data state:', err);
      }
    };
    fetchData();
  }, []);

  // Handler for RSVP submission from Wedding Website
  const handleRsvpSubmit = async (guestData: Partial<WeddingGuest>) => {
    try {
      const res = await fetch('/api/guests/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(guestData),
      });

      if (res.ok) {
        const data = await res.json();
        const updatedGuest = data.guest;

        setGuests((prev) => {
          const exists = prev.some((g) => g.id === updatedGuest.id);
          if (exists) {
            return prev.map((g) => (g.id === updatedGuest.id ? updatedGuest : g));
          } else {
            return [updatedGuest, ...prev];
          }
        });
      } else {
        // Fallback local update
        const newGuest: WeddingGuest = {
          id: `g-${Date.now()}`,
          name: guestData.name || 'Anonymous Guest',
          email: guestData.email || '',
          phone: guestData.phone || '',
          group: 'Close Friends',
          status: guestData.status || 'Attending',
          plusOneAllowed: true,
          plusOneAttending: guestData.plusOneAttending,
          plusOneName: guestData.plusOneName,
          dietaryPreferences: guestData.dietaryPreferences || 'Standard',
          allergies: guestData.allergies || 'None',
          tableAssignment: 'Table 4 - Rose Arbor',
          songRequest: guestData.songRequest,
          rsvpDate: new Date().toISOString(),
        };
        setGuests((prev) => [newGuest, ...prev]);
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Handler for Registry Contribution
  const handleContributeRegistry = (itemId: string, amount: number) => {
    setRegistry((prev) =>
      prev.map((item) =>
        item.id === itemId
          ? {
              ...item,
              fundedAmount: Math.min(item.targetAmount, item.fundedAmount + amount),
              contributedByCount: item.contributedByCount + 1,
            }
          : item
      )
    );
  };

  // Handler for Liking Live Photo
  const handleLikeLivePhoto = (id: string) => {
    setLivePhotos((prev) =>
      prev.map((p) => (p.id === id ? { ...p, likes: p.likes + 1 } : p))
    );
  };

  // Handler for Guest Live Drop Upload
  const handleGuestPhotoDrop = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dropPhotoUrl.trim() || !dropUploaderName.trim()) return;

    const newLive: LivePhotoUpload = {
      id: `live-${Date.now()}`,
      url: dropPhotoUrl,
      uploaderName: dropUploaderName,
      caption: dropCaption || 'Captured with love at Elena & Julian’s wedding!',
      timestamp: 'Just now',
      likes: 1,
    };

    setLivePhotos([newLive, ...livePhotos]);

    // Also inject into photos for curation
    const newPhoto: PhotoItem = {
      id: `p-${Date.now()}`,
      url: dropPhotoUrl,
      filename: `guest-drop-${Date.now()}.jpg`,
      timestamp: new Date().toISOString(),
      eventType: 'wedding',
      aestheticScore: 92,
      compositionGrade: 'Exceptional',
      metrics: { lighting: 90, sharpness: 93, ruleOfThirds: 89, emotion: 98 },
      detectedFaces: [{ name: dropUploaderName, role: 'Guest', confidence: 0.96 }],
      tags: ['Guest Drop', 'Candid', 'Live Wall'],
      chapter: 'The Feast & Festivities',
      narrativeCaption: dropCaption || 'A spontaneous candid moment captured by loved ones.',
      isHero: false,
      orientation: 'landscape',
      includedInPrint: true,
      likes: 1,
      commentsCount: 0,
    };
    setPhotos([newPhoto, ...photos]);

    setShowLiveDropModal(false);
    setDropPhotoUrl('');
    setDropCaption('');
    setDropUploaderName('');

    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#e11d48', '#f59e0b', '#10b981'],
    });
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-neutral-900 flex flex-col font-sans selection:bg-rose-100 selection:text-rose-900">
      {/* Top Universal Navbar */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        settings={settings}
        setSettings={setSettings}
        onOpenLiveDrop={() => setShowLiveDropModal(true)}
      />

      {/* Main Tab Content */}
      <main className="flex-1 w-full">
        {currentTab === 'website' && (
          <WeddingWebsite
            settings={settings}
            events={events}
            registry={registry}
            livePhotos={livePhotos}
            onRsvpSubmit={handleRsvpSubmit}
            onContributeRegistry={handleContributeRegistry}
            onLikeLivePhoto={handleLikeLivePhoto}
            onOpenLiveDropModal={() => setShowLiveDropModal(true)}
            onNavigateToAlbum={() => setCurrentTab('album')}
          />
        )}

        {currentTab === 'album' && (
          <AlbumCurator
            photos={photos}
            setPhotos={setPhotos}
            spreads={spreads}
            setSpreads={setSpreads}
            printSpec={printSpec}
            onNavigateToPrint={() => setCurrentTab('print')}
          />
        )}

        {currentTab === 'print' && (
          <PrintStudio
            printSpec={printSpec}
            setPrintSpec={setPrintSpec}
            spreads={spreads}
          />
        )}

        {currentTab === 'admin' && (
          <AdminDashboard
            guests={guests}
            setGuests={setGuests}
            campaigns={campaigns}
            setCampaigns={setCampaigns}
            settings={settings}
            setSettings={setSettings}
            events={events}
          />
        )}
      </main>

      {/* ================= MODAL: GUEST LIVE PHOTO DROP ================= */}
      {showLiveDropModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-neutral-200 shadow-2xl space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600">
                  <Camera className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xl font-serif-luxury font-medium text-neutral-900">
                    Live Wedding Guest Photo Drop
                  </h3>
                  <p className="text-[11px] text-neutral-500">
                    Drop your candid wedding captures directly to Elena & Julian’s live wall and AI album.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowLiveDropModal(false)}
                className="p-1.5 rounded-full text-neutral-400 hover:text-neutral-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Sample Presets */}
            <div>
              <label className="block text-[11px] font-semibold text-neutral-500 uppercase tracking-wider mb-1.5">
                Or Tap a Candid Sample
              </label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setDropPhotoUrl(
                      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=85'
                    );
                    setDropCaption('Dancing under the Amalfi moonlight! Pure magic ✨');
                  }}
                  className="p-2.5 rounded-xl bg-neutral-50 border border-neutral-200 text-left hover:bg-neutral-100 transition"
                >
                  🌙 Moonlight Terrace Dance
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDropPhotoUrl(
                      'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1200&q=85'
                    );
                    setDropCaption('The vows brought tears to all of us at Table 2!');
                  }}
                  className="p-2.5 rounded-xl bg-neutral-50 border border-neutral-200 text-left hover:bg-neutral-100 transition"
                >
                  💐 Sweet Emotional Vows
                </button>
              </div>
            </div>

            <form onSubmit={handleGuestPhotoDrop} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={dropUploaderName}
                  onChange={(e) => setDropUploaderName(e.target.value)}
                  placeholder="e.g. Sofia & Liam Vance"
                  className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs focus:ring-1 focus:ring-rose-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  Photo URL *
                </label>
                <input
                  type="url"
                  required
                  value={dropPhotoUrl}
                  onChange={(e) => setDropPhotoUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs focus:ring-1 focus:ring-rose-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    Your Table / Seating
                  </label>
                  <input
                    type="text"
                    value={dropTableNumber}
                    onChange={(e) => setDropTableNumber(e.target.value)}
                    placeholder="Table 4"
                    className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs focus:ring-1 focus:ring-rose-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">
                    Caption or Note
                  </label>
                  <input
                    type="text"
                    value={dropCaption}
                    onChange={(e) => setDropCaption(e.target.value)}
                    placeholder="Wishing you lifelong joy!"
                    className="w-full px-3 py-2 rounded-xl border border-neutral-300 text-xs focus:ring-1 focus:ring-rose-500"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-3 border-t border-neutral-100">
                <button
                  type="button"
                  onClick={() => setShowLiveDropModal(false)}
                  className="flex-1 py-2.5 rounded-xl border border-neutral-300 text-xs text-neutral-600 hover:bg-neutral-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs shadow-md flex items-center justify-center gap-1.5"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload to Live Wall</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Global Footer */}
      <footer className="bg-neutral-900 text-neutral-400 py-12 px-4 sm:px-6 lg:px-8 border-t border-neutral-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
              <Heart className="w-4 h-4" />
            </div>
            <div>
              <div className="text-white font-serif-luxury text-base">{settings.coupleNames}</div>
              <div>{settings.venueFull} · {settings.eventDate}</div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button onClick={() => setCurrentTab('website')} className="hover:text-white transition">
              Wedding Website
            </button>
            <button onClick={() => setCurrentTab('album')} className="hover:text-white transition">
              AI Album & Curation
            </button>
            <button onClick={() => setCurrentTab('print')} className="hover:text-white transition">
              Print-on-Demand Studio
            </button>
            <button onClick={() => setCurrentTab('admin')} className="hover:text-white transition">
              Guest & Campaign Admin
            </button>
          </div>

          <div className="text-neutral-500">
            Fine-Art Curated Keepsake Suite · Powered by Google Gemini AI
          </div>
        </div>
      </footer>
    </div>
  );
}
