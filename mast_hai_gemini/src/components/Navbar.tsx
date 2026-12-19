import React from 'react';
import {
  BookOpen,
  Globe,
  Printer,
  ShieldCheck,
  Heart,
  Camera,
  Sparkles,
  Calendar,
} from 'lucide-react';
import { WeddingSettings } from '../types';

interface NavbarProps {
  currentTab: 'website' | 'album' | 'print' | 'admin';
  setCurrentTab: (tab: 'website' | 'album' | 'print' | 'admin') => void;
  settings: WeddingSettings;
  setSettings: React.Dispatch<React.SetStateAction<WeddingSettings>>;
  onOpenLiveDrop: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setCurrentTab,
  settings,
  setSettings,
  onOpenLiveDrop,
}) => {
  // Days countdown calculation
  const calculateDaysLeft = () => {
    const event = new Date(settings.eventDate).getTime();
    const now = new Date().getTime();
    const diff = Math.ceil((event - now) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  };

  const daysLeft = calculateDaysLeft();

  return (
    <header id="main-header" className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-neutral-200/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Couple Title */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setCurrentTab('website')}
              className="text-left group flex items-center gap-3 focus:outline-none"
            >
              <div className="w-10 h-10 rounded-full bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-700 shadow-xs group-hover:bg-rose-100 transition">
                <Heart className="w-5 h-5 fill-rose-500/20 text-rose-600" />
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-serif-luxury font-medium tracking-tight text-neutral-900 group-hover:text-rose-900 transition">
                  {settings.coupleNames}
                </div>
                <div className="text-xs text-neutral-500 flex items-center gap-2">
                  <span>{settings.locationCity}</span>
                  <span className="w-1 h-1 rounded-full bg-neutral-300"></span>
                  <span className="text-rose-600 font-medium">{daysLeft} Days to Forever</span>
                </div>
              </div>
            </button>
          </div>

          {/* Navigation Pill Menu */}
          <nav className="hidden md:flex items-center p-1.5 bg-neutral-100/80 rounded-full border border-neutral-200/60 shadow-inner">
            <button
              id="nav-tab-website"
              onClick={() => setCurrentTab('website')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${
                currentTab === 'website'
                  ? 'bg-white text-neutral-900 shadow-sm'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              <Globe className="w-3.5 h-3.5 text-rose-500" />
              <span>Wedding Website</span>
            </button>

            <button
              id="nav-tab-album"
              onClick={() => setCurrentTab('album')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${
                currentTab === 'album'
                  ? 'bg-white text-neutral-900 shadow-sm'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>AI Album & Showcase</span>
            </button>

            <button
              id="nav-tab-print"
              onClick={() => setCurrentTab('print')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${
                currentTab === 'print'
                  ? 'bg-white text-neutral-900 shadow-sm'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              <Printer className="w-3.5 h-3.5 text-emerald-600" />
              <span>Print-on-Demand</span>
            </button>

            <button
              id="nav-tab-admin"
              onClick={() => setCurrentTab('admin')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${
                currentTab === 'admin'
                  ? 'bg-white text-neutral-900 shadow-sm'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
              <span>Admin & Campaigns</span>
            </button>
          </nav>

          {/* Right Action Bar */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Live Guest Drop button */}
            <button
              id="guest-photo-drop-btn"
              onClick={onOpenLiveDrop}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-rose-200 bg-rose-50/70 text-rose-800 hover:bg-rose-100 transition shadow-xs"
              title="Guest live photo drop simulation"
            >
              <Camera className="w-3.5 h-3.5 text-rose-600" />
              <span className="hidden sm:inline">Guest Photo Drop</span>
            </button>

            {/* Theme switcher */}
            <div className="flex items-center gap-1 p-1 bg-neutral-100 rounded-full border border-neutral-200">
              <button
                onClick={() => setSettings((s) => ({ ...s, themePalette: 'rose' }))}
                className={`w-5 h-5 rounded-full bg-rose-400 transition ${
                  settings.themePalette === 'rose' ? 'ring-2 ring-offset-1 ring-neutral-800' : 'opacity-70 hover:opacity-100'
                }`}
                title="Rose Palette"
              />
              <button
                onClick={() => setSettings((s) => ({ ...s, themePalette: 'sage' }))}
                className={`w-5 h-5 rounded-full bg-emerald-600 transition ${
                  settings.themePalette === 'sage' ? 'ring-2 ring-offset-1 ring-neutral-800' : 'opacity-70 hover:opacity-100'
                }`}
                title="Tuscan Sage Palette"
              />
              <button
                onClick={() => setSettings((s) => ({ ...s, themePalette: 'champagne' }))}
                className={`w-5 h-5 rounded-full bg-amber-400 transition ${
                  settings.themePalette === 'champagne' ? 'ring-2 ring-offset-1 ring-neutral-800' : 'opacity-70 hover:opacity-100'
                }`}
                title="Champagne Gold Palette"
              />
              <button
                onClick={() => setSettings((s) => ({ ...s, themePalette: 'midnight' }))}
                className={`w-5 h-5 rounded-full bg-neutral-900 transition ${
                  settings.themePalette === 'midnight' ? 'ring-2 ring-offset-1 ring-neutral-800' : 'opacity-70 hover:opacity-100'
                }`}
                title="Midnight Black Tie Palette"
              />
            </div>
          </div>
        </div>

        {/* Mobile Navigation bar */}
        <div className="flex md:hidden items-center justify-around py-2.5 border-t border-neutral-100 text-[11px] font-medium text-neutral-600">
          <button
            onClick={() => setCurrentTab('website')}
            className={`flex flex-col items-center gap-1 ${currentTab === 'website' ? 'text-rose-600 font-semibold' : ''}`}
          >
            <Globe className="w-4 h-4" />
            Website
          </button>
          <button
            onClick={() => setCurrentTab('album')}
            className={`flex flex-col items-center gap-1 ${currentTab === 'album' ? 'text-amber-600 font-semibold' : ''}`}
          >
            <Sparkles className="w-4 h-4" />
            AI Album
          </button>
          <button
            onClick={() => setCurrentTab('print')}
            className={`flex flex-col items-center gap-1 ${currentTab === 'print' ? 'text-emerald-700 font-semibold' : ''}`}
          >
            <Printer className="w-4 h-4" />
            Print Book
          </button>
          <button
            onClick={() => setCurrentTab('admin')}
            className={`flex flex-col items-center gap-1 ${currentTab === 'admin' ? 'text-indigo-700 font-semibold' : ''}`}
          >
            <ShieldCheck className="w-4 h-4" />
            Admin
          </button>
        </div>
      </div>
    </header>
  );
};
