# TriReel launch roadmap

The first release target is **50 free styles total** across 2D, 3D, hybrid animation and motion graphics. Each free style includes a playable demo, an editable recipe and source under Apache-2.0. Starter film exports include a credit and we request attribution for published work.

The second target is **500+ additional styles with public, rendered previews**. Each preview will show a distinct technique and a scene built around a suitable subject. The original 304-entry research inventory provides starting points. The gallery tracks runnable styles, video previews and planned entries separately.

Use the email form on the GitHub Pages gallery to register interest in the expanded collection. Google Forms holds responses privately, requires a verified Google account email and accepts one signup per account. Evaluate unique signups and feedback from creators using the starter before deciding whether to invest in a hosted renderer, checkout, paid delivery or an MCP integration.

## Admission

For each proposed style, keep a short research note with these fields.

1. **Technique and evidence.** Name the underlying method and cite a primary or expert source, such as an archive, museum, artist's documented workflow, technical paper or official documentation. Preserve the title, URL and access date.
2. **Closest existing entry.** Compare the mechanism, visible behaviour and the creator's use case. If users would get the same result by changing subject, colour, camera angle, timing or aspect ratio, keep the proposal as a variant under the same style.
3. **Showcase-quality original demo.** Choose a specific subject and a setting that make the technique readable. Add supporting objects, layered staging, light or secondary motion where they strengthen the composition. Give the film a clear opening, action and payoff. Record those timestamps, the editable inputs and the asset provenance. A mechanism test stays a prototype until a visual review confirms the demo works as a standalone showcase.
4. **Verification.** Reproduce the demo from source. Verify seeking and the advertised ratios. Review direction, framing, pacing, readability, and whether the chosen subject demonstrates the defining technique at multiple points in both formats. Make one standalone demo or rendered preview publicly watchable. Use the edition terms appropriate to the release.
5. **Count.** Report researched ideas, working prototypes and released styles separately. Count each unique released style once in its release track. An eventual largest-library claim requires a dated comparison with equivalent release criteria.

## First research pass

Read 20 December 2026. The comparisons below are based on the current 304-entry inventory. Candidate entries require a working prototype and review before they join the release count.

| Technique | Candidate demo | Closest entry and decision | Reference |
| --- | --- | --- | --- |
| Pinscreen relief | Press a relief of a lighthouse into a virtual pinboard, then sweep a grazing light across it so the same pin heights produce different shadow lengths. | Compare with Pointillist painting. **Prototype separately.** Grain and shading come from height-dependent shadows rather than coloured dots. | [NFB, Animation Techniques: Pinscreen](https://blog.nfb.ca/blog/2018/07/25/animation-techniques-pinscreen/) |
| Direct film scratching | A diver swims between original scratched contours. Draw frame-local scratches on a rolling strip so the marks jitter with the transport. | Compare with Sgraffito reveal. **Prototype separately.** Require independently scratched frame states and film transport; a single coating reveal belongs under Sgraffito. | [Ngā Taonga Sound & Vision, Free Radicals](https://www.ngataonga.org.nz/search-use-collection/search/F7706/) |
| Optical soundtrack graphics | Use one original pulse pattern to drive synthesized sound and a synchronized strip of line widths, showing the shared representation during playback. | Compare with audio-reactive entries. **Prototype separately.** Construct the sound and image from the same source pattern. A visualization that reacts to an existing track stays with the audio-reactive family. | [NFB, Synchromy](https://www.nfb.ca/film/synchromy/) |
| Charcoal erasure animation | Redraw an empty station at successive times. Carry erased marks forward as ghosts and expose the actual changes in the same drawing. | **Variant of Charcoal sketch for now.** Revisit only after a side-by-side shows that accumulated state changes the way creators work and what they can make. | [MoMA, Preparing the Flute](https://www.moma.org/collection/works/101928) |
| Phenakistoscope | Place phases of a moth's wingbeat around a rotating disc and demonstrate sampling the phases through slits. | **Variant of Optical toy zoetrope for now.** A disc and drum both sample discrete images through slits. A separate listing needs stronger evidence of a distinct capability. | [Library of Congress, Origins of Motion Pictures](https://www.loc.gov/collections/edison-company-motion-pictures-and-sound-recordings/articles-and-essays/history-of-edison-motion-pictures/origins-of-motion-pictures/) |
| L-system plant growth | Animate a woody plant from a small rewrite grammar and expose when branches and leaves become eligible to grow. | **Variant of L-system border.** Both start from a rewriting grammar. Revisit if a developmental model adds visibly distinct behaviour and editing controls. | [Prusinkiewicz, Lindenmayer and Hanan, Developmental Models of Herbaceous Plants](https://www.algorithmicbotany.org/papers/developmental.sig1988.html) |


## Launch checkpoint

- **Public starter:** [15 playable demos](https://saurabhliv.github.io/trireel/) deployed from the public repository. The live Canvas gallery passed 150 frame checks and the flagship loaded using Three.js. [Deployment run](https://github.com/saurabhliv/trireel/actions/runs/50637787945)
- **Pinscreen relief, Last Light:** 12-second prototype. The relief emerges from a near-flat pin field, a sailboat enters the harbour, and a lighthouse beam sweeps the sea. Six timestamps replayed identically in landscape and portrait.
- **Direct film scratching, Beneath the Surface:** 12-second prototype. Frame-local scratches form a diver, kelp, and a passing school of fish. Film advance and gate weave make individual frame marks visible. Six timestamps replayed identically in landscape and portrait.
- **Optical soundtrack graphics, Signal Garden:** 12-second prototype. The same note events control graphical density and generate an original three-voice soundtrack. Six timestamps replayed identically in landscape and portrait, and the generated audio passed a non-silence and finite-sample check.
- **Baseline as of the original release.** The three showcases have public video previews in both formats.

- **Stained glass, The Kingfisher Window:** Added to the editable starter. Separate panes form a kingfisher, reeds and a sun. A moving backlight changes the transmitted colours while the leaded pattern holds still.


## 21 December 2026 starter batch

| Style | Original demo | Closest technique and defining difference |
| --- | --- | --- |
| Watercolor wash | A sailboat crosses a misty mountain lake as pigment spreads into wet areas and gathers at the drying edges. | Compare with gouache. Translucent washes let the paper and earlier layers show through. |
| Linocut print | A reversed heron plate passes through a press and transfers a two-ink coastal illustration. | Compare with direct film scratching. Carved negative spaces control what transfers to paper during a relief impression. |
| Optical toy zoetrope | A moth strip spins in a slotted drum, with a separate view that shows the sampled wingbeats. | Compare with general looping motion. The drum and slit views share the same sequence of discrete poses. |
