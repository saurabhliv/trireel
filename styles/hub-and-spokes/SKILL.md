---
name: hub-and-spokes
description: Create a hub and spokes animated film using this TriReel style and deterministic browser rendering.
---

# Hub and spokes

Trace a signal from the hub to six stations and watch the confirmation ring close.

Expand six radial edges from the hub and send timed pulses after each endpoint appears. Close the ring once the final signal arrives.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/motion.mjs).
2. Use the demo as the timing reference. Keep the final informational frame readable.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh hub-and-spokes --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Original procedural artwork and motion. Uses the browser's system fonts.
