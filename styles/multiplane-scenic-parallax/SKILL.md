---
name: multiplane-scenic-parallax
description: Create a multiplane scenic parallax animated film using this TriReel style and deterministic browser rendering.
---

# Multiplane scenic parallax

A red-coated traveller passes through an orchard. A cottage window lights between the trees.

Set a different travel distance for each layer. Time the foreground crossing before the traveller reaches the door.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/multiplane-scenic-parallax.mjs).
2. Track through the orchard to 7.7 s. Light the house and hold the arrival by 8.6 s.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh multiplane-scenic-parallax --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Material or mechanism reference: [Multiplane guide, Walt Disney Family Museum](https://www.waltdisney.org/sites/default/files/MultiplaneGuideCurriculumPacket_Final.pdf#page=4). Original procedural illustration, seed 251225. Reviewed 25 December 2026.
