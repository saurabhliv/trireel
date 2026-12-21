---
name: watercolor-wash
description: Create a watercolor wash animated film using this TriReel style and deterministic browser rendering.
---

# Watercolor wash

Watch pigment gather along wet mountain washes as a sailboat crosses the misty lake and swallows pass overhead.

Layer cool washes over warm paper. Let soft pigment fronts expand and pool while preserving clear paper in the mountain mist.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/watercolor.mjs).
2. 0 to 3 s, spread translucent sky washes. 3 to 6 s, build overlapping mountain and lake washes. 6 to 10 s, add the boat, reeds and birds as the lake settles.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh watercolor-wash --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Material or mechanism reference: [Watercolor, The Metropolitan Museum of Art](https://www.metmuseum.org/perspectives/materials-and-techniques-drawing-watercolor). The radial gradients approximate wet pigment spread and drying edges. The landscape is original. Reviewed 21 December 2026.
