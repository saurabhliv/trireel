---
name: caption-highlight
description: Create a caption highlight animated film using this TriReel style and deterministic browser rendering.
---

# Caption highlight

A paper plane carries a letter across the city to a rooftop cat. Follow the highlighted words in Hindi and English.

Use UTF-8 cue text with start and end times in seconds. Divide each cue evenly across its words. Page longer cues at word boundaries and hide the caption during gaps.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/motion.mjs).
2. Use the demo as the timing reference. Keep the final informational frame readable.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh caption-highlight --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Original procedural artwork and motion. Uses the browser's system fonts.
