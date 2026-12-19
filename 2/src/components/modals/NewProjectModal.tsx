import React, { useState } from 'react';
import { useStudio } from '../../context/StudioContext';
import {
  X,
  Sparkles,
  Calendar,
  MapPin,
  Heart,
  Palette,
  Check,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';
import { EventType, ExperiencePreset, VisualStylePreset } from '../../types';

interface NewProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated?: () => void;
}

const EVENT_TYPES: EventType[] = [
  'Wedding',
  'Engagement',
  'Anniversary',
  'Luxury Event',
  'Memorial',
  'Travel Memory',
  'Custom',
];

const EXPERIENCE_PRESETS: { id: ExperiencePreset; title: string; desc: string }[] = [
  {
    id: 'Cinematic Journey',
    title: 'Cinematic Journey',
    desc: 'Continuous spatial narrative with 3D tunnels, motion video transitions, and slow push zooms.',
  },
  {
    id: 'Luxury Memory Album',
    title: 'Luxury Memory Album',
    desc: 'Editorial museum layout with tactile layered prints, high-contrast typography, and gold accents.',
  },
  {
    id: 'Interactive Story',
    title: 'Interactive Story',
    desc: 'Scroll-linked documentary timeline with chapter milestones and intimate couple moments.',
  },
  {
    id: 'Custom',
    title: 'Custom Architecture',
    desc: 'Free-form chapter synthesis with bespoke scene parameter mixing.',
  },
];

const VISUAL_STYLES: { id: VisualStylePreset; title: string; desc: string; colors: string[] }[] = [
  {
    id: 'Cinematic',
    title: 'Cinematic Dark',
    desc: 'Filmic depth, deep obsidian, dramatic warm amber spotlighting.',
    colors: ['#09090b', '#18181b', '#f59e0b', '#d97706'],
  },
  {
    id: 'Luxury',
    title: 'Editorial Luxury',
    desc: 'Champagne, ivory, brushed metallic gold, and high-fashion serif fonts.',
    colors: ['#0f0e0c', '#1c1a16', '#d4af37', '#eedc82'],
  },
  {
    id: 'Royal',
    title: 'Royal Indigo',
    desc: 'Regal navy depths, gold leaf filigree, and opulent ceremonial grandeur.',
    colors: ['#0b1120', '#111827', '#fbbf24', '#38bdf8'],
  },
  {
    id: 'Dream',
    title: 'Ethereal Dream',
    desc: 'Soft lavender fog, pearl iridescence, and celestial light leaks.',
    colors: ['#120d1c', '#1e1430', '#c084fc', '#e879f9'],
  },
  {
    id: 'Modern',
    title: 'Modern Minimal',
    desc: 'High contrast monochrome, titanium silver, and clean architectural lines.',
    colors: ['#0a0a0a', '#171717', '#38bdf8', '#737373'],
  },
  {
    id: 'Heritage',
    title: 'Heirloom Heritage',
    desc: 'Deep terracotta, warm vermilion, and antique gilded heirloom warmth.',
    colors: ['#180d08', '#27140c', '#f97316', '#ea580c'],
  },
];

export const NewProjectModal: React.FC<NewProjectModalProps> = ({ isOpen, onClose, onCreated }) => {
  const { clients, createProject, createClient } = useStudio();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Form State
  const [selectedClientId, setSelectedClientId] = useState<string>('');
  const [newClientName, setNewClientName] = useState<string>('');
  const [projectName, setProjectName] = useState<string>('');
  const [eventType, setEventType] = useState<EventType>('Wedding');
  const [eventDate, setEventDate] = useState<string>('2026-09-15');
  const [partner1, setPartner1] = useState<string>('');
  const [partner2, setPartner2] = useState<string>('');
  const [location, setLocation] = useState<string>('');
  const [additionalInfo, setAdditionalInfo] = useState<string>('');
  const [experiencePreset, setExperiencePreset] = useState<ExperiencePreset>('Cinematic Journey');
  const [visualStyle, setVisualStyle] = useState<VisualStylePreset>('Luxury');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleNext = () => {
    if (step === 1 && !selectedClientId && !newClientName.trim()) {
      return;
    }
    if (step === 2 && !projectName.trim()) {
      return;
    }
    if (step < 4) {
      setStep((prev) => (prev + 1) as any);
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep((prev) => (prev - 1) as any);
    }
  };

  const handleFinish = async () => {
    setIsSubmitting(true);
    try {
      let finalClientId = selectedClientId;
      if (!finalClientId && newClientName.trim()) {
        const created = await createClient({
          name: newClientName.trim(),
          email: `${newClientName.toLowerCase().replace(/\s+/g, '.')}@example.com`,
          phone: '+1 (555) 000-0000',
          notes: 'Auto-created during project initialization',
        });
        finalClientId = created.id;
      }

      await createProject({
        clientId: finalClientId || clients[0]?.id || 'client_default',
        name: projectName.trim(),
        type: eventType,
        eventDate,
        partner1: partner1.trim(),
        partner2: partner2.trim(),
        location: location.trim(),
        additionalInfo: additionalInfo.trim(),
        experiencePreset,
        visualStyle,
      });

      onClose();
      onCreated?.();
    } catch (err) {
      console.error('Failed to create project:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4">
      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-neutral-800 flex items-center justify-between bg-neutral-950">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 font-semibold border border-amber-500/20">
                Step {step} of 4
              </span>
              <h3 className="text-base font-semibold text-neutral-100" style={{ fontFamily: 'var(--font-display)' }}>
                New Cinematic Wedding Project
              </h3>
            </div>
            <p className="text-xs text-neutral-400 mt-0.5">Configure data-driven production parameters</p>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body content based on step */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {/* STEP 1: CLIENT ASSIGNMENT */}
          {step === 1 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h4 className="text-sm font-medium text-neutral-200">Step 1 — Assign Client Account</h4>
              <p className="text-xs text-neutral-400">
                Every project is isolated to a specific client to ensure absolute data privacy and security.
              </p>

              {clients.length > 0 && (
                <div className="space-y-2">
                  <label className="block text-xs font-medium text-neutral-300">Select Existing Client:</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {clients.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => {
                          setSelectedClientId(c.id);
                          setNewClientName('');
                        }}
                        className={`p-3 rounded-xl border text-left transition flex items-center justify-between ${
                          selectedClientId === c.id
                            ? 'bg-amber-500/10 border-amber-500 text-neutral-100'
                            : 'bg-neutral-950 border-neutral-800 text-neutral-300 hover:border-neutral-700'
                        }`}
                      >
                        <div>
                          <p className="text-xs font-semibold">{c.name}</p>
                          <p className="text-[11px] text-neutral-500">{c.email}</p>
                        </div>
                        {selectedClientId === c.id && <Check className="w-4 h-4 text-amber-400" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-2">
                <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                  Or Register New Client:
                </label>
                <input
                  type="text"
                  value={newClientName}
                  onChange={(e) => {
                    setNewClientName(e.target.value);
                    setSelectedClientId('');
                  }}
                  placeholder="e.g. Juliette & Matteo Ricci"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-950 border border-neutral-800 text-sm text-neutral-100 focus:outline-none focus:border-amber-500 transition"
                />
              </div>
            </div>
          )}

          {/* STEP 2: EVENT DETAILS */}
          {step === 2 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h4 className="text-sm font-medium text-neutral-200">Step 2 — Event Metadata & Couple</h4>

              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1.5">Project Title *</label>
                <input
                  type="text"
                  required
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder="e.g. Tuscany Sunsets & Vows"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-950 border border-neutral-800 text-sm text-neutral-100 focus:outline-none focus:border-amber-500 transition"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1.5">Event Type</label>
                  <select
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value as EventType)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-950 border border-neutral-800 text-sm text-neutral-100 focus:outline-none focus:border-amber-500"
                  >
                    {EVENT_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1.5 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-neutral-400" />
                    <span>Event Date</span>
                  </label>
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-950 border border-neutral-800 text-sm text-neutral-100 focus:outline-none focus:border-amber-500"
                  >
                  </input>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1.5 flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5 text-rose-400" />
                    <span>Partner 1 Name</span>
                  </label>
                  <input
                    type="text"
                    value={partner1}
                    onChange={(e) => setPartner1(e.target.value)}
                    placeholder="e.g. Juliette"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-950 border border-neutral-800 text-sm text-neutral-100 focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-neutral-300 mb-1.5 flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5 text-rose-400" />
                    <span>Partner 2 Name</span>
                  </label>
                  <input
                    type="text"
                    value={partner2}
                    onChange={(e) => setPartner2(e.target.value)}
                    placeholder="e.g. Matteo"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-950 border border-neutral-800 text-sm text-neutral-100 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1.5 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                  <span>Venue Location</span>
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Borgo Santo Pietro, Siena, Italy"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-950 border border-neutral-800 text-sm text-neutral-100 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                  Narrative Context & Creative Notes
                </label>
                <textarea
                  rows={2}
                  value={additionalInfo}
                  onChange={(e) => setAdditionalInfo(e.target.value)}
                  placeholder="Intimate 60-guest gathering, sunset vow exchange on terrace, focus on father-daughter dance..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-950 border border-neutral-800 text-sm text-neutral-100 focus:outline-none focus:border-amber-500 resize-none"
                />
              </div>
            </div>
          )}

          {/* STEP 3: EXPERIENCE PRESET */}
          {step === 3 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <h4 className="text-sm font-medium text-neutral-200">Step 3 — Experience Model</h4>
              <p className="text-xs text-neutral-400">
                Choose the structural interaction paradigm for this experience.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {EXPERIENCE_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setExperiencePreset(preset.id)}
                    className={`p-4 rounded-xl border text-left transition flex flex-col justify-between ${
                      experiencePreset === preset.id
                        ? 'bg-amber-500/10 border-amber-500 text-neutral-100 shadow-md'
                        : 'bg-neutral-950 border-neutral-800 text-neutral-300 hover:border-neutral-700'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-xs text-neutral-100">{preset.title}</span>
                        {experiencePreset === preset.id && (
                          <Check className="w-4 h-4 text-amber-400 shrink-0" />
                        )}
                      </div>
                      <p className="text-[11px] text-neutral-400 mt-2 leading-relaxed">{preset.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 4: VISUAL STYLE & THEME */}
          {step === 4 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-medium text-neutral-200">Step 4 — Visual Aesthetic & Palette</h4>
                <span className="text-xs text-amber-400 flex items-center gap-1 font-medium">
                  <Palette className="w-3.5 h-3.5" />
                  Section 33 Theme System
                </span>
              </div>
              <p className="text-xs text-neutral-400">
                Select from verified mathematical typography & lighting archetypes.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {VISUAL_STYLES.map((style) => (
                  <button
                    key={style.id}
                    type="button"
                    onClick={() => setVisualStyle(style.id)}
                    className={`p-4 rounded-xl border text-left transition flex flex-col justify-between ${
                      visualStyle === style.id
                        ? 'bg-amber-500/10 border-amber-500 text-neutral-100 shadow-md'
                        : 'bg-neutral-950 border-neutral-800 text-neutral-300 hover:border-neutral-700'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-semibold text-xs text-neutral-100">{style.title}</span>
                        {visualStyle === style.id && (
                          <Check className="w-4 h-4 text-amber-400 shrink-0" />
                        )}
                      </div>
                      <p className="text-[11px] text-neutral-400 leading-relaxed mb-3">{style.desc}</p>
                    </div>

                    <div className="flex items-center gap-1.5 pt-2 border-t border-neutral-800/60">
                      {style.colors.map((c, i) => (
                        <div
                          key={i}
                          className="w-4 h-4 rounded-full border border-neutral-700/50 shadow-inner"
                          style={{ backgroundColor: c }}
                        />
                      ))}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Controls */}
        <div className="px-6 py-4 border-t border-neutral-800 bg-neutral-950 flex items-center justify-between">
          {step > 1 ? (
            <button
              type="button"
              onClick={handlePrev}
              className="px-4 py-2 text-xs font-medium text-neutral-400 hover:text-white transition flex items-center gap-1.5"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>
          ) : (
            <div />
          )}

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-neutral-400 hover:text-white transition"
            >
              Cancel
            </button>

            {step < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                disabled={
                  (step === 1 && !selectedClientId && !newClientName.trim()) ||
                  (step === 2 && !projectName.trim())
                }
                className="px-5 py-2 rounded-lg text-xs font-semibold text-neutral-950 bg-amber-400 hover:bg-amber-300 disabled:opacity-50 transition shadow-sm shadow-amber-500/20 flex items-center gap-1.5 cursor-pointer"
              >
                <span>Continue</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinish}
                disabled={isSubmitting}
                className="px-6 py-2 rounded-lg text-xs font-semibold text-neutral-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 transition shadow-md shadow-amber-500/20 flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-neutral-950" />
                <span>{isSubmitting ? 'Initializing...' : 'Launch Project & Studio'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
