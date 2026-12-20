---
name: cinematic-3d-narrative
description: Create a cinematic 3d narrative animated film using this TriReel style and deterministic browser rendering.
---

# Cinematic 3D narrative

Follow a gardener through dusk mist, mountain silhouettes and fireflies across three camera setups.

Move from the approach to a closer planting shot, then pull back for the tree reveal.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/scenes-3d.mjs).
2. 0–4.6 s approach; 4.6–5.7 s planting; 5.7–8.25 s growth; 8.25–10 s hold.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh cinematic-3d-narrative --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Three.js with Canvas software projection fallback. Original procedural artwork and motion. Uses the browser's system fonts.
