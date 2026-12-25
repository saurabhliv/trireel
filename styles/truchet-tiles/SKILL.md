---
name: truchet-tiles
description: Create a truchet tiles animated film using this TriReel style and deterministic browser rendering.
---

# Truchet tiles

A patchwork of curved enamel tiles turns in waves. A bead of light tests the new circuit.

Orient opposite corner arcs in each tile. Keep the four central joins tangent. Route the light on their common circle.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/truchet-tiles.mjs).
2. Turn the outer courses first. Lock the central quartet by 5.2 s. Send light around the joined path and hold from 8.3 s.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh truchet-tiles --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Material or mechanism reference: [Truchet Tiling, MathWorld](https://mathworld.wolfram.com/TruchetTiling.html). Original arc arrangement. Original procedural art, seed 2512. Reviewed 25 December 2026.
