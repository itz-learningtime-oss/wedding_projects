import React from 'react';
import { useStudio } from '../../context/StudioContext';
import { BUILTIN_THEMES } from '../../services/themes/themeRegistry';
import { VisualStylePreset } from '../../types';
import { Palette, Check, Sun, Sparkles, Sliders } from 'lucide-react';

export const ThemesView: React.FC = () => {
  const { activeProject, createProject, projects } = useStudio();

  const currentTheme = activeProject?.visualStyle || 'Luxury';

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 bg-neutral-950">
      <div className="border-b border-neutral-800/80 pb-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 uppercase tracking-wider mb-1">
          <Palette className="w-3.5 h-3.5" />
          <span>Section 33 & 34 Theme Engine</span>
        </div>
        <h2 className="text-xl font-bold text-neutral-100" style={{ fontFamily: 'var(--font-display)' }}>
          Visual Archetypes & Atmospheric Profiles
        </h2>
        <p className="text-xs text-neutral-400 mt-1">
          Themes are completely data-driven. They govern lighting Kelvin values, particle shimmer, contrast ratios, and typography step ratios.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {(Object.keys(BUILTIN_THEMES) as VisualStylePreset[]).map((themeKey) => {
          const theme = BUILTIN_THEMES[themeKey];
          const isSelected = currentTheme === themeKey;

          return (
            <div
              key={theme.id}
              className={`rounded-2xl border p-5 flex flex-col justify-between transition-all relative overflow-hidden shadow-lg ${
                isSelected
                  ? 'bg-neutral-900 border-amber-500/80 ring-1 ring-amber-500/30'
                  : 'bg-neutral-900/60 border-neutral-800 hover:border-neutral-700'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-base font-bold text-neutral-100" style={{ fontFamily: 'var(--font-display)' }}>
                    {theme.name}
                  </span>
                  {isSelected && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-1">
                      <Check className="w-3 h-3 text-amber-400" />
                      <span>Applied</span>
                    </span>
                  )}
                </div>

                <p className="text-xs text-neutral-400 leading-relaxed mb-4">{theme.description}</p>

                {/* Color Palette Display */}
                <div className="space-y-1.5 mb-4">
                  <span className="text-[10px] uppercase font-semibold text-neutral-500 tracking-wider">
                    Harmonized Palette
                  </span>
                  <div className="grid grid-cols-4 gap-1.5 p-2 rounded-xl bg-neutral-950 border border-neutral-800/80">
                    <div className="flex flex-col items-center">
                      <div
                        className="w-full h-8 rounded-md border border-neutral-800 shadow-inner"
                        style={{ backgroundColor: theme.colors.background }}
                      />
                      <span className="text-[9px] text-neutral-500 mt-1">Base</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <div
                        className="w-full h-8 rounded-md border border-neutral-800 shadow-inner"
                        style={{ backgroundColor: theme.colors.surface }}
                      />
                      <span className="text-[9px] text-neutral-500 mt-1">Surface</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <div
                        className="w-full h-8 rounded-md border border-neutral-800 shadow-inner"
                        style={{ backgroundColor: theme.colors.primary }}
                      />
                      <span className="text-[9px] text-neutral-500 mt-1">Primary</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <div
                        className="w-full h-8 rounded-md border border-neutral-800 shadow-inner"
                        style={{ backgroundColor: theme.colors.accent }}
                      />
                      <span className="text-[9px] text-neutral-500 mt-1">Accent</span>
                    </div>
                  </div>
                </div>

                {/* Technical Specs */}
                <div className="space-y-1.5 text-xs text-neutral-400 bg-neutral-950/70 p-3 rounded-xl border border-neutral-800/60">
                  <div className="flex justify-between">
                    <span className="text-neutral-500">Typography</span>
                    <span className="text-neutral-200 font-medium">{theme.typography.headingFont.split(',')[0]}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-500">Step Ratio</span>
                    <span className="font-mono text-amber-400">{theme.typography.headingScale}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-500">Key Lighting</span>
                    <span className="font-mono text-neutral-200">{theme.lighting.keyLightIntensity}x</span>
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-neutral-800/80 flex items-center justify-between">
                <span className="text-[10px] text-neutral-500">Preset Profile</span>
                <span className="text-xs font-semibold text-amber-400">
                  {isSelected ? 'Active for project' : 'Selectable'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
