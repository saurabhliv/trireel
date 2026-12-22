# TriReel

**Open-source AI animation you can edit, with any model that writes JavaScript.**

TriReel is a library for code-rendered video and procedural 2D and 3D animation. Turn a brief into an editable JavaScript scene and play it in your browser with Canvas or Three.js. Where a conventional video generator gives you a clip, TriReel gives you control of the scene. Adjust the camera, timing, or motion in code and render again while keeping the parts you like.

## See TriReel in motion

| Watercolor wash | Risograph registration | Shadow puppet theatre |
| :---: | :---: | :---: |
| <img src="media/readme/after-the-rain.gif" alt="A sailboat crosses a misty watercolor lake toward a lantern-lit dock" width="260"> | <img src="media/readme/saturday-at-the-market.gif" alt="A misaligned pink ink pass shifts into register on a market poster" width="260"> | <img src="media/readme/the-lantern-door.gif" alt="A shadow-puppet bird lifts a latch and frees a glowing lantern" width="260"> |
| *After the Rain* | *Saturday at the Market* | *The Lantern Door* |

[Explore all demos](https://saurabhliv.github.io/trireel/#library) · [Compare five styles side by side](https://saurabhliv.github.io/trireel/#comparison) · [Get collection updates](https://saurabhliv.github.io/trireel/#updates)

- **Bring your model.** Use GPT, Claude, Gemini, or a local coding model. Give it the [TriReel film skill](skills/make-film/SKILL.md) and a style recipe to start.
- **Make targeted revisions.** Keep the same scene and assets while changing a shot, a pose, or the duration of a beat. Render the result in landscape or portrait.
- **Start from a working example.** The public library includes 19 editable starter styles and five collection previews. The starter source is Apache-2.0 with a [credit request for finished films](docs/editions.md).

[Offline gallery](preview.html) · [Catalog brief](TriReel-animation-catalog-v2.md) · [Production goal](docs/demo-production-goal.md)

**Find a style you want to use?** [Star TriReel on GitHub](https://github.com/saurabhliv/trireel) to save it for your next film.

## Demo gallery

| Reel | Styles |
| --- | --- |
| The Seed | [Paper cut-out puppets](styles/paper-cut-out-puppets/scene/index.html), [Chalkboard drawing](styles/chalkboard-drawing/scene/index.html), [Warli-inspired storytelling](styles/warli-inspired-storytelling/scene/index.html), [Clay stop-motion](styles/clay-stop-motion/scene/index.html), [Cinematic 3D narrative](styles/cinematic-3d-narrative/scene/index.html) |
| Technical films | [Exploded product](styles/exploded-product/scene/index.html), [Blueprint plan](styles/blueprint-plan/scene/index.html), [Isometric city](styles/isometric-city/scene/index.html), [Hub and spokes](styles/hub-and-spokes/scene/index.html) |
| Type and information | [Staggered headline](styles/staggered-headline/scene/index.html), [Caption highlight](styles/caption-highlight/scene/index.html), [Ranked bars](styles/ranked-bars/scene/index.html) |
| Paint and print | [Stained glass](styles/stained-glass/scene/index.html), [Watercolor wash](styles/watercolor-wash/scene/index.html), [Linocut print](styles/linocut-print/scene/index.html) |
| Optical toy | [Optical toy zoetrope](styles/optical-toy-zoetrope/scene/index.html) |
| Motion studies | [Spirograph](styles/spirograph/scene/index.html), [Comet trails](styles/comet-trails/scene/index.html), [Iris aperture](styles/iris-aperture/scene/index.html) |

Open `preview.html` in a current browser without setup. It bundles the gallery and the Canvas renderers. The hosted scene links above work when you serve the project directory. The gallery comparison uses a shared 10-second timeline so you can inspect the same moment across all five versions.

## Run and edit the source

Requires Python 3. For the Three.js renderer and the export pipeline, use Node.js 20 or newer.

```sh
npm install
npm run serve
```

Open [http://127.0.0.1:8765](http://127.0.0.1:8765). For Canvas-only development you can run `python3 -m http.server 8765 --bind 127.0.0.1` directly. Four scenes use the optional Three.js renderer through the installed package and fall back to Canvas software projection when WebGL or the dependency is unavailable. Each scene shows its active renderer.

Each `styles/<id>/` folder contains a portable `SKILL.md`, a `STYLE.md` entry point, a runnable `scene/index.html`, and `demo.json` with its source, renderer, provenance and format metadata. Use `?t=5.1&aspect=9:16` to open a paused frame. Add `renderer=software` to select the same 3D projection used by the offline gallery.

## Render a film

Install FFmpeg with H.264 support and Playwright's Chromium. On macOS you can use `brew install ffmpeg` if you already use Homebrew. Playwright can install its own browser.

```sh
npx playwright install chromium
./render.sh exploded-product --aspect 9:16 --full
./render.sh exploded-product --aspect 16:9 --still 5.1 --output renders/relay-poster.png
./render.sh iris-aperture --output renders/iris-demo.gif
```

The export pipeline seeks to exact frame times, captures each frame in Chromium, and encodes MP4 or GIF with FFmpeg. The default output is 960×540 or 540×960. Use `--full` for 1920×1080 or 1080×1920 and `--fps` for the output frame rate. Starter MP4 and GIF exports display “Made with TriReel” during the final hold. Each artifact gets a sibling `.perf.json` report containing measured capture throughput and the active renderer. Use `--renderer three` to require Three.js for a 3D scene.

### Recorded Hindi or Hinglish voiceover

Generate cues locally with Whisper.cpp and a multilingual model, or bring your own UTF-8 SRT. Use `auto` for automatic language selection, and review the wording and cue boundaries for mixed-language speech.

```sh
tools/transcribe.sh voice.m4a /path/to/multilingual-model.bin cues.json auto
# If you already have a transcript with timecodes:
node tools/transcript.mjs voice.srt cues.json
./render.sh caption-highlight --aspect 9:16 --audio voice.m4a --cues cues.json
```

The sample caption scene accepts nonoverlapping cues within its 10-second timeline. For a one-off film with longer narration, extend the scene and align its beats or cuts to the recorded cue boundaries. The export muxes audio against the scene duration.

## Use TriReel in a coding agent

`./install.sh` installs the film skill into the project's Codex and Claude Code directories. Cursor and other agents can read [the same plain Markdown skill](skills/make-film/SKILL.md) and the selected style recipe.

> Make a 10-second vertical film in Exploded product style. Introduce a portable air monitor, reveal its four internal modules, and finish with a readable product hold.

## Catalog and verification

The [v2 catalog](TriReel-animation-catalog-v2.md) is the source of truth for planned entries. Run `python3 tools/catalog.py` after changing the catalog or adding a demo and `python3 tools/portable.py` to rebuild the offline preview. Start a new style with an independent technique, editable source, documented inputs and original audiovisual assets. A different palette or crop is a variant.

`npm run verify` checks the inventory, scene recipes, cue parsing, and exact repeatability of the draw commands in both formats. `npm run verify:browser` checks browser pixels and requires the installed Three.js and Playwright dependencies. The offline preview also provides a Canvas check at `preview.html?qa=1`.

### GitHub publishing

The [catalog roadmap](docs/catalog-roadmap.md) targets 50 editable free styles in total and 500+ additional rendered previews, with research and admission criteria for each style. The count grows as demos pass review.

The GitHub workflow tests changes and builds a Pages artifact from the starter gallery. It bundles the pinned Three.js build and its license. The deploy job runs only on a manual dispatch from the public repository's `main` branch, after Pages is enabled with GitHub Actions in its settings. Preview films are published as rendered video. Explore them and follow collection updates on GitHub Pages.
