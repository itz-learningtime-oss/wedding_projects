# Theme engine

Themes are data (`src/rendering/themes/registry.ts`), never style hard-coded into components.

```jsonc
{
  "id": "luxury",
  "palette": { "background": "...", "surface": "...", "ink": "...", "muted": "...", "accent": "...", "overlay": "..." },
  "typography": { "display": "...", "body": "...", "displayWeight": "...", "tracking": "..." },
  "effects": { "grain": 0.06, "vignette": 0.2, "bloom": 0.16, "particles": "none" },
  "lighting": { "key": 1.05, "ambient": 0.55, "temperature": "neutral" },
  "transitions": { "default": "dissolve", "duration": 1.6, "easing": "power1.inOut" },
  "layout": { "density": "editorial", "captionAlign": "center", "frame": "margin" }
}
```

Built-ins: **Cinematic, Luxury, Royal, Dream, Modern, Heritage**. Custom themes can be stored per
project in the `themes` table; `resolveTheme()` prefers the database row and falls back to the
registry.

The player converts the theme into CSS custom properties (`--xp-bg`, `--xp-ink`, `--xp-accent`,
`--xp-display`, `--xp-grain`, `--xp-vignette`, …). The **same story and scenes rendered with a
different theme produce a different experience version** — that is how presets (Version A/B/C)
work without duplicating media or story data.

QA computes the real WCAG contrast ratio of `ink` on `background` for every theme in use.
