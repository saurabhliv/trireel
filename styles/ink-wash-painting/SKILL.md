---
name: ink-wash-painting
description: Create a ink wash painting animated film using this TriReel style and deterministic browser rendering.
---

# Ink wash painting

A wet brush lays down a winter perch. A sparrow lands and the branch bows.

Vary pressure with the width envelope and dilute the outer strokes. Keep the feet on the moving perch.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/ink-wash-painting.mjs).
2. Paint the stalks and leaves by 5 s. Land at 6.6 s and settle the branch by 8.6 s.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh ink-wash-painting --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Material or mechanism reference: [Bamboo in the Wind, Metropolitan Museum](https://www.metmuseum.org/art/collection/search/78108). Original procedural illustration, seed 251225. Reviewed 25 December 2026.
