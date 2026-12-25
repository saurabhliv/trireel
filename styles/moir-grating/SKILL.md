---
name: moir-grating
description: Create a moiré grating animated film using this TriReel style and deterministic browser rendering.
---

# Moiré grating

Two finely ruled screens slip across one another. Broad bands sweep the dial and narrow to a single bright channel.

Set the equal line pitches, rotate the upper disc and control the relative offset. Keep the phone sample pitch above two pixels.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/moir-grating.mjs).
2. Swing the upper grating across the fixed layer to 4 s. Approach alignment slowly and lock the dial at 8.4 s.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh moir-grating --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Material or mechanism reference: [Moiré Patterns Table, Exploratorium](https://annex.exploratorium.edu/xref/exhibits/moire_patterns_table.html). Original ruled discs. Original procedural art, seed 2512. Reviewed 25 December 2026.
