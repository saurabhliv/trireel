---
name: voxel-assembly
description: Create a voxel assembly animated film using this TriReel style and deterministic browser rendering.
---

# Voxel assembly

Courses of stone fly into a stepped tower. Its lantern opens a path over the sea.

Set each floor radius and colour. Project unit blocks onto equal isometric axes and order the cells by layer and diagonal. Anchor the beam to the lantern.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/voxel-assembly.mjs).
2. Stack the plinth and striped shaft, cap by 6.3 s, ignite at 6.42 s and extend the beam until 8.28 s.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh voxel-assembly --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Material or mechanism reference: [Bryn Mawr, Viewing and isometric projection](https://cs.brynmawr.edu/Courses/cs312/fall2010/lectures/312-06-viewing.pdf#page=27). Original procedural art, seed 2612. Reviewed 26 December 2026.
