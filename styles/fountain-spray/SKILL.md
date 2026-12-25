---
name: fountain-spray
description: Create a fountain spray animated film using this TriReel style and deterministic browser rendering.
---

# Fountain spray

A single courtyard nozzle sends paired arcs over a tiled pool. A golden centre jet crowns the fan.

Derive each droplet from launch time, horizontal velocity and vertical acceleration. Stagger paired launches and align impacts with the pool.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/fountain-spray.mjs).
2. Open on the first pair. Expand the fan in stages to 5 s. Lift a brighter centre jet, then sustain the full display from 8 s.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh fountain-spray --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Material or mechanism reference: [Projectile Velocity Components, The Physics Classroom](https://www.physicsclassroom.com/getattachment/Physics-Video-Tutorial/Vectors-and-Projectiles/Projectile-Velocity-Components/Lecture-Notes/LessonNotes.pdf?lang=en-US). Stylised ballistic jets. Original procedural art, seed 2512. Reviewed 25 December 2026.
