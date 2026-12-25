---
name: pixel-art-character-acting
description: Create a pixel-art character acting animated film using this TriReel style and deterministic browser rendering.
---

# Pixel-art character acting

A night operator taps a dead radio. A reply lights the room and both arms shoot up.

Work on the integer grid. Change arm endpoints on held exposures and time the eyes to the receiver lamp.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/pixel-art-character-acting.mjs).
2. Wait for a signal to 2 s. Tap twice, pause, then react to the restored signal at 6 s. Hold the cheer by 8.5 s.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh pixel-art-character-acting --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Material or mechanism reference: [Pixel art colour palette and shading, Adobe](https://www.adobe.com/uk/products/firefly/discover/pixel-art-colour-palette.html). Original procedural illustration, seed 251225. Reviewed 25 December 2026.
