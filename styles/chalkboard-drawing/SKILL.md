---
name: chalkboard-drawing
description: Create a chalkboard drawing animated film using this TriReel style and deterministic browser rendering.
---

# Chalkboard drawing

Follow a gardener through a sketched mountain range, with chalk birds and drifting dust.

Use four sparse offset chalk strokes per contour. Leave room for falling dust at the planting beat.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/story-2d.mjs).
2. 0–4.6 s approach; 4.6–5.7 s planting; 5.7–8.25 s growth; 8.25–10 s hold.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh chalkboard-drawing --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Original procedural artwork and motion. Uses the browser's system fonts.
