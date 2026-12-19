import { Theme, VisualStylePreset } from '../../types';

export const BUILTIN_THEMES: Record<VisualStylePreset, Theme> = {
  Cinematic: {
    id: 'theme_cinematic',
    name: 'Cinematic',
    description: 'Dark, immersive, filmic aesthetics with high contrast and dramatic lighting.',
    colors: {
      primary: '#e5a93c', // warm gold
      secondary: '#f59e0b',
      background: '#09090b', // near black
      surface: '#18181b',
      accent: '#d97706',
      textPrimary: '#fafafa',
      textMuted: '#a1a1aa',
      borderSubtle: '#27272a',
    },
    typography: {
      headingFont: 'Cinzel, serif',
      bodyFont: 'Plus Jakarta Sans, sans-serif',
      headingScale: 1.33,
    },
    lighting: {
      ambientColor: '#1c1917',
      keyLightIntensity: 1.8,
    },
    transitions: {
      defaultDuration: 1200,
      style: 'cinematic_blur',
    },
  },
  Luxury: {
    id: 'theme_luxury',
    name: 'Luxury',
    description: 'Ivory, champagne, brushed gold and editorial magazine typography.',
    colors: {
      primary: '#d4af37', // metallic gold
      secondary: '#eedc82',
      background: '#0f0e0c',
      surface: '#1c1a16',
      accent: '#c5a059',
      textPrimary: '#fefce8',
      textMuted: '#a8a29e',
      borderSubtle: '#292524',
    },
    typography: {
      headingFont: 'Playfair Display, serif',
      bodyFont: 'Plus Jakarta Sans, sans-serif',
      headingScale: 1.28,
    },
    lighting: {
      ambientColor: '#292524',
      keyLightIntensity: 1.5,
    },
    transitions: {
      defaultDuration: 1400,
      style: 'cross_fade',
    },
  },
  Royal: {
    id: 'theme_royal',
    name: 'Royal',
    description: 'Regal navy depths, gold leaf filigree, and opulent ceremonial presence.',
    colors: {
      primary: '#fbbf24',
      secondary: '#60a5fa',
      background: '#0b1120',
      surface: '#111827',
      accent: '#38bdf8',
      textPrimary: '#f8fafc',
      textMuted: '#94a3b8',
      borderSubtle: '#1e293b',
    },
    typography: {
      headingFont: 'Cinzel, serif',
      bodyFont: 'Plus Jakarta Sans, sans-serif',
      headingScale: 1.35,
    },
    lighting: {
      ambientColor: '#0f172a',
      keyLightIntensity: 2.0,
    },
    transitions: {
      defaultDuration: 1500,
      style: 'camera_zoom',
    },
  },
  Dream: {
    id: 'theme_dream',
    name: 'Dream',
    description: 'Ethereal pearl, soft lavender mist, romantic glow and tender diffusion.',
    colors: {
      primary: '#c084fc',
      secondary: '#f472b6',
      background: '#120d1c',
      surface: '#1e1430',
      accent: '#e879f9',
      textPrimary: '#faf5ff',
      textMuted: '#a855f7',
      borderSubtle: '#3b2064',
    },
    typography: {
      headingFont: 'Playfair Display, serif',
      bodyFont: 'Plus Jakarta Sans, sans-serif',
      headingScale: 1.25,
    },
    lighting: {
      ambientColor: '#2e1065',
      keyLightIntensity: 1.4,
    },
    transitions: {
      defaultDuration: 1600,
      style: 'cinematic_blur',
    },
  },
  Modern: {
    id: 'theme_modern',
    name: 'Modern',
    description: 'Crisp monochrome, charcoal textures, polished silver, and minimalist poise.',
    colors: {
      primary: '#38bdf8',
      secondary: '#94a3b8',
      background: '#0a0a0a',
      surface: '#171717',
      accent: '#0284c7',
      textPrimary: '#f5f5f5',
      textMuted: '#737373',
      borderSubtle: '#262626',
    },
    typography: {
      headingFont: 'Plus Jakarta Sans, sans-serif',
      bodyFont: 'Plus Jakarta Sans, sans-serif',
      headingScale: 1.2,
    },
    lighting: {
      ambientColor: '#171717',
      keyLightIntensity: 1.6,
    },
    transitions: {
      defaultDuration: 900,
      style: 'cross_fade',
    },
  },
  Heritage: {
    id: 'theme_heritage',
    name: 'Heritage',
    description: 'Warm terracotta, vermilion, antique brass and timeless heirloom warmth.',
    colors: {
      primary: '#f97316',
      secondary: '#fbbf24',
      background: '#180d08',
      surface: '#27140c',
      accent: '#ea580c',
      textPrimary: '#fff7ed',
      textMuted: '#a18072',
      borderSubtle: '#3f1f14',
    },
    typography: {
      headingFont: 'Playfair Display, serif',
      bodyFont: 'Plus Jakarta Sans, sans-serif',
      headingScale: 1.3,
    },
    lighting: {
      ambientColor: '#431407',
      keyLightIntensity: 1.9,
    },
    transitions: {
      defaultDuration: 1300,
      style: 'cinematic_blur',
    },
  },
  Custom: {
    id: 'theme_custom',
    name: 'Custom',
    description: 'Fully custom creator-curated palette and lighting profile.',
    colors: {
      primary: '#d4af37',
      secondary: '#f59e0b',
      background: '#09090b',
      surface: '#18181b',
      accent: '#e5a93c',
      textPrimary: '#fafafa',
      textMuted: '#a1a1aa',
      borderSubtle: '#27272a',
    },
    typography: {
      headingFont: 'Cinzel, serif',
      bodyFont: 'Plus Jakarta Sans, sans-serif',
      headingScale: 1.3,
    },
    lighting: {
      ambientColor: '#18181b',
      keyLightIntensity: 1.7,
    },
    transitions: {
      defaultDuration: 1200,
      style: 'cinematic_blur',
    },
  },
};
