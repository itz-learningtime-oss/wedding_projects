# Media pipeline

`POST /api/projects/:id/media` (multipart, batched 4 files per request) → `ingestFile()`.

1. **Classify** by MIME + extension (image / video / audio).
2. **Exact dedupe** — SHA-256 over the bytes, scoped to the project. Identical files are skipped,
   never silently overwritten.
3. **Preserve the original** — written to `projects/<projectId>/originals/<assetId><ext>` via the
   `StorageProvider`. Originals are never modified.
4. **Images** (`sharp`):
   * dimensions, format, orientation, density
   * EXIF walked by a dependency-free TIFF parser → capture date, camera, orientation
   * metric rasters: 160px greyscale, 64×64 RGB, 9×8 greyscale
   * **sharpness** = normalised Laplacian variance
   * **exposure** = mid-tone proximity with clipping penalty
   * **colourfulness** = Hasler–Süsstrunk
   * **composition** = rule-of-thirds energy distribution + entropy spread
   * `qualityScore = 0.42·sharpness + 0.26·exposure + 0.22·composition + 0.10·colourfulness`
   * **adaptive derivatives** — always `thumb` (480w); `medium` (1280w) only if the original is
     >1100w; `large` (2048w) only if >2200w. No blind five-variant explosion.
   * **dHash** (64-bit) for perceptual grouping.
5. **Videos** — ISO-BMFF (`mp4`/`mov`) box walk for duration, dimensions and creation time.
   *Poster frames, transcoding and frame-sequence scrubbing require ffmpeg and are marked
   `NOT IMPLEMENTED` in this runtime.*
6. **Grading** — `RECOMMENDED ≥ 0.66`, `USABLE ≥ 0.40`, else `LOW_QUALITY`. Nothing is deleted;
   a human override locks the grade.
7. **Similarity grouping** — Hamming distance ≤ 12 joins an existing group. `findSimilarSets()`
   returns each group with a recommended keeper and the reasons for that recommendation.

Serving: `/api/media/:assetId/file?v=thumb|medium|large|original` with graceful variant fallback.
