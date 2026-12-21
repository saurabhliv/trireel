---
name: linocut-print
description: Create a linocut print animated film using this TriReel style and deterministic browser rendering.
---

# Linocut print

A press transfers a carved heron, a low sun and tidal channels into a two-ink relief print.

Carve tapered gaps through flat ink shapes. Show the reversed block before revealing the two-ink impression on paper.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/linocut.mjs).
2. 0 to 2 s, expose the reversed plate. 2 to 7 s, lower the sheet and roll the press. 7 to 10 s, hold on the print for inspection.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh linocut-print --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Material or mechanism reference: [Linoleum cut, Museum of Modern Art](https://www.moma.org/collection/terms/linoleum-cut). The plate, paper and ink geometry are original. Reviewed 21 December 2026.
