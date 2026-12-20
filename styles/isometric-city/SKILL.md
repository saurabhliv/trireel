---
name: isometric-city
description: Create a isometric city animated film using this TriReel style and deterministic browser rendering.
---

# Isometric city

Watch a tram pass lit towers, a pocket park and a rooftop solar array.

Use an orthographic camera, fixed lot positions and a staggered vertical rise. Keep transport on the road.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/scenes-3d.mjs).
2. Use the demo as the timing reference. Keep the final informational frame readable.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh isometric-city --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Three.js with Canvas software projection fallback. Original procedural artwork and motion. Uses the browser's system fonts.
