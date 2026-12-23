---
name: jacquard-weaving
description: Create a jacquard weaving animated film using this TriReel style and deterministic browser rendering.
---

# Jacquard weaving

A shuttle threads gold through indigo. Two eyes emerge, then an owl grips a woven branch.

Edit the binary card(x, y) motif and the indigo warp and gold weft palette. A raised warp hides the weft. Match the shuttle direction to row parity. Leave the eyes in frame as the view widens.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/jacquard.mjs).
2. Track the shuttle through the eye until 2 s. Widen over the plumage, seat the claws on their branch by 7 s and finish the hem by 8 s. Let the silk catch the light, then hold.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh jacquard-weaving --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Material or mechanism reference: [Jacquard Hand Loom, Science Museum Group](https://collection.sciencemuseumgroup.org.uk/objects/co8405056/jacquard-hand-loom). Original procedural owl, loom, shuttle and yarn. Seed 2312. The lift grid illustrates the motif, without the binding structure of a production textile. Reviewed 23 December 2026.
