---
name: make-film
description: Create a code-rendered animation from an idea using the TriReel style library, timed shots and deterministic export.
---

# Make a film with TriReel

Start from the TriReel project root, which contains `render.sh`, `styles/` and `engine/`. This recipe also works as plain Markdown in any coding agent.

1. Select a runnable style from the gallery or `gallery/catalog.mjs`. Read its `styles/<id>/SKILL.md` and `demo.json`. Use the catalog to find planned techniques if the user wants to develop a new style.
2. Convert the idea into a short script and a shot plan. Record the target ratio, duration, on-screen copy, palette, and the subject or data for each shot. Preserve source facts and supplied brand assets.
3. If the user supplies recorded narration, obtain reviewed SRT or generate cue timings using `tools/transcribe.sh` and a local multilingual model. Use cue start and end times to place key actions and holds. Use `tools/transcript.mjs` to convert SRT into JSON. Check Hindi and English text where the narration code-switches.
4. Adapt the selected editable renderer. Derive motion from absolute seconds, keep asset provenance with the film, and keep framing and typography readable in the requested viewport. Use browser-rendered geometry, text and original artwork.
5. Inspect the opening, action midpoint and final hold. Check for cropping, overlaps, continuity and legibility. Re-seek to those frames in another order. Check both formats if they are advertised.
6. Render with `./render.sh <id> --aspect 9:16 --full` or `--aspect 16:9`. If the project has a recorded voiceover, use `--audio` and confirm sync. For the caption style use `--cues` with the reviewed timings.
7. Hand back the film, editable source and render settings. Report measured capture throughput from the sidecar and disclose any render or QA step that remains unverified.
