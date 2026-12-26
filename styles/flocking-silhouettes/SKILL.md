---
name: flocking-silhouettes
description: Create a flocking silhouettes animated film using this TriReel style and deterministic browser rendering.
---

# Flocking silhouettes

A loose flock parts over the ridge and rises into a single flying V.

Seed lateral offsets and wing phases. Assign paired ranks behind a leader. Bank with lateral velocity before blending into the final formation. Choreographed guides replace autonomous flock simulation.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/flocking-silhouettes.mjs).
2. Divide through 3.7 s, steer the two groups into ranks by 8.5 s and keep beating wings during the hold.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh flocking-silhouettes --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Material or mechanism reference: [Princeton, Geometric Search, flocking](https://www.cs.princeton.edu/courses/archive/spring21/cos226/lectures/99GeometricSearch.pdf#page=37). Original procedural art, seed 2612. Reviewed 26 December 2026.
