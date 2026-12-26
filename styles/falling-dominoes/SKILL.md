---
name: falling-dominoes
description: Create a falling dominoes animated film using this TriReel style and deterministic browser rendering.
---

# Falling dominoes

A marble tips a row of painted tiles. The last one trips the carnival prize.

Set pitch, width and height together. Use the first contact angle for the next start and key the prize to the final fall. Stylised rotation after contact.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/falling-dominoes.mjs).
2. Strike at 1.05 s. Cascade at 0.69 s intervals and spring the star from 6.82 to 8.32 s.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh falling-dominoes --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Material or mechanism reference: [Exploratorium, The Domino Effect](https://www.exploratorium.edu/sites/default/files/dominoeffect.pdf). Original procedural art, seed 2612. Reviewed 26 December 2026.
