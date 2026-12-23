#!/usr/bin/env python3
"""Build a public Pages artifact from the approved starter source and catalog."""
import argparse
import json
import shutil
from pathlib import Path
from catalog import ROOT, read_catalog, read_showcases

def build(destination: Path, software_only: bool):
    # A fresh directory makes this build fail closed when the destination
    # contains stale files or an earlier deployment.
    destination.mkdir(parents=True, exist_ok=False)
    for name in ("index.html", "preview.html", "README.md", "LICENSE", "TriReel-animation-catalog-v2.md"):
        shutil.copyfile(ROOT / name, destination / name)
    for name in ("engine", "gallery"):
        path = destination / name
        path.mkdir()
        for source in (ROOT / name).iterdir():
            if source.suffix in (".mjs", ".css"):
                shutil.copyfile(source, path / source.name)
    for name in ("docs/editions.md", "docs/catalog-roadmap.md", "docs/demo-production-goal.md", "skills/make-film/SKILL.md"):
        path = destination / name
        path.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(ROOT / name, path)
    for entry in read_catalog():
        if entry["edition"] != "Free starter":
            continue
        folder = Path("styles") / entry["id"]
        if not (ROOT / folder / "demo.json").is_file():
            continue
        for name in ("STYLE.md", "SKILL.md", "demo.json", "scene/index.html"):
            path = destination / folder / name
            path.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(ROOT / folder / name, path)
    for name in ("after-the-rain.jpg", "after-the-rain.mp4", "night-watch.jpg", "night-watch.mp4"):
        path = destination / "media" / "hero" / name
        path.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(ROOT / "media" / "hero" / name, path)
    for snippet in sorted((ROOT / "media" / "readme").glob("*.gif")):
        path = destination / "media" / "readme" / snippet.name
        path.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(snippet, path)
    for entry in read_showcases():
        for assets in entry["preview"]["formats"].values():
            for name in assets.values():
                path = destination / name
                path.parent.mkdir(parents=True, exist_ok=True)
                shutil.copyfile(ROOT / name, path)
    modules = ROOT / "node_modules" / "three"
    if not software_only:
        expected = json.loads((ROOT / "package.json").read_text())["dependencies"]["three"]
        actual = json.loads((modules / "package.json").read_text())["version"]
        if expected != actual:
            raise ValueError(f"Expected Three.js {expected}, found {actual}")
        vendor = destination / "node_modules" / "three"
        (vendor / "build").mkdir(parents=True)
        shutil.copyfile(modules / "LICENSE", vendor / "LICENSE")
        for name in ("three.module.js", "three.core.js"):
            shutil.copyfile(modules / "build" / name, vendor / "build" / name)
    (destination / ".nojekyll").touch()
    print(f"Prepared {destination}")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("destination", type=Path)
    parser.add_argument("--software-only", action="store_true", help="Build a local test package without Three.js.")
    args = parser.parse_args()
    build(args.destination, args.software_only)
