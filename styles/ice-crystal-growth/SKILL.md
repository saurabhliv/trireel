---
name: ice-crystal-growth
description: Create a ice crystal growth animated film using this TriReel style and deterministic browser rendering.
---

# Ice crystal growth

A hexagonal seed grows six spears. Side branches split again and the tips catch the last light.

Set the arm length, node spacing and daughter angles together. Trigger each daughter only when the front passes its node. Repeat the sector six times.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/ice-crystal-growth.mjs).
2. Open tight on the plate. Follow primary growth to 5.6 s. Finish side branches by 7.6 s. Light the facets and hold by 8.7 s.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh ice-crystal-growth --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Material or mechanism reference: [Branching, SnowCrystals](https://snowcrystals.com/branching/branching.html). Geometric growth model. Original procedural art, seed 2512. Reviewed 25 December 2026.
