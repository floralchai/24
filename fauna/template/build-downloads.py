#!/usr/bin/env python3
"""Rebuild the template download zips. Run after editing a template:
    python3 fauna/template/build-downloads.py
"""
import re, zipfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
ASSETS = HERE.parent.parent / "assets"
OUT = HERE / "downloads"
REF = re.compile(r"""\.\./\.\./assets/(graphics|fonts)/([^"')\s]+)""")

OUT.mkdir(exist_ok=True)
for page in sorted(HERE.glob("*.html")):
    html = page.read_text(encoding="utf-8")
    files = {}
    for kind, name in REF.findall(html):
        folder = "images" if kind == "graphics" else "fonts"
        files[f"{folder}/{name}"] = ASSETS / kind / name
    html = REF.sub(lambda m: ("images/" if m[1] == "graphics" else "fonts/") + m[2], html)
    if "misc/scrollbar.css" in html:
        files["misc/scrollbar.css"] = HERE / "misc" / "scrollbar.css"

    with zipfile.ZipFile(OUT / f"{page.stem}.zip", "w", zipfile.ZIP_DEFLATED) as z:
        def add(name, data):
            # fixed date, so unchanged templates give identical zips
            info = zipfile.ZipInfo(f"{page.stem}/{name}", (2026, 1, 1, 0, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            info.external_attr = 0o644 << 16
            z.writestr(info, data)
        add("index.html", html)
        for name, src in sorted(files.items()):
            add(name, src.read_bytes())
    print(f"{page.stem}.zip: {len(files) + 1} files")
