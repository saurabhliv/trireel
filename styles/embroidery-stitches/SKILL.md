---
name: embroidery-stitches
description: Create a embroidery stitches animated film using this TriReel style and deterministic browser rendering.
---

# Embroidery stitches

One bright needle tightens coral chain stitches around a heart and seals it with a bow.

Resample the outline at equal chord lengths. Pull each loop forward and narrow its slack as the needle advances. Offset the shadow from the thread.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/embroidery-stitches.mjs).
2. Open mid-stitch, round the point near four seconds and close with a gold knot by 8.84 s.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh embroidery-stitches --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Material or mechanism reference: [University of Arizona textile archive, Lace and Embroidery Collector](https://www2.cs.arizona.edu/patterns/weaving/books/hre_lace_3.pdf#page=105). Original procedural art, seed 2612. Reviewed 26 December 2026.
