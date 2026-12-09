#!/usr/bin/env python3
"""Build an infographic scene into one self-contained HTML page.

Usage: build.py SCENE [OUT]

SCENE is an HTML fragment: one .infographic block, holding Before and After lanes,
a flow of steps, or markup of its own with a <style> element.
OUT defaults to SCENE with ".scene.html" replaced by ".html". Prints OUT.
"""

import sys
from pathlib import Path

ASSETS = Path(__file__).resolve().parent.parent / "assets"


def main(args):
    if len(args) not in (1, 2):
        sys.exit(__doc__)
    scene = Path(args[0])
    if len(args) == 2:
        out = Path(args[1])
    elif scene.name.endswith(".scene.html"):
        out = scene.with_name(scene.name.removesuffix(".scene.html") + ".html")
    else:
        sys.exit("Name the scene NAME.scene.html, or pass the output path.")
    body = scene.read_text()
    lowered = body.lower()
    if "<html" in lowered or "<head" in lowered or "<body" in lowered:
        sys.exit(f"{scene} must be a fragment: the .infographic block, without <html>, <head> or <body>.")
    if 'class="infographic"' not in body:
        sys.exit(f'{scene} has no <div class="infographic"> block, so nothing would be shown.')
    css = (ASSETS / "infographic.css").read_text()
    js = (ASSETS / "infographic.js").read_text()
    out.write_text(
        f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
{css}</style>
<script>
{js}</script>
</head>
<body>
{body.rstrip()}
</body>
</html>
"""
    )
    print(out)


if __name__ == "__main__":
    main(sys.argv[1:])
