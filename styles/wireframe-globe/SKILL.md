---
name: wireframe-globe
description: Create a wireframe globe animated film using this TriReel style and deterministic browser rendering.
---

# Wireframe globe

A tilted navigation grid spins until its amber coordinates meet the sight.

Rotate meridians and parallels with the same tilt. Project orthographically and use depth to dim the far half. Put the beacon on a named crossing.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/wireframe-globe.mjs).
2. Track latitude, bring the marked meridian from behind, brake at 7.95 s and fade two acquisition pulses by 9 s.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh wireframe-globe --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Material or mechanism reference: [University of Kentucky, The Sphere Revisited](https://www.ms.uky.edu/~perry/213-f19-perry/_assets/lectures/lec_37_16_6.pdf#page=23). Original procedural art, seed 2612. Reviewed 26 December 2026.
