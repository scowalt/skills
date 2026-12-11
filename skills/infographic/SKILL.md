---
name: infographic
description: Infographics of what a change does or how something works, drawn with flat icons in one self-contained HTML page, and attached to pull requests. Use when asked for an infographic, a visual explanation of a PR, or a picture of how something works.
license: MIT
compatibility: Needs Python 3.9 or later. The check step uses a temporary, signed-out bb browser in a bb thread, and Playwright for Python with Chromium, Chrome or Edge anywhere else. Attaching an infographic to a pull request needs, on GitHub, the GitHub CLI (gh) 2.102 or later logged in with push access, and on Gitea, a tea login for that server whose token can write to the repository.
---

# Infographic

This skill supplies the page style, the icons, a build step and a check. You choose the picture: what it shows, how it is laid out and which parts it uses. `<skill>` is this skill's directory, and `<dir>` is where infographics go: `$BB_THREAD_STORAGE/reports` in a bb thread, otherwise `/tmp/infographic`. A subagent writes to the folder its brief names.

## What makes a good one

- Its main point reads from shape and colour in a few seconds, before anyone reads a word.
- It is true. Base it on what the code, spec or thread says. Show caveats and open questions on the picture instead of dropping them.
- It uses one everyday example and no code terms, so someone with no context understands it.
- Every caption agrees with the picture.

## Steps

1. **Scene.** Write `<dir>/<name>.scene.html`: an HTML fragment holding one `<div class="infographic">` block. Lay it out however suits the subject. [references/parts.md](references/parts.md) lists the ready-made parts and the icons, and [assets/flow.scene.html](assets/flow.scene.html) is an example scene. You can add your own markup, `<style>` and inline SVG.
2. **Build.** `python3 <skill>/scripts/build.py <dir>/<name>.scene.html` writes `<name>.html`, one self-contained page.
3. **Check.** `timeout 580 python3 <skill>/scripts/check.py <dir>/<name>.html` lists layout problems at desktop and phone width, such as overflowing or overlapping words, unknown icons and text under 11px. It also saves screenshots and `<dir>/<name>.png`. Outside bb, if Playwright isn't installed, run it with `uv run --no-project --with playwright python` instead. Fix what it lists, look at the screenshots, and repeat until it is clean and reads well. Leave the `previewDirective` line it prints out of your reply: that browser closes when the check ends.
4. **Show.** In a bb thread, put `::inline-vis{source="thread-storage" file="reports/<name>.html"}` in the reply. Elsewhere, give the path, and open it with `open` or `xdg-open` when the agent runs on the user's machine.
5. **Pull request.** When the thread has a GitHub or Gitea pull request, attach the PNG: `python3 <skill>/scripts/attach.py <dir>/<name>.png [PR number or URL]`. It replaces any infographic already in the description. If it reports a forge it can't reach, tell the user the infographic wasn't attached.

Put revisions in new files, such as `<name>-v2.scene.html`. In bb an inline-vis directive shows a file's current contents, so overwriting a file changes earlier messages too.
