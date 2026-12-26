---
name: prism-split
description: Create a prism split animated film using this TriReel style and deterministic browser rendering.
---

# Prism split

One beam wakes seven coloured receivers and opens a flower of light.

Place the entry on the left face and solve the exit points on the right. Set the seven target heights and stagger the fronts. Illustrative angles.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/prism-split.mjs).
2. Reach the prism at 1.25 s. Send the colours to their sockets from 2.45 s. Open the flower by 8.25 s.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh prism-split --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Material or mechanism reference: [The Physics Classroom, Visible Light Spectrum](https://www.physicsclassroom.com/getattachment/Physics-Video-Tutorial/Light-and-Color/Electromagnetic-and-Visible-Light-Spectrum/Lecture-Notes/LessonNotes.pdf?lang=en-US). Original procedural art, seed 2612. Reviewed 26 December 2026.
