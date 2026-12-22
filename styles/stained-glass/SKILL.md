---
name: stained-glass
description: Create a stained glass animated film using this TriReel style and deterministic browser rendering.
---

# Stained glass

Pull back from a kingfisher’s glass feathers as sunlight spills through the window onto the floor.

Build the bird, sun, reeds and background as separate glass panes. Keep their lead boundaries fixed and move the backlight behind them.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/glass.mjs).
2. Reveal the leaded arch at 0 to 2.5 s, sweep daylight across the bird and reeds at 2.5 to 6.7 s, then hold on the coloured light reaching the floor.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh stained-glass --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Original procedural pane geometry and lighting. Material reference: [Stained Glass in Medieval Europe, The Metropolitan Museum of Art](https://www.metmuseum.org/pt/essays/stained-glass-in-medieval-europe). Reviewed 20 December 2026.
