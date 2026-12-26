#!/usr/bin/env python3
"""Bootstrap metadata and portable entry points for the starter styles."""
import json
from html import escape
from catalog import ROOT, read_catalog

# Demo title, poster second, editable source and staging notes.
DEMOS = {
    "voxel-assembly": ('Keep the Light', 9.3, 'voxel-assembly.mjs', 'Set each floor radius and colour. Project unit blocks onto equal isometric axes and order the cells by layer and diagonal. Anchor the beam to the lantern.'),
    "wireframe-globe": ('Find the Beacon', 9.3, 'wireframe-globe.mjs', 'Rotate meridians and parallels with the same tilt. Project orthographically and use depth to dim the far half. Put the beacon on a named crossing.'),
    "l-system-border": ('The Pollinator’s Frame', 9.3, 'l-system-border.mjs', 'Rewrite X as F[+X][-X]FX three times. Save pose and time on each push. Shorten side shoots and place coloured buds at terminal symbols.'),
    "flocking-silhouettes": ('The Crossing Wind', 9.3, 'flocking-silhouettes.mjs', 'Seed lateral offsets and wing phases. Assign paired ranks behind a leader. Bank with lateral velocity before blending into the final formation. Choreographed guides replace autonomous flock simulation.'),
    "anamorphic-viewpoint-reveal": ('The Fox in the Gap', 9.3, 'anamorphic-viewpoint-reveal.mjs', 'Choose vertices in the target view. Multiply coordinates by the seeded depth of each plate. Translate the camera and divide by depth to project. Preserve face order as graphic layers.'),
    "embroidery-stitches": ('A Knot for You', 9.3, 'embroidery-stitches.mjs', 'Resample the outline at equal chord lengths. Pull each loop forward and narrow its slack as the needle advances. Offset the shadow from the thread.'),
    "robot-arm-pick-and-place": ('Second Charge', 9.3, 'robot-arm-pick-and-place.mjs', 'Solve the elbow from the perpendicular bisector of the base to grip segment. Carry each cell along the wrist arc between closure and release. Keep targets within reach.'),
    "falling-dominoes": ('Prize Run', 9.3, 'falling-dominoes.mjs', 'Set pitch, width and height together. Use the first contact angle for the next start and key the prize to the final fall. Stylised rotation after contact.'),
    "prism-split": ('Spectrum Receiver', 9.3, 'prism-split.mjs', 'Place the entry on the left face and solve the exit points on the right. Set the seven target heights and stagger the fronts. Illustrative angles.'),
    "oscilloscope-xy-drawing": ('Lock at Three', 9.3, 'oscilloscope-xy-drawing.mjs', 'Keep horizontal frequency at two. Sweep vertical frequency through one, two and three. Offset phase to round the central loop. Synthetic signals are silent.'),
    "paper-quilling": ('The Peacock Fan', 9.3, 'paper-quilling.mjs', 'Change turn count, pitch and pinch. Offset the paper edges for thickness and open the outer pairs last.'),
    "cam-and-follower": ('The Brass Cuckoo', 9.3, 'cam-and-follower.mjs', 'Adjust lobe height and exponent. Find the topmost rotated sample for the shoe and attach the bird to its centre. Keep the contact within the shoe.'),
    "geneva-drive": ('The Slide Carousel', 9.3, 'geneva-drive.mjs', 'Keep pin radius equal to centre spacing times sine of 45 degrees. Only transfer angle during engagement.'),
    "heat-haze-refraction": ('Desert Signal', 9.3, 'heat-haze-refraction.mjs', 'Set the displacement amplitude by height. Keep the roadside marker outside the distorted layer.'),
    "pixel-art-character-acting": ('Signal Lost', 9.3, 'pixel-art-character-acting.mjs', 'Work on the integer grid. Change arm endpoints on held exposures and time the eyes to the receiver lamp.'),
    "multiplane-scenic-parallax": ('Through the Orchard', 9.3, 'multiplane-scenic-parallax.mjs', 'Set a different travel distance for each layer. Time the foreground crossing before the traveller reaches the door.'),
    "ink-wash-painting": ('Winter Bamboo', 9.3, 'ink-wash-painting.mjs', 'Vary pressure with the width envelope and dilute the outer strokes. Keep the feet on the moving perch.'),
    "fountain-spray": ('Courtyard Encore', 9.3, 'fountain-spray.mjs', 'Derive each droplet from launch time, horizontal velocity and vertical acceleration. Stagger paired launches and align impacts with the pool.'),
    "moir-grating": ('The Tide Dial', 9.3, 'moir-grating.mjs', 'Set the equal line pitches, rotate the upper disc and control the relative offset. Keep the phone sample pitch above two pixels.'),
    "voronoi-cell-growth": ('The Pomegranate Vault', 9.3, 'voronoi-cell-growth.mjs', 'Move the seed sites inside the fruit circle. Intersect every cell with its neighbours’ nearer half-planes. Keep growth fronts centred on each site.'),
    "halftone-field": ('The Big Bite', 9.3, 'halftone-field.mjs', 'Change the silhouette sampling functions. Keep centres fixed and use dot radius for tone. Sweep exposure diagonally across the grid.'),
    "piston-and-crankshaft": ('The Airsmith', 9.3, 'piston-and-crankshaft.mjs', 'Set the throw and rod length. Preserve the distance between the eccentric pin and piston wrist. Accumulate air on upward strokes only.'),
    "truchet-tiles": ('The Loop Foundry', 9.3, 'truchet-tiles.mjs', 'Orient opposite corner arcs in each tile. Keep the four central joins tangent. Route the light on their common circle.'),
    "radar-sweep": ('Return Signal', 9.3, 'radar-sweep.mjs', 'Set polar bearings and ranges in contacts. Record detections at beam crossing and retain earlier positions at lower intensity.'),
    "binary-star-barycenter": ('Two Suns, One Centre', 9.3, 'binary-star-barycenter.mjs', 'Change the mass pair to redistribute the orbital radii. Keep the central mark fixed. Incline the view for conjunction, then rise above the plane to compare traces.'),
    "ice-crystal-growth": ('Six Degrees of Winter', 9.3, 'ice-crystal-growth.mjs', 'Set the arm length, node spacing and daughter angles together. Trigger each daughter only when the front passes its node. Repeat the sector six times.'),
    "kintsugi-inspired-ceramic-repair": ('The Mended Tide', 9.3, 'kintsugi-inspired-ceramic-repair.mjs', 'Redraw each fracture from the common junction to beyond the rim. Derive neighbouring masks from the same points. Edit the wave bands inside the clipped plate.'),
    "planetary-terminator": ("Morning on Pelagos", 8.9, "pelagos.mjs", "Change the island field, spin and light direction together. Project the city with the same longitude as the terrain and dim its lights with the local solar elevation."),
    "gear-train": ("Wind Up the Dawn", 9.3, "daybreak.mjs", "Change the three even tooth counts together with the dial radius and camera limits. Keep one module across the train. Key the sky to the output shaft and pin the mountains to the case."),
    "jacquard-weaving": ("Night Watch", 9.3, "jacquard.mjs", "Edit the binary card(x, y) motif and the indigo warp and gold weft palette. A raised warp hides the weft. Match the shuttle direction to row parity. Leave the eyes in frame as the view widens."),
    "botanical-phyllotaxis": ("The Golden Hour", 9.2, "sunflower.mjs", "Set the divergence with goldenAngle and the spacing with the square-root radius. Keep the incoming bee clear of the disc until the petals open."),
    "watercolor-wash": ("After the Rain", 9.3, "watercolor.mjs", "Build layered, granulated washes on warm paper. Let the rain clear into an amber wash and carry the boat’s lantern across the frame to the landing."),
    "linocut-print": ("The Heron Press", 8.8, "linocut.mjs", "Carve tapered gaps through flat ink shapes. Show the reversed block before revealing the two-ink impression on paper."),
    "optical-toy-zoetrope": ("Night Wings", 7.3, "zoetrope.mjs", "Arrange twelve distinct moth poses on a rotating strip. Derive the magnified view from the slit sampling index on the same drum."),
    "stained-glass": ("The Kingfisher Window", 7.4, "glass.mjs", "Build the bird, sun, reeds and background as separate glass panes. Keep their lead boundaries fixed and move the backlight behind them."),
    "paper-cut-out-puppets": ("The Paper Bridge", 8.6, "bridge.mjs", "Keep the plank pinned to the puppet’s grip until it aligns with the missing slat. Let the puppy cross only after release."),
    "chalkboard-drawing": ("The Seed", 8.5, "story-2d.mjs", "Use four sparse offset chalk strokes per contour. Leave room for falling dust at the planting beat."),
    "warli-inspired-storytelling": ("The Seed", 8.9, "story-2d.mjs", "Use ivory figures with opposing triangular torsos on an earthen field. Let the neighbours join on the final beat."),
    "clay-stop-motion": ("The First Apple", 9.5, "scenes-3d.mjs", "Stage matte, squat forms on a textured miniature set and hold each pose on an 11 Hz timeline."),
    "cinematic-3d-narrative": ("The Lantern Tree", 9.3, "scenes-3d.mjs", "Move from the approach to a closer planting shot, then pull back for the tree reveal."),
    "exploded-product": ("Inside the Relay", 5.1, "scenes-3d.mjs", "Use a cool-lit studio, a warm battery layer and four aligned callouts. Orbit, separate, hold and reassemble."),
    "isometric-city": ("The city wakes", 5.0, "scenes-3d.mjs", "Use an orthographic camera, fixed lot positions and a staggered vertical rise. Keep transport on the road."),
    "staggered-headline": ("Make motion matter", 8.9, "motion.mjs", "Stack three large words behind masks. Offset the baseline reveals by 390 ms and settle each overshoot."),
    "caption-highlight": ("Rooftop Post", 5.4, "motion.mjs", "Use UTF-8 cue text with start and end times in seconds. Divide each cue evenly across its words. Page longer cues at word boundaries and hide the caption during gaps."),
    "ranked-bars": ("Where time goes", 9.0, "motion.mjs", "Share one fixed scale and baseline. Stagger the measures and derive the dial, summary strip and leading share from the same samples."),
    "spirograph": ("Rose engine", 9.1, "motion.mjs", "Trace a rolling-circle equation with a single advancing head. Keep the guide faint and rotate three smaller copies as the curve closes."),
    "comet-trails": ("Night crossing", 3.6, "motion.mjs", "Trace the wake from previous positions on the flight curve. Aim from the telescope pivot. At 5.15 seconds release the seeded fragments and fade the core."),
    "hub-and-spokes": ("One to many", 9.0, "motion.mjs", "Expand six radial edges from the hub and send timed pulses after each endpoint appears. Close the ring once the final signal arrives."),
    "blueprint-plan": ("Field station", 9.0, "motion.mjs", "Draw the exterior and partitions in measured strokes. Fade in dimension arrows and room labels after the plan."),
    "iris-aperture": ("Night to day", 7.8, "motion.mjs", "Expand a circular mask around the centre until the underlying sunrise fills both formats."),
}
SHOWCASES = {
    "voxel-assembly": 'Courses of stone fly into a stepped tower. Its lantern opens a path over the sea.',
    "wireframe-globe": 'A tilted navigation grid spins until its amber coordinates meet the sight.',
    "l-system-border": 'A bee follows twin branching borders to the heart of a flower.',
    "flocking-silhouettes": 'A loose flock parts over the ridge and rises into a single flying V.',
    "anamorphic-viewpoint-reveal": 'Shards of amber and cream converge into a fox when the camera reaches its mark.',
    "embroidery-stitches": 'One bright needle tightens coral chain stitches around a heart and seals it with a bow.',
    "robot-arm-pick-and-place": 'A twin-link loader carries two cells to a charging bay. Five lamps confirm the connection.',
    "falling-dominoes": 'A marble tips a row of painted tiles. The last one trips the carnival prize.',
    "prism-split": 'One beam wakes seven coloured receivers and opens a flower of light.',
    "oscilloscope-xy-drawing": 'Two dials pull a green beam into a knot on a vintage scope.',
    "paper-quilling": 'Tight paper spirals loosen in pairs until the tail frames a blue peacock.',
    "cam-and-follower": 'A brass lobe lifts a hidden bird. Each call opens its wings.',
    "geneva-drive": 'A continuously turning pin advances a four-slot wheel. Each stop brings a new lunar slide into the projector.',
    "heat-haze-refraction": 'A red flag shimmers above a desert highway. A passing shadow stills the air and reveals the finish line.',
    "pixel-art-character-acting": 'A night operator taps a dead radio. A reply lights the room and both arms shoot up.',
    "multiplane-scenic-parallax": 'A red-coated traveller passes through an orchard. A cottage window lights between the trees.',
    "ink-wash-painting": 'A wet brush lays down a winter perch. A sparrow lands and the branch bows.',
    "fountain-spray": 'A single courtyard nozzle sends paired arcs over a tiled pool. A golden centre jet crowns the fan.',
    "moir-grating": 'Two finely ruled screens slip across one another. Broad bands sweep the dial and narrow to a single bright channel.',
    "voronoi-cell-growth": 'Ruby seeds swell inside a split rind. Facets form wherever neighbouring jewels meet.',
    "halftone-field": 'A field of oversize ink dots resolves into a red apple. A bite snaps out and three seeds tumble away.',
    "piston-and-crankshaft": 'A crank pumps a striped balloon full. With the last stroke it lifts free of its dock.',
    "truchet-tiles": 'A patchwork of curved enamel tiles turns in waves. A bead of light tests the new circuit.',
    "radar-sweep": 'A scope scans three islands. Two passes pick out a moving return and a third lights a pair of rescue brackets.',
    "binary-star-barycenter": 'A blue companion slips out from behind an amber star. Two unequal paths close around one fixed point.',
    "ice-crystal-growth": 'A hexagonal seed grows six spears. Side branches split again and the tips catch the last light.',
    "kintsugi-inspired-ceramic-repair": 'Four porcelain shards close around a broken wave. Gold flows down the joins and a reflection crosses the repaired plate.',
    "planetary-terminator": "A necklace of harbour lights turns into morning. The lamps go dark as the sun reveals a turquoise archipelago.",
    "gear-train": "A ruby crank drives three brass wheels. A crescent sets and a gold sun rises above an enamel mountain range.",
    "jacquard-weaving": "A shuttle threads gold through indigo. Two eyes emerge, then an owl grips a woven branch.",
    "botanical-phyllotaxis": "A close-up of two interlocking seed spirals pulls back to reveal a sunflower as a bee lands.",
    "watercolor-wash": "A lantern boat crosses a rain-dark mountain lake. The storm breaks, swallows pass overhead and the boat reaches a lit landing.",
    "linocut-print": "Watch a reversed heron block become a black impression before a second pass adds a vermilion sun.",
    "optical-toy-zoetrope": "A hand-cranked drum spins a strip of moth drawings. Look through a slit to see the separate poses turn into wingbeats.",
    "stained-glass": "Pull back from a kingfisher’s glass feathers as sunlight spills through the window onto the floor.",
    "paper-cut-out-puppets": "A builder fits the missing plank in a paper bridge. A puppy tests the repair.",
    'chalkboard-drawing': 'Follow a gardener through a sketched mountain range, with chalk birds and drifting dust.',
    'warli-inspired-storytelling': 'Watch a village gather around a growing tree under a radiant sun, with line-drawn huts and dancing figures.',
    "clay-stop-motion": "A tiny gardener plants an apple tree. A falling apple gives the resident snail a surprise.",
    "cinematic-3d-narrative": "Follow a glowing seed from a gardener’s palm to a tree full of lights at dusk.",
    'exploded-product': 'Inspect the recorder’s battery cells, circuit board and display as it separates, reassembles and powers on.',
    'isometric-city': 'Watch a tram pass lit towers, a pocket park and a rooftop solar array.',
    'staggered-headline': 'Three words snap into place, leave coloured echoes and settle above a sweeping underline.',
    'caption-highlight': 'A paper plane carries a letter across the city to a rooftop cat. Follow the highlighted words in Hindi and English.',
    'ranked-bars': 'Follow a 95-hour project from prototype to sound, then see which task took a third of the time.',
    'spirograph': 'A rolling pen traces a rosette. Nested copies rotate into a luminous flower as the guide fades.',
    'comet-trails': 'A telescope follows a fireball across a mountain lake. Its reflection fades as the fragments fall and the observatory lights come on.',
    'hub-and-spokes': 'Trace a signal from the hub to six stations and watch the confirmation ring close.',
    'blueprint-plan': 'Survey marks become a field station. A scan reveals the rooms, with a second elevation view in portrait.',
    'iris-aperture': 'A crescent moon opens onto a sunlit valley. Butterflies cross the ridge as wildflowers bloom beside the path.',
}
TECHNIQUE_NOTES = {
    "voxel-assembly": ('Stack the plinth and striped shaft, cap by 6.3 s, ignite at 6.42 s and extend the beam until 8.28 s.', '[Bryn Mawr, Viewing and isometric projection](https://cs.brynmawr.edu/Courses/cs312/fall2010/lectures/312-06-viewing.pdf#page=27). Original procedural art, seed 2612.'),
    "wireframe-globe": ('Track latitude, bring the marked meridian from behind, brake at 7.95 s and fade two acquisition pulses by 9 s.', '[University of Kentucky, The Sphere Revisited](https://www.ms.uky.edu/~perry/213-f19-perry/_assets/lectures/lec_37_16_6.pdf#page=23). Original procedural art, seed 2612.'),
    "l-system-border": ('Climb the rails through 5.8 s, land in the medallion, complete the top edge and bloom by 8.5 s.', '[Prusinkiewicz and Lindenmayer, The Algorithmic Beauty of Plants](https://www.algorithmicbotany.org/papers/abop/abop.lowquality.pdf#page=13). Original procedural art, seed 2612.'),
    "flocking-silhouettes": ('Divide through 3.7 s, steer the two groups into ranks by 8.5 s and keep beating wings during the hold.', '[Princeton, Geometric Search, flocking](https://www.cs.princeton.edu/courses/archive/spring21/cos226/lectures/99GeometricSearch.pdf#page=37). Original procedural art, seed 2612.'),
    "anamorphic-viewpoint-reveal": ('Begin offset, truck into the sight marks by 7.55 s, then hold the eyes and nose in register.', '[University of Arizona, Anamorphic Art](https://wp.optics.arizona.edu/oscoutreach/anamorphic-art/). Original procedural art, seed 2612.'),
    "embroidery-stitches": ('Open mid-stitch, round the point near four seconds and close with a gold knot by 8.84 s.', '[University of Arizona textile archive, Lace and Embroidery Collector](https://www2.cs.arizona.edu/patterns/weaving/books/hre_lace_3.pdf#page=105). Original procedural art, seed 2612.'),
    "robot-arm-pick-and-place": ('Grip at 0.94 s, transfer to 2.9 s, return empty, repeat 3.85 s later and park by 8.34 s.', '[Stony Brook, Computer Animation, two-link inverse kinematics](https://www3.cs.stonybrook.edu/~cse328/lecture-notes/computer-animation.pdf#page=103). Original procedural art, seed 2612.'),
    "falling-dominoes": ('Strike at 1.05 s. Cascade at 0.69 s intervals and spring the star from 6.82 to 8.32 s.', '[Exploratorium, The Domino Effect](https://www.exploratorium.edu/sites/default/files/dominoeffect.pdf). Original procedural art, seed 2612.'),
    "prism-split": ('Reach the prism at 1.25 s. Send the colours to their sockets from 2.45 s. Open the flower by 8.25 s.', '[The Physics Classroom, Visible Light Spectrum](https://www.physicsclassroom.com/getattachment/Physics-Video-Tutorial/Light-and-Color/Electromagnetic-and-Visible-Light-Spectrum/Lecture-Notes/LessonNotes.pdf?lang=en-US). Original procedural art, seed 2612.'),
    "oscilloscope-xy-drawing": ('Tune through 2.7 s, shift phase to 4.7 s, lock at 6.9 s and sustain the bright tip.', '[MathWorld, Lissajous Curve](https://mathworld.wolfram.com/LissajousCurve.html). Original procedural art, seed 2612.'),
    "paper-quilling": ('Fan the tall coils through 5.7 s. Tuck the shorter row into the gaps and raise the head by 8.4 s.', '[MFA Boston, Paper Quilling](https://www.mfa.org/programs/community-programs/art-making-at-home/paper-quilling). Original procedural art, seed 2612.'),
    "cam-and-follower": ('Start mid-call. Retract, repeat and brake with the wings open at 8.25 s.', '[Carnegie Mellon, Cams](https://www.cs.cmu.edu/~rapidproto/mechanisms/chpt6.html). Original procedural art, seed 2612.'),
    "geneva-drive": ('Show three pin passes and the pauses between them. Hold the full moon from 8.5 s.', '[Indexing mechanisms, NPTEL](https://archive.nptel.ac.in/content/storage2/courses/112103174/module4/lec5/2.html). Original procedural illustration, seed 251225.'),
    "heat-haze-refraction": ('Show the wavering flag to 5 s. Sweep shade across the asphalt and resolve the checks by 8 s.', '[Death Valley Mirage, Atmospheric Optics](https://www.atoptics.co.uk/blog/death-valley-mirage-opod/). Original procedural illustration, seed 251225.'),
    "pixel-art-character-acting": ('Wait for a signal to 2 s. Tap twice, pause, then react to the restored signal at 6 s. Hold the cheer by 8.5 s.', '[Pixel art colour palette and shading, Adobe](https://www.adobe.com/uk/products/firefly/discover/pixel-art-colour-palette.html). Original procedural illustration, seed 251225.'),
    "multiplane-scenic-parallax": ('Track through the orchard to 7.7 s. Light the house and hold the arrival by 8.6 s.', '[Multiplane guide, Walt Disney Family Museum](https://www.waltdisney.org/sites/default/files/MultiplaneGuideCurriculumPacket_Final.pdf#page=4). Original procedural illustration, seed 251225.'),
    "ink-wash-painting": ('Paint the stalks and leaves by 5 s. Land at 6.6 s and settle the branch by 8.6 s.', '[Bamboo in the Wind, Metropolitan Museum](https://www.metmuseum.org/art/collection/search/78108). Original procedural illustration, seed 251225.'),
    "fountain-spray": ('Open on the first pair. Expand the fan in stages to 5 s. Lift a brighter centre jet, then sustain the full display from 8 s.', '[Projectile Velocity Components, The Physics Classroom](https://www.physicsclassroom.com/getattachment/Physics-Video-Tutorial/Vectors-and-Projectiles/Projectile-Velocity-Components/Lecture-Notes/LessonNotes.pdf?lang=en-US). Stylised ballistic jets. Original procedural art, seed 2512.'),
    "moir-grating": ('Swing the upper grating across the fixed layer to 4 s. Approach alignment slowly and lock the dial at 8.4 s.', '[Moiré Patterns Table, Exploratorium](https://annex.exploratorium.edu/xref/exhibits/moire_patterns_table.html). Original ruled discs. Original procedural art, seed 2512.'),
    "voronoi-cell-growth": ('Open on scattered seeds, grow until neighbours meet at 2 to 6 s, pass a glint across the packed cells and settle by 8.6 s.', '[Voronoi Diagram, MathWorld](https://mathworld.wolfram.com/VoronoiDiagram.html). Artistic fruit section. Original procedural art, seed 2512.'),
    "halftone-field": ('Pull back from the dots by 3 s. Finish printing at 5.6 s. Take the bite at 6 s and settle the seeds by 8.3 s.', '[Otto Kraft, through a halftone screen, The Met](https://www.metmuseum.org/art/collection/search/265373). Original fruit screen. Original procedural art, seed 2512.'),
    "piston-and-crankshaft": ('Pump to 6.4 s, release the balloon and widen to the skyline by 8.7 s. Hold the ascent.', '[Lubrication System, NASA Glenn](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/lubrication-system/). Illustrative hand pump, fictional balloon. Original procedural art, seed 2512.'),
    "truchet-tiles": ('Turn the outer courses first. Lock the central quartet by 5.2 s. Send light around the joined path and hold from 8.3 s.', '[Truchet Tiling, MathWorld](https://mathworld.wolfram.com/TruchetTiling.html). Original arc arrangement. Original procedural art, seed 2512.'),
    "radar-sweep": ('Scan the archipelago by 2.8 s. Compare a second pass by 5.6 s. Acquire the third echo near 6.4 s and stop the sweep by 8.4 s.', '[Radar scanning, National Weather Service](https://www.weather.gov/media/tbw/workouts/2022jan25_ww_radarSatellite.pdf#page=11). Fictional marine display. Original procedural art, seed 2512.'),
    "binary-star-barycenter": ('Separate the discs by 1.5 s. Lift the view by 4 s. Close both traces together by 8.4 s and hold.', '[Binary stars, NASA](https://imagine.gsfc.nasa.gov/science/objects/binary_stars1.html). Illustrative circular orbits with exaggerated stellar sizes. Original procedural art, seed 2512.'),
    "ice-crystal-growth": ('Open tight on the plate. Follow primary growth to 5.6 s. Finish side branches by 7.6 s. Light the facets and hold by 8.7 s.', '[Branching, SnowCrystals](https://snowcrystals.com/branching/branching.html). Geometric growth model. Original procedural art, seed 2512.'),
    "kintsugi-inspired-ceramic-repair": ('Seat the shards by 4 s. Run gold out to the rim from 4 to 7 s. Pass light over the glaze and hold from 8.6 s.', '[Crafts in Asia, ASEF](https://culture360.asef.org/media/2022/08/ASEF%20Culture360_Crafts%20in%20Asia_Pathways%20to%20Sustainability_FINAL.pdf#page=24). Stylised lacquer repair with compressed steps. Original procedural art, seed 2512.'),
    "planetary-terminator": (
        "Open close on the glowing bay. Pull back by 4 seconds to reveal the globe. Carry the harbour through twilight, dim the lamps and settle on the coastline by 8.5 seconds.",
        "[Earth at Twilight, NASA](https://science.nasa.gov/resource/tidally-locked-planets-earth-at-twilight/). Fictional globe, coast and light map generated from original maths, seed 241224. Artistic projection with compressed time."
    ),
    "gear-train": (
        "Follow the crank through its first stroke to 2 s. Pull back over the idler by 4 s. Follow sunrise to 7.9 s, then hold the dial and the complete gear train.",
        "[Design Example: Gears, Carnegie Mellon](https://courses.ideate.cmu.edu/16-223/f2026/text/mechanism/gears.html). Original extruded gear profiles, sky and peaks, seed 2412. Orthographic Canvas projection with simplified tooth flanks for illustration."
    ),
    "jacquard-weaving": (
        "Track the shuttle through the eye until 2 s. Widen over the plumage, seat the claws on their branch by 7 s and finish the hem by 8 s. Let the silk catch the light, then hold.",
        "[Jacquard Hand Loom, Science Museum Group](https://collection.sciencemuseumgroup.org.uk/objects/co8405056/jacquard-hand-loom). Original procedural owl, loom, shuttle and yarn. Seed 2312. The lift grid illustrates the motif, without the binding structure of a production textile."
    ),
    "botanical-phyllotaxis": ("Grow 377 florets through 5 s, pull back through 6.8 s and land the bee at 8.5 s.", "[Phyllotaxis, Wolfram MathWorld](https://mathworld.wolfram.com/Phyllotaxis.html). Original procedural art with seed 734."),
    "watercolor-wash": (
        "0 to 3 s, establish the crossing through rain. 3 to 7 s, open a warm wash in the sky and carry its reflection onto the lake. 7 to 10 s, settle the boat beside the landing light.",
        "[Watercolor, The Metropolitan Museum of Art](https://www.metmuseum.org/perspectives/materials-and-techniques-drawing-watercolor). "
        "Seeded granulation, irregular ridge contours and translucent gradients approximate wet pigment and drying edges. The landscape and all scene geometry are original."
    ),
    "linocut-print": (
        "0 to 2 s, expose the reversed plate. 2 to 6.5 s, lower the sheet and roll black ink. Add the red pass through 8.83 s and hold.",
        "[Linoleum cut, Museum of Modern Art](https://www.moma.org/collection/terms/linoleum-cut). "
        "The plate, paper and ink geometry are original."
    ),
    "optical-toy-zoetrope": (
        "0 to 4 s, show the drum accelerating with separate drawings inside. 4 to 6 s, reveal the sampled view. 6 to 10 s, let the wingbeats run.",
        "[Zoetrope, Science Museum Group](https://collection.sciencemuseumgroup.org.uk/objects/co8180454/zoetrope). "
        "The inset clarifies the sampled phases without simulating a flickering light. The drum illustration and moth strip are original."
    ),
}
PROOF = ["paper-cut-out-puppets", "chalkboard-drawing", "warli-inspired-storytelling", "clay-stop-motion", "cinematic-3d-narrative"]
MESH = {"clay-stop-motion", "cinematic-3d-narrative", "exploded-product", "isometric-city"}
SCENE = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} | TriReel</title>
<link rel="stylesheet" href="../../../engine/player.css">
</head>
<body data-scene="{id}">
<header><a href="../../../">TriReel gallery</a><strong>{demo}</strong><span id="renderer"></span></header>
<main><canvas aria-label="{title} animated demo"></canvas></main>
<footer>
<button type="button" id="toggle">Play</button>
<input aria-label="Timeline" type="range" min="0" max="10" step=".01" value="0">
<output aria-label="Time"></output>
<label>Frame <select id="aspect"><option>16:9</option><option>9:16</option></select></label>
<a href="../SKILL.md">Style instructions</a>
</footer>
<script type="module" src="../../../engine/player.mjs"></script>
</body></html>
"""

def bootstrap():
    entries = {entry["id"]: entry for entry in read_catalog() if entry["edition"] == "Free starter"}
    assert entries.keys() == DEMOS.keys() == SHOWCASES.keys()
    for id, (demo, second, source, notes) in DEMOS.items():
        entry = entries[id]
        title = entry["title"]
        is_mesh = id in MESH
        renderer = "Three.js with Canvas software projection fallback" if is_mesh else "Canvas 2D"
        origin = "Original procedural artwork and motion. Uses the browser's system fonts."
        if id == "warli-inspired-storytelling":
            origin += (" Visual reference: [Untitled II, attributed to Jivya Soma Mashe, "
                       "Seattle Art Museum](https://art.seattleartmuseum.org/objects/49211/untitled-ii). "
                       "The figures use opposing triangles and the demo has an original scene and composition.")
        timeline = ("0–4.6 s approach; 4.6–5.7 s planting; 5.7–8.25 s growth; 8.25–10 s hold."
                    if id in PROOF else "Use the demo as the timing reference. Keep the final informational frame readable.")
        if id == "stained-glass":
            origin = ("Original procedural pane geometry and lighting. Material reference: "
                      "[Stained Glass in Medieval Europe, The Metropolitan Museum of Art]"
                      "(https://www.metmuseum.org/pt/essays/stained-glass-in-medieval-europe). "
                      "Reviewed 20 December 2026.")
            timeline = ("Reveal the leaded arch at 0 to 2.5 s, sweep daylight across the bird and reeds "
                        "at 2.5 to 6.7 s, then hold on the coloured light reaching the floor.")
        if id in TECHNIQUE_NOTES:
            timeline, reference = TECHNIQUE_NOTES[id]
            reviewed = "26 December 2026" if id in ('robot-arm-pick-and-place', 'embroidery-stitches', 'anamorphic-viewpoint-reveal', 'flocking-silhouettes', 'l-system-border', 'wireframe-globe', 'voxel-assembly', 'cam-and-follower', 'paper-quilling', 'oscilloscope-xy-drawing', 'prism-split', 'falling-dominoes') else "25 December 2026" if id in ('ink-wash-painting', 'multiplane-scenic-parallax', 'pixel-art-character-acting', 'heat-haze-refraction', 'geneva-drive', 'voronoi-cell-growth', 'moir-grating', 'fountain-spray', 'radar-sweep','truchet-tiles','piston-and-crankshaft','halftone-field','kintsugi-inspired-ceramic-repair', 'ice-crystal-growth', 'binary-star-barycenter') else "24 December 2026" if id in ("gear-train","planetary-terminator") else "23 December 2026" if id == "jacquard-weaving" else "22 December 2026" if id == "botanical-phyllotaxis" else "21 December 2026"
            origin = f"Material or mechanism reference: {reference} Reviewed {reviewed}."
        if id == "paper-cut-out-puppets":
            timeline = "Carry the slat to the gap by 4 s, seat and release it by 5.8 s, then cross from 6 to 9.3 s and hold."
        if id == "clay-stop-motion":
            timeline = "Approach and plant by 5.5 s. Grow the tree and fruit. Drop the apple at 8.6 s and settle after one bounce."
        if id == "cinematic-3d-narrative":
            timeline = "Track the seed to 4 s, cut close for the handoff to soil, pull back at 6 s and light the canopy from 7.25 s."
        folder = ROOT / "styles" / id
        (folder / "scene").mkdir(parents=True, exist_ok=True)
        (folder / "scene" / "index.html").write_text(SCENE.format(title=escape(title), demo=escape(demo), id=id))
        (folder / "demo.json").write_text(json.dumps({
            "title": demo, "duration": 10, "posterTime": second, "renderer": renderer,
            "source": "engine/" + source, "comparison": id in PROOF,
            "showcase": SHOWCASES[id],
            "formats": ["16:9", "9:16"], "assets": "Original procedural geometry and artwork"
        }, indent=2) + "\n")
        skill = f"""---
name: {id}
description: Create a {title.lower()} animated film using this TriReel style and deterministic browser rendering.
---

# {title}

{SHOWCASES[id]}

{notes}

## Scene recipe

1. Start from [the demo](scene/index.html) and edit [the renderer](../../engine/{source}).
2. {timeline}
3. Accept seconds as the timeline input. Keep all poses seekable and resolve randomness from a fixed seed.
4. Reframe for 16:9 and 9:16. Use the title-safe and action-safe areas of each output.
5. Run `./render.sh {id} --aspect 9:16` and inspect the opening, midpoint, and final hold. The demo is 10 seconds.

## Renderer and provenance

{renderer}. {origin}
"""
        (folder / "SKILL.md").write_text(skill)
        (folder / "STYLE.md").write_text(f"# {title}\n\n[Style and scene recipe](SKILL.md) · [Demo](scene/index.html)\n\n{notes}\n")
if __name__ == "__main__":
    bootstrap()
