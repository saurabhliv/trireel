---
name: cam-and-follower
description: Create a cam and follower animated film using this TriReel style and deterministic browser rendering.
---

# Cam and follower

A brass lobe lifts a hidden bird. Each call opens its wings.

Adjust lobe height and exponent. Find the topmost rotated sample for the shoe and attach the bird to its centre. Keep the contact within the shoe.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/cam-and-follower.mjs).
2. Start mid-call. Retract, repeat and brake with the wings open at 8.25 s.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh cam-and-follower --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Material or mechanism reference: [Carnegie Mellon, Cams](https://www.cs.cmu.edu/~rapidproto/mechanisms/chpt6.html). Original procedural art, seed 2612. Reviewed 26 December 2026.
