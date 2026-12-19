# AI_ARCHITECTURE.md & MEDIA_PIPELINE.md

## AI Architecture (Section 37 & 39)
- **Role of AI**: Understand, rank, cluster, and recommend narrative structures.
- **Strict Grounding Rule**: No hallucinated memories, people, or events.
- **Provider Abstraction**: Decoupled from specific models via `AIProvider`.
- **Specialized Logical Agents**:
  1. `MediaAnalyst`: Visual tags, composition, lighting, emotion.
  2. `QualityAgent`: Technical sharpness, focus, resolution tiering.
  3. `PeopleAgent`: Recurring face clustering.
  4. `EventAgent`: Timeline clustering (preparations, vows, reception).
  5. `StoryDirector`: Narrative arcs with emotional progression.
  6. `SceneDirector`: Mapping chapters to optimal scene templates.
  7. `QAAgent`: Audit readiness before publishing.

## Media Pipeline (Section 13 - 17)
- Raw File Ingestion ➔ Format Detection (Photo vs Video)
- Parallel Metadata Extraction (Intrinsic dimensions, orientation, duration, resolution)
- Offscreen Canvas Thumbnail Generation (Optimized 480px JPEG)
- Perceptual Hash Calculation (8x8 greyscale hash matrix)
- Deduplication Detection (Grouping near-identical frames)
- Persistent Binary IndexedDB Storage (No base64 explosion, zero memory leak)
