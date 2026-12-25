---
name: piston-and-crankshaft
description: Create a piston and crankshaft animated film using this TriReel style and deterministic browser rendering.
---

# Piston and crankshaft

A crank pumps a striped balloon full. With the last stroke it lifts free of its dock.

Set the throw and rod length. Preserve the distance between the eccentric pin and piston wrist. Accumulate air on upward strokes only.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/piston-and-crankshaft.mjs).
2. Pump to 6.4 s, release the balloon and widen to the skyline by 8.7 s. Hold the ascent.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh piston-and-crankshaft --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Material or mechanism reference: [Lubrication System, NASA Glenn](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/lubrication-system/). Illustrative hand pump, fictional balloon. Original procedural art, seed 2512. Reviewed 25 December 2026.
