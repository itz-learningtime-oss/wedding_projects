# DATABASE.md & SCENE_ENGINE.md

## Database Architecture (Section 9)
The application utilizes an isolated, schema-validated store:
- `clients`: Client identity, contact, notes, project association.
- `projects`: Event type, date, couple names, visual styles, lifecycle states.
- `media_assets`: Metadata, orientation, quality scores, tags, duplicate groups.
- `media_blobs`: Raw binary photo/video blobs stored in browser IndexedDB.
- `stories` & `chapters`: Narrative structure and order.
- `scenes`: Template associations, camera motions, duration.
- `qa_reports`: Automated readiness audit logs.

## Scene Engine (Section 25 - 27)
15 Reusable, Data-Driven Scene Templates:
1. `CinematicHero`: Epic opening portal with slow push-in.
2. `PhotoTunnel`: Infinite 3D corridor of floating portraits.
3. `PhotoWall`: Curated museum-grade masonry wall.
4. `PhotoStack`: Layered interactive tactile prints.
5. `MemorySpiral`: Helical ascending galaxy of memories.
6. `MemoryCloud`: Ambient volumetric cluster.
7. `PhotoRain`: Vertical drift of memories.
8. `FloatingMemories`: Harmonious depth-of-field floating planes.
9. `CinematicPortrait`: High-contrast fine-art couple spotlight.
10. `PhotoToVideo`: Signature awakening of photo into motion film.
11. `VideoToPhoto`: High energy freeze-frame into eternal memory.
12. `Timeline`: Chronological horizontal horizon.
13. `FamilyConstellation`: Relational family lineage graph.
14. `Gallery`: High-density responsive interactive showcase.
15. `FinalMemory`: Twilight closing letter with replay invitation.
