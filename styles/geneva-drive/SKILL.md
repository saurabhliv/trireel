---
name: geneva-drive
description: Create a geneva drive animated film using this TriReel style and deterministic browser rendering.
---

# Geneva drive

A continuously turning pin advances a four-slot wheel. Each stop brings a new lunar slide into the projector.

Keep pin radius equal to centre spacing times sine of 45 degrees. Only transfer angle during engagement.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/geneva-drive.mjs).
2. Show three pin passes and the pauses between them. Hold the full moon from 8.5 s.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh geneva-drive --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Material or mechanism reference: [Indexing mechanisms, NPTEL](https://archive.nptel.ac.in/content/storage2/courses/112103174/module4/lec5/2.html). Original procedural illustration, seed 251225. Reviewed 25 December 2026.
