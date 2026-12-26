---
name: oscilloscope-xy-drawing
description: Create a oscilloscope xy drawing animated film using this TriReel style and deterministic browser rendering.
---

# Oscilloscope XY drawing

Two dials pull a green beam into a knot on a vintage scope.

Keep horizontal frequency at two. Sweep vertical frequency through one, two and three. Offset phase to round the central loop. Synthetic signals are silent.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/oscilloscope-xy-drawing.mjs).
2. Tune through 2.7 s, shift phase to 4.7 s, lock at 6.9 s and sustain the bright tip.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh oscilloscope-xy-drawing --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Material or mechanism reference: [MathWorld, Lissajous Curve](https://mathworld.wolfram.com/LissajousCurve.html). Original procedural art, seed 2612. Reviewed 26 December 2026.
