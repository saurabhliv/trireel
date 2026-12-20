---
name: exploded-product
description: Create a exploded product animated film using this TriReel style and deterministic browser rendering.
---

# Exploded product

Inspect the recorder’s battery cells, circuit board and display as it separates, reassembles and powers on.

Use a cool-lit studio, a warm battery layer and four aligned callouts. Orbit, separate, hold and reassemble.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/scenes-3d.mjs).
2. Use the demo as the timing reference. Keep the final informational frame readable.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh exploded-product --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Three.js with Canvas software projection fallback. Original procedural artwork and motion. Uses the browser's system fonts.
