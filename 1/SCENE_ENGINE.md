# Scene engine

A scene is `TEMPLATE + PROJECT DATA + PARAMETERS`. AI never writes rendering code.

`src/rendering/scenes/registry.ts` describes every template:

```ts
templateId, name, description, supportedMedia, minAssets, maxAssets,
defaultDuration, parameters[], mobileBehavior, performanceProfile,
animationProfile, renderer: "DOM" | "WEBGL", domFallback, state, narrativeRoles
```

Adding a template to the registry immediately makes it available to the Story Director, the scene
editor, QA and the player — no other file changes.

## Live (DOM tier)

`CinematicHero`, `CinematicPortrait`, `PhotoWall`, `PhotoStack`, `Gallery`, `Timeline`,
`PhotoToVideo` (signature transition), `FinalMemory`.

## Registered, PLANNED (WebGL tier)

`PhotoTunnel`, `MemorySpiral`, `MemoryCloud`, `PhotoRain`, `FloatingMemories`,
`FamilyConstellation`, `VideoToPhoto`. Each declares a `domFallback`, so
`resolveRenderableTemplate()` always returns something that renders today. QA warns whenever a
planned template is in use.

## Signature transition

`PhotoToVideo` implements: photograph → camera approach → frame gains motion → video emerges →
video settles → frame becomes a photograph again → returns to the memory field. In the DOM tier it
is a scroll-triggered still→motion pairing; the full camera choreography belongs to the WebGL tier.

## Mobile

Mobile is not a scaled-down desktop: the player caps assets per scene (6 mobile / 10 tablet /
18 desktop), disables video autoplay in favour of poster + tap-to-play, and never scroll-scrubs
video. `prefers-reduced-motion` removes push-in, parallax and reveal transforms while keeping the
story intact.
