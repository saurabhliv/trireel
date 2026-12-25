---
name: halftone-field
description: Create a halftone field animated film using this TriReel style and deterministic browser rendering.
---

# Halftone field

A field of oversize ink dots resolves into a red apple. A bite snaps out and three seeds tumble away.

Change the silhouette sampling functions. Keep centres fixed and use dot radius for tone. Sweep exposure diagonally across the grid.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/halftone-field.mjs).
2. Pull back from the dots by 3 s. Finish printing at 5.6 s. Take the bite at 6 s and settle the seeds by 8.3 s.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh halftone-field --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Material or mechanism reference: [Otto Kraft, through a halftone screen, The Met](https://www.metmuseum.org/art/collection/search/265373). Original fruit screen. Original procedural art, seed 2512. Reviewed 25 December 2026.
