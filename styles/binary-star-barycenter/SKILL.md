---
name: binary-star-barycenter
description: Create a binary star barycenter animated film using this TriReel style and deterministic browser rendering.
---

# Binary star barycenter

A blue companion slips out from behind an amber star. Two unequal paths close around one fixed point.

Change the mass pair to redistribute the orbital radii. Keep the central mark fixed. Incline the view for conjunction, then rise above the plane to compare traces.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/binary-star-barycenter.mjs).
2. Separate the discs by 1.5 s. Lift the view by 4 s. Close both traces together by 8.4 s and hold.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh binary-star-barycenter --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Material or mechanism reference: [Binary stars, NASA](https://imagine.gsfc.nasa.gov/science/objects/binary_stars1.html). Illustrative circular orbits with exaggerated stellar sizes. Original procedural art, seed 2512. Reviewed 25 December 2026.
