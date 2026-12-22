---
name: botanical-phyllotaxis
description: Create a botanical phyllotaxis animated film using this TriReel style and deterministic browser rendering.
---

# Botanical phyllotaxis

A close-up of two interlocking seed spirals pulls back to reveal a sunflower as a bee lands.

Set the divergence with goldenAngle and the spacing with the square-root radius. Keep the incoming bee clear of the disc until the petals open.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/sunflower.mjs).
2. Grow 377 florets through 5 s, pull back through 6.8 s and land the bee at 8.5 s.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh botanical-phyllotaxis --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Material or mechanism reference: [Phyllotaxis, Wolfram MathWorld](https://mathworld.wolfram.com/Phyllotaxis.html). Original procedural art with seed 734. Reviewed 22 December 2026.
