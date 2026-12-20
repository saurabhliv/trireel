---
name: warli-inspired-storytelling
description: Create a warli-inspired storytelling animated film using this TriReel style and deterministic browser rendering.
---

# Warli-inspired storytelling

Watch a village gather around a growing tree under a radiant sun, with line-drawn huts and dancing figures.

Use ivory figures with opposing triangular torsos on an earthen field. Let the neighbours join on the final beat.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/story-2d.mjs).
2. 0–4.6 s approach; 4.6–5.7 s planting; 5.7–8.25 s growth; 8.25–10 s hold.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh warli-inspired-storytelling --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Original procedural artwork and motion. Uses the browser's system fonts. Visual reference: [Untitled II, attributed to Jivya Soma Mashe, Seattle Art Museum](https://art.seattleartmuseum.org/objects/49211/untitled-ii). The figures use opposing triangles and the demo has an original scene and composition.
