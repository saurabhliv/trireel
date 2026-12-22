---
name: clay-stop-motion
description: Create a clay stop-motion animated film using this TriReel style and deterministic browser rendering.
---

# Clay stop-motion

A tiny gardener plants an apple tree. A falling apple gives the resident snail a surprise.

Stage matte, squat forms on a textured miniature set and hold each pose on an 11 Hz timeline.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/scenes-3d.mjs).
2. Approach and plant by 5.5 s. Grow the tree and fruit. Drop the apple at 8.6 s and settle after one bounce.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh clay-stop-motion --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Three.js with Canvas software projection fallback. Original procedural artwork and motion. Uses the browser's system fonts.
