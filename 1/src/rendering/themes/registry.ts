/**
 * Theme Engine (spec §33/§34). Themes are pure data. Scene components read
 * theme tokens — they never hard-code colours or typography.
 */
import type { ThemeDefinition } from "@/lib/schemas";
import { REFERENCE_THEMES } from "./reference-themes";

const CORE_THEMES: ThemeDefinition[] = [
  {
    id: "cinematic",
    name: "Cinematic",
    description: "Dark, high contrast, film-like. Deep blacks and warm highlights.",
    palette: {
      background: "#08090c",
      surface: "#101218",
      ink: "#f4f2ee",
      muted: "#9aa0aa",
      accent: "#d8b981",
      accentSoft: "#6f5a36",
      overlay: "rgba(6,7,10,0.72)",
    },
    typography: {
      display: "'Times New Roman', 'Didot', serif",
      body: "ui-sans-serif, system-ui, sans-serif",
      displayWeight: "300",
      tracking: "0.24em",
      scale: "1.0",
    },
    effects: { grain: 0.18, vignette: 0.55, bloom: 0.3, particles: "dust", particleDensity: 0.35 },
    lighting: { key: 0.9, ambient: 0.25, temperature: "warm" },
    transitions: { default: "dissolve", duration: 1.2, easing: "power2.inOut" },
    layout: { density: "spacious", captionAlign: "left", frame: "letterbox" },
  },
  {
    id: "luxury",
    name: "Luxury",
    description: "Ivory, champagne and gold with editorial typography.",
    palette: {
      background: "#f6f2ea",
      surface: "#ffffff",
      ink: "#2b2620",
      muted: "#8a8175",
      accent: "#b08d4f",
      accentSoft: "#e6d7bb",
      overlay: "rgba(246,242,234,0.78)",
    },
    typography: {
      display: "'Didot', 'Times New Roman', serif",
      body: "ui-sans-serif, system-ui, sans-serif",
      displayWeight: "300",
      tracking: "0.32em",
      scale: "1.05",
    },
    effects: { grain: 0.06, vignette: 0.2, bloom: 0.16, particles: "none", particleDensity: 0.1 },
    lighting: { key: 1.05, ambient: 0.55, temperature: "neutral" },
    transitions: { default: "dissolve", duration: 1.6, easing: "power1.inOut" },
    layout: { density: "editorial", captionAlign: "center", frame: "margin" },
  },
  {
    id: "royal",
    name: "Royal",
    description: "Deep blue and gold, rich gradients, ceremonial weight.",
    palette: {
      background: "#0a1230",
      surface: "#131e46",
      ink: "#f3efe4",
      muted: "#9fb0d8",
      accent: "#e2c069",
      accentSoft: "#4b5da0",
      overlay: "rgba(10,18,48,0.74)",
    },
    typography: {
      display: "'Trajan Pro', 'Times New Roman', serif",
      body: "ui-sans-serif, system-ui, sans-serif",
      displayWeight: "400",
      tracking: "0.3em",
      scale: "1.02",
    },
    effects: { grain: 0.1, vignette: 0.45, bloom: 0.4, particles: "gold", particleDensity: 0.5 },
    lighting: { key: 0.95, ambient: 0.35, temperature: "warm" },
    transitions: { default: "lightBloom", duration: 1.4, easing: "power2.out" },
    layout: { density: "spacious", captionAlign: "center", frame: "ornament" },
  },
  {
    id: "dream",
    name: "Dream",
    description: "Pearl and lavender, soft light, weightless motion.",
    palette: {
      background: "#f4f1f8",
      surface: "#ffffff",
      ink: "#37324a",
      muted: "#8d87a3",
      accent: "#a98fd0",
      accentSoft: "#e3d9f4",
      overlay: "rgba(244,241,248,0.8)",
    },
    typography: {
      display: "'Cormorant Garamond', 'Georgia', serif",
      body: "ui-sans-serif, system-ui, sans-serif",
      displayWeight: "300",
      tracking: "0.2em",
      scale: "1.06",
    },
    effects: { grain: 0.04, vignette: 0.14, bloom: 0.5, particles: "petals", particleDensity: 0.4 },
    lighting: { key: 1.1, ambient: 0.7, temperature: "cool" },
    transitions: { default: "dissolve", duration: 1.8, easing: "sine.inOut" },
    layout: { density: "airy", captionAlign: "center", frame: "none" },
  },
  {
    id: "modern",
    name: "Modern",
    description: "White, charcoal and silver. Structural and quiet.",
    palette: {
      background: "#ffffff",
      surface: "#f3f4f6",
      ink: "#16181d",
      muted: "#6b7280",
      accent: "#16181d",
      accentSoft: "#d4d7dd",
      overlay: "rgba(255,255,255,0.82)",
    },
    typography: {
      display: "ui-sans-serif, system-ui, sans-serif",
      body: "ui-sans-serif, system-ui, sans-serif",
      displayWeight: "500",
      tracking: "-0.02em",
      scale: "0.98",
    },
    effects: { grain: 0, vignette: 0.08, bloom: 0.05, particles: "none", particleDensity: 0 },
    lighting: { key: 1.0, ambient: 0.8, temperature: "neutral" },
    transitions: { default: "cut", duration: 0.6, easing: "power3.out" },
    layout: { density: "compact", captionAlign: "left", frame: "grid" },
  },
  {
    id: "heritage",
    name: "Heritage",
    description: "Cream, deep red and gold with architectural motifs.",
    palette: {
      background: "#1a0f0c",
      surface: "#2a1712",
      ink: "#f6ecd9",
      muted: "#c2a483",
      accent: "#c0392b",
      accentSoft: "#d9a441",
      overlay: "rgba(26,15,12,0.75)",
    },
    typography: {
      display: "'Georgia', 'Times New Roman', serif",
      body: "ui-sans-serif, system-ui, sans-serif",
      displayWeight: "400",
      tracking: "0.26em",
      scale: "1.0",
    },
    effects: { grain: 0.22, vignette: 0.5, bloom: 0.28, particles: "marigold", particleDensity: 0.45 },
    lighting: { key: 0.88, ambient: 0.3, temperature: "warm" },
    transitions: { default: "wipe", duration: 1.1, easing: "power2.inOut" },
    layout: { density: "spacious", captionAlign: "center", frame: "arch" },
  },
];

/** 6 core presets followed by the 7 reference themes derived from the_best/ (see design-reference.json). */
export const BUILT_IN_THEMES: ThemeDefinition[] = [...CORE_THEMES, ...REFERENCE_THEMES];

export function getBuiltInTheme(id: string): ThemeDefinition {
  return BUILT_IN_THEMES.find((t) => t.id === id) ?? BUILT_IN_THEMES[0];
}
