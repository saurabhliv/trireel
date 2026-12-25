---
name: radar-sweep
description: Create a radar sweep animated film using this TriReel style and deterministic browser rendering.
---

# Radar sweep

A scope scans three islands. Two passes pick out a moving return and a third lights a pair of rescue brackets.

Set polar bearings and ranges in contacts. Record detections at beam crossing and retain earlier positions at lower intensity.

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/radar-sweep.mjs).
2. Scan the archipelago by 2.8 s. Compare a second pass by 5.6 s. Acquire the third echo near 6.4 s and stop the sweep by 8.4 s.
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh radar-sweep --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

Canvas 2D. Material or mechanism reference: [Radar scanning, National Weather Service](https://www.weather.gov/media/tbw/workouts/2022jan25_ww_radarSatellite.pdf#page=11). Fictional marine display. Original procedural art, seed 2512. Reviewed 25 December 2026.
