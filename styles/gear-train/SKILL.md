---
name: gear-train
description: Create a gear train animated film using this TriReel style and deterministic browser rendering.
---

# Gear train

A ruby crank drives three brass wheels. A crescent sets and a gold sun rises above an enamel mountain range.

Change the three even tooth counts together with the dial radius and camera limits. Keep one module across the train. Key the sky to the output shaft and pin the mountains to the case.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/daybreak.mjs).
2. Follow the crank through its first stroke to 2 s. Pull back over the idler by 4 s. Follow sunrise to 7.9 s, then hold the dial and the complete gear train.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh gear-train --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Material or mechanism reference: [Design Example: Gears, Carnegie Mellon](https://courses.ideate.cmu.edu/16-223/f2026/text/mechanism/gears.html). Original extruded gear profiles, sky and peaks, seed 2412. Orthographic Canvas projection with simplified tooth flanks for illustration. Reviewed 24 December 2026.
