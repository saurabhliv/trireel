---
name: paper-quilling
description: Create a paper quilling animated film using this TriReel style and deterministic browser rendering.
---

# Paper quilling

Tight paper spirals loosen in pairs until the tail frames a blue peacock.

Change turn count, pitch and pinch. Offset the paper edges for thickness and open the outer pairs last.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/paper-quilling.mjs).
2. Fan the tall coils through 5.7 s. Tuck the shorter row into the gaps and raise the head by 8.4 s.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh paper-quilling --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Material or mechanism reference: [MFA Boston, Paper Quilling](https://www.mfa.org/programs/community-programs/art-making-at-home/paper-quilling). Original procedural art, seed 2612. Reviewed 26 December 2026.
