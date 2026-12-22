---
name: watercolor-wash
description: Create a watercolor wash animated film using this TriReel style and deterministic browser rendering.
---

# Watercolor wash

A lantern boat crosses a rain-dark mountain lake. The storm breaks, swallows pass overhead and the boat reaches a lit landing.

Build layered, granulated washes on warm paper. Let the rain clear into an amber wash and carry the boat’s lantern across the frame to the landing.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/watercolor.mjs).
2. 0 to 3 s, establish the crossing through rain. 3 to 7 s, open a warm wash in the sky and carry its reflection onto the lake. 7 to 10 s, settle the boat beside the landing light.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh watercolor-wash --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Material or mechanism reference: [Watercolor, The Metropolitan Museum of Art](https://www.metmuseum.org/perspectives/materials-and-techniques-drawing-watercolor). Seeded granulation, irregular ridge contours and translucent gradients approximate wet pigment and drying edges. The landscape and all scene geometry are original. Reviewed 21 December 2026.
