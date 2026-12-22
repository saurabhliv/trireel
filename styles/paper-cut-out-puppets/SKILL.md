---
name: paper-cut-out-puppets
description: Create a paper cut-out puppets animated film using this TriReel style and deterministic browser rendering.
---

# Paper cut-out puppets

A builder fits the missing plank in a paper bridge. A puppy tests the repair.

Keep the plank pinned to the puppet’s grip until it aligns with the missing slat. Let the puppy cross only after release.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/bridge.mjs).
2. Carry the slat to the gap by 4 s, seat and release it by 5.8 s, then cross from 6 to 9.3 s and hold.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh paper-cut-out-puppets --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Original procedural artwork and motion. Uses the browser's system fonts.
