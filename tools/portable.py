#!/usr/bin/env python3
"""Create a self-contained, offline browser preview inside the project folder."""
import base64
import json
import re
from catalog import ROOT

IMPORTS = re.compile(r'(?P<start>\bfrom\s+|\bimport\(\s*)"(?P<path>\.{1,2}/[^"]+\.mjs)"')

def browser_modules():
    sources = [*sorted((ROOT / "engine").glob("*.mjs")), *sorted((ROOT / "gallery").glob("*.mjs"))]
    modules = {}
    for file in sources:
        key = str(file.relative_to(ROOT))
        if key == "engine/three.mjs":
            continue
        def use_bare_name(match):
            absolute = (file.parent / match["path"]).resolve()
            return f'{match["start"]}"@trireel/{absolute.relative_to(ROOT).as_posix()}"'
        script = IMPORTS.sub(use_bare_name, file.read_text())
        module = base64.b64encode(script.encode()).decode()
        modules["@trireel/" + key] = "data:text/javascript;base64," + module
    return '<script type="importmap">' + json.dumps({"imports": modules}) + "</script>"

def main():
    target = ROOT / "preview.html"
    html = (ROOT / "index.html").read_text()
    css = (ROOT / "gallery/gallery.css").read_text()
    html = re.sub(r'<link rel="stylesheet" href="gallery/gallery\.css(?:\?[^"]*)?">',
                  lambda _: "<style>" + css + "</style>", html)
    modules = browser_modules()
    html = re.sub(r'<script type="module" src="gallery/gallery\.mjs(?:\?[^"]*)?"></script>',
                  lambda _: modules + '<script type="module">import "@trireel/gallery/gallery.mjs";</script>', html)
    # Preserve native scene links for the served edition. The portable preview opens
    # standalone scene players in new tabs without a network or file-origin fetch.
    metadata = ROOT / "gallery/catalog.mjs"
    entries = json.loads(metadata.read_text().removeprefix("export default ").rstrip().removesuffix(";"))
    links = {}
    for entry in entries:
        if not entry.get("demo"):
            continue
        key = "styles/" + entry["id"] + "/scene/"
        scene = (ROOT / key / "index.html").read_text()
        scene = scene.replace('<link rel="stylesheet" href="../../../engine/player.css">',
                              "<style>" + (ROOT / "engine/player.css").read_text() + "</style>")
        scene = scene.replace('<script type="module" src="../../../engine/player.mjs"></script>',
                              'MODULE_IMPORT_MAP<script type="module">import "@trireel/engine/player.mjs";</script>')
        scene = scene.replace('<a href="../../../">TriReel gallery</a>', '<span>TriReel</span>')
        scene = scene.replace('<a href="../SKILL.md">Style instructions</a>', "")
        links[key] = scene
    payload = json.dumps(links, ensure_ascii=False).replace("<", "\\u003c")
    overlay = """
<dialog id="portable-scene" style="padding:0;width:min(96vw,1140px);border:1px solid #62694d;background:#111210;color:#fff;border-radius:9px">
  <button id="portable-close" class="button" style="margin:9px">Close demo</button>
  <iframe title="TriReel demo player" style="display:block;border:0;width:100%;height:min(78vh,760px)" sandbox="allow-scripts"></iframe>
</dialog>
<script>
const portable = document.querySelector("#portable-scene");
const frame = portable.querySelector("iframe");
const scenes = PAYLOAD;
const map = document.querySelector('script[type="importmap"]').outerHTML;
const getScene = key => scenes[key].replace("MODULE_IMPORT_MAP", map);
let current;
document.addEventListener("click", event => {
  const anchor=event.target.closest("a");
  const url=anchor?.getAttribute("href");
  if (!Object.hasOwn(scenes,url)) return;
  event.preventDefault();
  current=url;
  frame.srcdoc=getScene(url);
  portable.showModal();
});
document.querySelector("#portable-close").onclick=()=>portable.close();
portable.addEventListener("close",()=>{current=null; frame.removeAttribute("srcdoc");});
window.addEventListener("message",event=>{
  const aspect=event.data?.triAspect;
  if(event.source!==frame.contentWindow||!current||!["16:9","9:16"].includes(aspect?.format)) return;
  const time=Number(aspect.time)||0;
  frame.srcdoc=getScene(current).replace("<body ", '<body data-portable-aspect="'+aspect.format+'" data-portable-time="'+time+'" ');
});
</script>""".replace("PAYLOAD", payload)
    html = html.replace("</body>", overlay + "</body>")
    html = html.replace('href="./"', 'href="preview.html"')
    target.write_text(html)

if __name__ == "__main__":
    main()
