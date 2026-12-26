---
name: robot-arm-pick-and-place
description: Create a robot arm pick and place animated film using this TriReel style and deterministic browser rendering.
---

# Robot arm pick and place

A twin-link loader carries two cells to a charging bay. Five lamps confirm the connection.

Solve the elbow from the perpendicular bisector of the base to grip segment. Carry each cell along the wrist arc between closure and release. Keep targets within reach.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/robot-arm-pick-and-place.mjs).
2. Grip at 0.94 s, transfer to 2.9 s, return empty, repeat 3.85 s later and park by 8.34 s.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh robot-arm-pick-and-place --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Material or mechanism reference: [Stony Brook, Computer Animation, two-link inverse kinematics](https://www3.cs.stonybrook.edu/~cse328/lecture-notes/computer-animation.pdf#page=103). Original procedural art, seed 2612. Reviewed 26 December 2026.
