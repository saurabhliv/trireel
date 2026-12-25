---
name: heat-haze-refraction
description: Create a heat haze refraction animated film using this TriReel style and deterministic browser rendering.
---

# Heat haze refraction

A red flag shimmers above a desert highway. A passing shadow stills the air and reveals the finish line.

Set the displacement amplitude by height. Keep the roadside marker outside the distorted layer.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/heat-haze-refraction.mjs).
2. Show the wavering flag to 5 s. Sweep shade across the asphalt and resolve the checks by 8 s.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh heat-haze-refraction --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Material or mechanism reference: [Death Valley Mirage, Atmospheric Optics](https://www.atoptics.co.uk/blog/death-valley-mirage-opod/). Original procedural illustration, seed 251225. Reviewed 25 December 2026.
