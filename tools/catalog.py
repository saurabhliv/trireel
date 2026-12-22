#!/usr/bin/env python3
"""Build the searchable catalog from the project brief and installed demo metadata."""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SPEC = ROOT / "TriReel-animation-catalog-v2.md"
SHOWCASES = ROOT / "gallery" / "showcases.json"

def slug(title):
    return re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-")

def read_catalog():
    entries, references = [], {}
    family = None
    for line in SPEC.read_text().splitlines():
        if line.startswith("## "):
            family = None
        if line.startswith("### "):
            heading = line[4:]
            match = re.fullmatch(r"(.*) \((2D|3D|Hybrid)\)", heading)
            family, dimension = match.groups() if match else (heading, "Motion graphics")
        if not line.startswith("| "):
            continue
        cells = [cell.strip() for cell in line.strip("|").split("|")]
        if cells[0] in ("Reference", "Style", "Entry"):
            continue
        if len(cells) == 2 and family is None:
            references[cells[1]] = cells[0]
        if family and cells[-1] in ("Free starter", "Full collection"):
            title, *description, edition = cells
            entry = dict(id=slug(title), title=title, family=family, dimension=dimension,
                         motion=description[-1], edition=edition, reference=references.get(title))
            if len(description) == 2:
                entry["use"] = description[0]
            entries.append(entry)
    assert len(entries) == len({entry["id"] for entry in entries})
    assert len(references) == sum(bool(entry["reference"]) for entry in entries) == 28
    return entries

def read_showcases():
    """Resolve public media without publishing any editable showcase files."""
    entries = json.loads(SHOWCASES.read_text())
    for entry in entries:
        assert entry["id"] == slug(entry["title"]), entry["id"]
        entry["edition"] = "Full collection"
        preview = entry["preview"]
        stem = preview.pop("stem")
        assert stem == slug(preview["title"])
        preview["formats"] = {}
        for key, suffix in (("16:9", "16x9"), ("9:16", "9x16")):
            prefix = f"media/showcases/{stem}-{suffix}"
            videos = [f"{prefix}.{ext}" for ext in ("mp4", "webm") if (ROOT / f"{prefix}.{ext}").is_file()]
            poster = f"{prefix}.jpg"
            if len(videos) != 1 or not (ROOT / poster).is_file():
                raise ValueError(f"Expected exactly one encoded film and poster for {prefix}")
            preview["formats"][key] = {"src": videos[0], "poster": poster}
    return entries

def build():
    entries = read_catalog()
    by_id = {entry["id"]: entry for entry in entries}
    for showcase in read_showcases():
        id = showcase["id"]
        entry = by_id.get(id)
        if entry is None:
            if not {"family", "dimension", "motion"} <= showcase.keys():
                raise ValueError(f"New showcase style needs catalog metadata: {id}")
            entries.append(showcase)
            by_id[id] = showcase
            continue
        if "preview" in entry or entry["edition"] != showcase["edition"] or entry["title"] != showcase["title"]:
            raise ValueError(f"Showcase conflicts with catalog entry: {id}")
        entry["research"] = showcase["research"]
        entry["preview"] = showcase["preview"]
    for path in (ROOT / "styles").glob("*/demo.json"):
        id = path.parent.name
        if id not in by_id:
            raise ValueError(f"Uncatalogued demo: {path}")
        if by_id[id]["edition"] != "Free starter":
            raise ValueError(f"Paid editable demo source belongs outside the public starter: {path}")
    for entry in entries:
        path = ROOT / "styles" / entry["id"]
        if entry["edition"] == "Free starter":
            metadata = path / "demo.json"
            if not metadata.is_file():
                raise ValueError(f"Missing runnable free demo: {metadata}")
            entry["demo"] = json.loads(metadata.read_text())
            assert (path / "SKILL.md").is_file() and (path / "scene" / "index.html").is_file()
    target = ROOT / "gallery" / "catalog.mjs"
    target.write_text("export default " + json.dumps(entries, ensure_ascii=False, indent=2) + ";\n")

if __name__ == "__main__":
    build()
