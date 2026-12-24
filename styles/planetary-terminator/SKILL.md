---
name: planetary-terminator
description: Create a planetary terminator animated film using this TriReel style and deterministic browser rendering.
---

# Planetary terminator

A necklace of harbour lights turns into morning. The lamps go dark as the sun reveals a turquoise archipelago.

Change the island field, spin and light direction together. Project the city with the same longitude as the terrain and dim its lights with the local solar elevation.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/pelagos.mjs).
2. Open close on the glowing bay. Pull back by 4 seconds to reveal the globe. Carry the harbour through twilight, dim the lamps and settle on the coastline by 8.5 seconds.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh planetary-terminator --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Material or mechanism reference: [Earth at Twilight, NASA](https://science.nasa.gov/resource/tidally-locked-planets-earth-at-twilight/). Fictional globe, coast and light map generated from original maths, seed 241224. Artistic projection with compressed time. Reviewed 24 December 2026.
