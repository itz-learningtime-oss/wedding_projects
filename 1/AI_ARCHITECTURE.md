# AI architecture

## Provider abstraction

`src/services/ai/provider.ts` defines `AIProvider`. Two implementations:

* `GeminiProvider` — `@google/genai`, JSON response mime type, one automatic **repair pass** when
  validation fails.
* `UnavailableProvider` — used when no key is configured; every agent then takes its deterministic
  path and the UI says so.

The key is read server-side only (`GEMINI_API_KEY`). It is never sent to the browser.

## Agents

| Agent | Deterministic core | Model use |
| --- | --- | --- |
| Quality Agent | classical metrics at ingest | none (never pay a model for maths) |
| Media Analyst | statistics-only description, `confidence 0.25`, `uncertain: true` | vision description, emotion, objects, tags |
| Event Agent | time-gap clustering with adaptive threshold | renaming only — it may never regroup assets |
| People Agent | manual person records | `NOT IMPLEMENTED` (needs face embeddings) |
| Story Director | chronological arc from clusters + importance | chapter structure via **cluster indices** |
| Scene Director | rule-based template selection from the registry | none (consistency by design) |
| Design Director | theme recommendation from creative direction | none |
| QA Agent | deterministic checks | none |
| Publishing Agent | readiness validation | none |

## Anti-hallucination rules

* Models never receive or return asset ids; they reference cluster indices. Assets are resolved
  deterministically afterwards.
* Every schema carries `confidence` and `uncertain`; low-evidence output is displayed as uncertain.
* Prompts explicitly forbid inventing people, events, places or relationships.
* Validation failure → repair pass → fall back to the deterministic result. Project state is never
  corrupted by a bad generation.

## Cost control

`ai_usage` records agent, provider, model, success and call count. Analysis defaults to
"only new media"; a single chapter or scene can be regenerated in isolation.
