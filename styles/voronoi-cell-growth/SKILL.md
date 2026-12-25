---
name: voronoi-cell-growth
description: Create a voronoi cell growth animated film using this TriReel style and deterministic browser rendering.
---

# Voronoi cell growth

Ruby seeds swell inside a split rind. Facets form wherever neighbouring jewels meet.

Move the seed sites inside the fruit circle. Intersect every cell with its neighbours’ nearer half-planes. Keep growth fronts centred on each site.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/voronoi-cell-growth.mjs).
2. Open on scattered seeds, grow until neighbours meet at 2 to 6 s, pass a glint across the packed cells and settle by 8.6 s.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh voronoi-cell-growth --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Material or mechanism reference: [Voronoi Diagram, MathWorld](https://mathworld.wolfram.com/VoronoiDiagram.html). Artistic fruit section. Original procedural art, seed 2512. Reviewed 25 December 2026.
