---
name: l-system-border
description: Create a l-system border animated film using this TriReel style and deterministic browser rendering.
---

# L-system border

A bee follows twin branching borders to the heart of a flower.

Rewrite X as F[+X][-X]FX three times. Save pose and time on each push. Shorten side shoots and place coloured buds at terminal symbols.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/l-system-border.mjs).
2. Climb the rails through 5.8 s, land in the medallion, complete the top edge and bloom by 8.5 s.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh l-system-border --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Material or mechanism reference: [Prusinkiewicz and Lindenmayer, The Algorithmic Beauty of Plants](https://www.algorithmicbotany.org/papers/abop/abop.lowquality.pdf#page=13). Original procedural art, seed 2612. Reviewed 26 December 2026.
