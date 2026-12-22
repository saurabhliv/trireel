---
name: staggered-headline
description: Create a staggered headline animated film using this TriReel style and deterministic browser rendering.
---

# Staggered headline

Three words snap into place, leave coloured echoes and settle above a sweeping underline.

Stack three large words behind masks. Offset the baseline reveals by 390 ms and settle each overshoot.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/motion.mjs).
2. Use the demo as the timing reference. Keep the final informational frame readable.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh staggered-headline --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Original procedural artwork and motion. Uses the browser's system fonts.
