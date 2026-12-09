#!/usr/bin/env python3
"""Check a built infographic page in a headless browser.

Usage: check.py PAGE.html

At desktop (710px, bb's chat column) and phone (360px) widths, lists unknown
icons and scene mistakes, any box in the infographic that words or icons spill
out of, words that overlap other words or an icon, words in a picture that run
outside it or show smaller than 11px, and a page wider than its column. Saves
screenshots of the whole page at both widths and prints their paths, and saves
the whole page at desktop width as PAGE.png beside the page.
Exits 1 when it lists problems. In a bb thread it uses a temporary, signed-out
bb browser on the thread's host; anywhere else it uses Playwright for Python.
"""

import json
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

BB = os.environ.get("BB_CLI") or "bb"
DESKTOP, PHONE, SHOT_HEIGHT, MAX_SHOTS = 710, 360, 900, 6

# Runs in the page, laid out like bb's chat frame (no body margin or scrollbar), once at each width.
# Text is compared by the middle half of each line, so lines that merely touch don't count as overlapping.
CHECK = """async () => {
  document.body.style.margin = "0";
  document.documentElement.style.scrollbarWidth = "none";
  const late = new Promise((done) => setTimeout(() => done({ errors: ["the icons never finished; was the page built with scripts/build.py?"] }), 10000));
  const missing = Promise.resolve({ errors: ["infographic.js isn't on the page; build it with scripts/build.py"] });
  const ready = await Promise.race([window.infographicReady || missing, late]);
  await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
  const at = `at ${innerWidth}px`, problems = [];
  const root = document.querySelector(".infographic") || document.body;
  const words = (text) => `"${text.trim().replace(/\\s+/g, " ").slice(0, 40)}"`;
  const named = (el) => el.textContent.trim() ? words(el.textContent) : el.closest("[aria-label]") ? words(el.closest("[aria-label]").getAttribute("aria-label")) : `the icon in ${words(el.closest("li, section, div, p").textContent)}`;
  const middle = (r) => ({ left: r.left, right: r.right, top: r.top + r.height / 4, bottom: r.bottom - r.height / 4 });
  const overlap = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1;

  const spilled = [root, ...root.querySelectorAll("*")].filter((box) => box instanceof HTMLElement
    && (box.scrollWidth > box.clientWidth + 1 || box.scrollHeight > box.clientHeight + 1));
  for (const box of spilled)
    if (!spilled.some((inner) => inner !== box && box.contains(inner))) problems.push(`${at}, ${named(box)} spills out of its box`);

  const lines = [], walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let node; (node = walker.nextNode()); ) {
    if (!node.textContent.trim() || node.parentElement.closest("svg")) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    for (const r of range.getClientRects()) if (r.width > 1 && r.height > 1) lines.push({ owner: node.parentElement, text: node.textContent, r });
  }
  for (const t of root.querySelectorAll("svg text")) {
    if (!t.textContent.trim()) continue;
    const svg = t.ownerSVGElement, pic = svg.getBoundingClientRect(), r = t.getBoundingClientRect();
    lines.push({ owner: t, text: t.textContent, r });
    const name = svg.getAttribute("aria-label") || "a picture";
    if (r.left < pic.left - 1 || r.right > pic.right + 1 || r.top < pic.top - 1 || r.bottom > pic.bottom + 1)
      problems.push(`${at}, ${name}: ${words(t.textContent)} runs outside the picture`);
    const size = parseFloat(getComputedStyle(t).fontSize) * t.getScreenCTM().a;
    if (size < 11) problems.push(`${at}, ${name}: ${words(t.textContent)} shows at ${size.toFixed(1)}px; put the words in HTML or make the picture bigger`);
  }
  for (let i = 0; i < lines.length; i++)
    for (let j = i + 1; j < lines.length; j++)
      if (lines[i].owner !== lines[j].owner && overlap(middle(lines[i].r), middle(lines[j].r)))
        problems.push(`${at}, ${words(lines[i].text)} overlaps ${words(lines[j].text)}`);
  const icons = [...root.querySelectorAll("svg.icon")].map((icon) => icon.getBoundingClientRect());
  for (const line of lines)
    if (icons.some((icon) => overlap(middle(line.r), icon))) problems.push(`${at}, ${words(line.text)} overlaps an icon`);

  if (document.documentElement.scrollWidth > innerWidth + 1) problems.push(`the page is wider than its ${innerWidth}px column`);
  return { height: Math.ceil(document.body.getBoundingClientRect().height), errors: ready.errors, problems: [...new Set(problems)] };
}"""

UV = "uv run --no-project --with playwright"
NO_PLAYWRIGHT = f"""Outside a bb thread, this check runs in Playwright for Python, which isn't installed here. Run it through uv:
  {UV} python {Path(__file__).resolve()} PAGE.html
or, without uv, install it with: python3 -m pip install playwright"""
NO_BROWSER = f"""Playwright couldn't start Chromium, Chrome or Edge. Install Playwright's Chromium:
  {UV} playwright install chromium"""


def bb(*args, timeout=120):
    result = subprocess.run([BB, *args, "--json"], capture_output=True, text=True, timeout=timeout)
    try:
        data = json.loads(result.stdout)
    except json.JSONDecodeError:
        sys.exit(f"bb {' '.join(args[:2])} failed: {(result.stderr or result.stdout).strip()}")
    if isinstance(data, dict) and data.get("ok") is False:
        sys.exit(f"bb {' '.join(args[:2])} failed: {data['error'].get('message')}")
    return data


class BbBrowser:
    """A temporary bb browser on the thread's host, so the check never touches the user's signed-in profile."""

    def __init__(self):
        opened = bb("browser-automation", "open", "--temporary", timeout=240)
        self.session = opened["id"]
        print(f"previewDirective: {opened.get('previewDirective')}")

    def run(self, script):
        data = bb("browser-automation", "run", self.session, "--timeout", "90s", "--script", script, timeout=150)
        if data.get("exitCode"):
            sys.exit(f"The browser script failed:\n{data.get('text', '')}")
        return data

    def check(self, uri, width):
        text = self.run(f"""const p = await browser.getPage("infographic-check");
await p.setViewport({{ width: {width}, height: {SHOT_HEIGHT} }});
await p.goto({json.dumps(uri)});
console.log("INFOGRAPHIC " + JSON.stringify(await p.evaluate({CHECK})));
undefined""").get("text", "")
        line = next((l for l in text.splitlines() if l.startswith("INFOGRAPHIC ")), None)
        if not line:
            sys.exit(f"The page check printed nothing:\n{text}")
        return json.loads(line.removeprefix("INFOGRAPHIC "))

    def shoot(self, path, width, top, height):
        clip = {"x": 0, "y": top, "width": width, "height": height}
        data = self.run(f"""const p = await browser.getPage("infographic-check");
await p.shot({{ clip: {json.dumps(clip)}, maxEdge: 960, quality: 70 }});
undefined""")
        shutil.copy(data["images"][0]["path"], path)

    def png(self, path, width, height):
        clip = {"x": 0, "y": 0, "width": width, "height": height}
        self.run(f"""const p = await browser.getPage("infographic-check");
await p.screenshot({{ path: {json.dumps(str(path))}, type: "png", clip: {json.dumps(clip)}, captureBeyondViewport: true }});
undefined""")

    def close(self):
        subprocess.run([BB, "browser-automation", "close", self.session, "--json"], capture_output=True, timeout=60)


class PlaywrightBrowser:
    """Playwright's own Chromium, or else an installed Chrome or Edge."""

    def __init__(self):
        try:
            from playwright.sync_api import Error, sync_playwright
        except ImportError:
            sys.exit(NO_PLAYWRIGHT)
        self.playwright = sync_playwright().start()
        for channel in (None, "chrome", "msedge"):
            try:
                self.browser = self.playwright.chromium.launch(channel=channel)
                break
            except Error:
                pass
        else:
            self.playwright.stop()
            sys.exit(NO_BROWSER)
        self.page = self.browser.new_page(viewport={"width": DESKTOP, "height": SHOT_HEIGHT})

    def check(self, uri, width):
        self.page.set_viewport_size({"width": width, "height": SHOT_HEIGHT})
        self.page.goto(uri)
        return self.page.evaluate(CHECK)

    def shoot(self, path, width, top, height):
        clip = {"x": 0, "y": top, "width": width, "height": height}
        self.page.screenshot(path=path, clip=clip, full_page=True, type="jpeg", quality=70)

    def png(self, path, width, height):
        clip = {"x": 0, "y": 0, "width": width, "height": height}
        self.page.screenshot(path=path, clip=clip, full_page=True, type="png")

    def close(self):
        self.browser.close()
        self.playwright.stop()


def main(args):
    if len(args) != 1:
        sys.exit(__doc__)
    page = Path(args[0]).resolve()
    if not page.is_file():
        sys.exit(f"{page} doesn't exist; build the scene first.")
    out = Path(os.environ.get("BB_THREAD_STORAGE") or tempfile.gettempdir()) / "infographic-check" / page.stem
    shutil.rmtree(out, ignore_errors=True)
    out.mkdir(parents=True)

    problems, shots, cut = [], [], []
    browser = BbBrowser() if os.environ.get("BB_THREAD_ID") else PlaywrightBrowser()
    try:
        for label, width in (("desktop", DESKTOP), ("phone", PHONE)):
            report = browser.check(page.as_uri(), width)
            problems += [error for error in report["errors"] if error not in problems] + report["problems"]
            for i, top in enumerate(range(0, report["height"], SHOT_HEIGHT)[:MAX_SHOTS], 1):
                shots.append(out / f"{label}-{i}.jpg")
                browser.shoot(shots[-1], width, top, min(SHOT_HEIGHT, report["height"] - top))
            if report["height"] > SHOT_HEIGHT * MAX_SHOTS:
                cut.append(label)
            if width == DESKTOP:
                browser.png(page.with_suffix(".png"), width, report["height"])
    finally:
        browser.close()

    if problems:
        print("Problems to fix:")
        for problem in problems:
            print(f"  - {problem}")
    else:
        print("No problems found by the automatic checks.")
    for label in cut:
        print(f"Only the first {SHOT_HEIGHT * MAX_SHOTS}px of the {label} page is in the screenshots.")
    print("Look at every screenshot:")
    for path in shots:
        print(f"  {path}")
    print(f"The whole page as a PNG: {page.with_suffix('.png')}")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
