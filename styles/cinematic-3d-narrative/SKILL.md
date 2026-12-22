---
name: cinematic-3d-narrative
description: Create a cinematic 3d narrative animated film using this TriReel style and deterministic browser rendering.
---

# Cinematic 3D narrative

Follow a glowing seed from a gardener’s palm to a tree full of lights at dusk.

Move from the approach to a closer planting shot, then pull back for the tree reveal.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/scenes-3d.mjs).
2. Track the seed to 4 s, cut close for the handoff to soil, pull back at 6 s and light the canopy from 7.25 s.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh cinematic-3d-narrative --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Three.js with Canvas software projection fallback. Original procedural artwork and motion. Uses the browser's system fonts.
