---
name: iris-aperture
description: Create a iris aperture animated film using this TriReel style and deterministic browser rendering.
---

# Iris aperture

A crescent moon opens onto a sunlit valley. Butterflies cross the ridge as wildflowers bloom beside the path.

Expand a circular mask around the centre until the underlying sunrise fills both formats.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/motion.mjs).
2. Use the demo as the timing reference. Keep the final informational frame readable.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh iris-aperture --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Original procedural artwork and motion. Uses the browser's system fonts.
