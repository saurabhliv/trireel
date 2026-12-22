---
name: comet-trails
description: Create a comet trails animated film using this TriReel style and deterministic browser rendering.
---

# Comet trails

A telescope follows a fireball across a mountain lake. Its reflection fades as the fragments fall and the observatory lights come on.

Trace the wake from previous positions on the flight curve. Aim from the telescope pivot. At 5.15 seconds release the seeded fragments and fade the core.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/motion.mjs).
2. Use the demo as the timing reference. Keep the final informational frame readable.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh comet-trails --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Original procedural artwork and motion. Uses the browser's system fonts.
