---
name: paper-cut-out-puppets
description: Create a paper cut-out puppets animated film using this TriReel style and deterministic browser rendering.
---

# Paper cut-out puppets

Walk a layered paper valley as a stream winds past snowcaps and butterflies cross the sun.

Layer warm paper hills and align articulated cutout limbs. Preserve hard edges and offset shadows.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/story-2d.mjs).
2. 0–4.6 s approach; 4.6–5.7 s planting; 5.7–8.25 s growth; 8.25–10 s hold.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh paper-cut-out-puppets --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Original procedural artwork and motion. Uses the browser's system fonts.
