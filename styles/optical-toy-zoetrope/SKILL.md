---
name: optical-toy-zoetrope
description: Create a optical toy zoetrope animated film using this TriReel style and deterministic browser rendering.
---

# Optical toy zoetrope

A hand-cranked drum spins a strip of moth drawings. Look through a slit to see the separate poses turn into wingbeats.

Arrange twelve distinct moth poses on a rotating strip. Derive the magnified view from the slit sampling index on the same drum.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/zoetrope.mjs).
2. 0 to 4 s, show the drum accelerating with separate drawings inside. 4 to 6 s, reveal the sampled view. 6 to 10 s, let the wingbeats run.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh optical-toy-zoetrope --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Material or mechanism reference: [Zoetrope, Science Museum Group](https://collection.sciencemuseumgroup.org.uk/objects/co8180454/zoetrope). The inset clarifies the sampled phases without simulating a flickering light. The drum illustration and moth strip are original. Reviewed 21 December 2026.
