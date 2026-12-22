---
name: comet-trails
description: Create a comet trails animated film using this TriReel style and deterministic browser rendering.
---

# Comet trails

A telescope tracks a fireball above the mountains as it breaks into a ring of glowing fragments.

Derive path phase, altitude and velocity from a seed. Aim the telescope at the main trail and release the fragments from its endpoint.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/motion.mjs).
2. Use the demo as the timing reference. Keep the final informational frame readable.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh comet-trails --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Original procedural artwork and motion. Uses the browser's system fonts.
