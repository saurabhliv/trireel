---
name: kintsugi-inspired-ceramic-repair
description: Create a kintsugi-inspired ceramic repair animated film using this TriReel style and deterministic browser rendering.
---

# Kintsugi-inspired ceramic repair

Four porcelain shards close around a broken wave. Gold flows down the joins and a reflection crosses the repaired plate.

Redraw each fracture from the common junction to beyond the rim. Derive neighbouring masks from the same points. Edit the wave bands inside the clipped plate.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/kintsugi-inspired-ceramic-repair.mjs).
2. Seat the shards by 4 s. Run gold out to the rim from 4 to 7 s. Pass light over the glaze and hold from 8.6 s.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh kintsugi-inspired-ceramic-repair --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Material or mechanism reference: [Crafts in Asia, ASEF](https://culture360.asef.org/media/2022/08/ASEF%20Culture360_Crafts%20in%20Asia_Pathways%20to%20Sustainability_FINAL.pdf#page=24). Stylised lacquer repair with compressed steps. Original procedural art, seed 2512. Reviewed 25 December 2026.
