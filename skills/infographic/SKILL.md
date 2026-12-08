---
name: infographic
description: Infographics of how something works or what a change does, drawn as a numbered step flow of flat icons and arrows in one self-contained HTML page, and attached to pull requests. Use when asked for an infographic, a visual explanation of a PR, or a picture of how something works.
license: MIT
compatibility: Needs Python 3.9 or later. The check step uses a temporary, signed-out bb browser in a bb thread, and Playwright for Python with Chromium, Chrome or Edge anywhere else. Attaching an infographic to a pull request needs, on GitHub, the GitHub CLI (gh) 2.102 or later logged in with push access, and on Gitea, a tea login for that server whose token can write to the repository.
---

# Infographic

The page style, icons, build and check already exist in this skill. Write only the scene: a title, the steps and their words, and which icons each step shows. `<skill>` below is this skill's directory, and `<dir>` is where infographics go: `$BB_THREAD_STORAGE/reports` in a bb thread, otherwise `/tmp/infographic`.

## Steps

1. **Facts.** Readers take an infographic as settled. Base each step on what the code, spec or thread says, and mark anything undecided on the step itself with a `.note`.
2. **Scene.** Write `<dir>/<name>.scene.html` in the format below. [assets/example.scene.html](assets/example.scene.html) is a complete scene to start from.
3. **Build.** `python3 <skill>/scripts/build.py <dir>/<name>.scene.html` writes `<name>.html` beside the scene: one self-contained page.
4. **Check.** `python3 <skill>/scripts/check.py <dir>/<name>.html` lists problems (unknown icons, words or icons that spill out of their box at desktop or phone width, a page wider than its column) and prints screenshot paths. It also saves the whole page as `<dir>/<name>.png`. Outside bb it runs in Playwright; when that isn't installed, run `uv run --no-project --with playwright python <skill>/scripts/check.py <dir>/<name>.html` instead. Fix every listed problem. Then open every screenshot and fix whatever reads wrong: an icon that doesn't match its step, a cramped or half-empty step, a step that doesn't follow from the one before. Rebuild and check until the list is empty and the screenshots read right.
5. **Show.** In a bb thread, put `::inline-vis{source="thread-storage" file="reports/<name>.html"}` in the final reply. Elsewhere, give the page's path, and open it in the user's browser when the agent runs on their machine (`open` on macOS, `xdg-open` on Linux).
6. **Pull request.** When this thread has a pull request on GitHub or Gitea, attach the finished infographic to its description: `python3 <skill>/scripts/attach.py <dir>/<name>.png`. Run it in the thread's checkout, where it finds the pull request for the current branch; for a pull request on another branch or repository, pass its number or URL as a second argument. It works out the forge from the pull request's URL or the branch's remote, uploads the PNG as an attachment, as dragging it into the description would, adds it to the end of the description, and prints the pull request's URL. On GitHub it uses `gh pr edit --attach`; on Gitea it uses the API with tea's login for that server. Attach a revision the same way: it replaces the earlier image in the description. When it reports no pull request, skip this step. When it reports a host that is neither GitHub nor a Gitea server tea is logged in to, tell the user that the infographic wasn't attached and why.

**Revisions** go in a new file: copy the scene to `<name>-v2.scene.html` and change the copy, so earlier versions stay as they were. In bb this matters more: the directive shows a file's current contents, so overwriting a page also changes the infographic in earlier messages.

## Scene format

A scene is an HTML fragment: one `.infographic` block. Steps number and colour themselves, and arrows appear between them. On a phone the steps stack with arrows pointing down.

```html
<div class="infographic">
  <h2>Receipts file themselves overnight</h2>
  <p class="lede">One optional line under the title.</p>
  <ol class="flow">
    <li class="step">
      <span class="new">New</span>
      <div class="icons"><i data-icon="moon"></i><i data-icon="upload" aria-label="Uploading to the cloud"></i></div>
      <h3>It uploads at 2 am</h3>
      <p>While the phone charges on Wi-Fi.</p>
      <span class="note">Not decided yet: also on mobile data?</span>
    </li>
  </ol>
  <div class="later">
    <h3>Still to come</h3>
    <ul><li><i data-icon="chart"></i>A monthly expense report<small>next quarter</small></li></ul>
  </div>
</div>
```

- `.new` is a badge for a step this change adds. `.note` is a yellow dashed note for a caveat or open question; it also works under the flow. `.later` is a dashed strip of what isn't built yet.
- Each step shows one icon, or two side by side. Put `<i data-icon="arrow"></i>` between two icons for "this becomes that".
- When no icon fits, put a hand-made `<svg class="icon" viewBox="0 0 64 64">` in `.icons`, drawn the same way: outlines in `currentColor`, class `f` for a light fill, class `s` for solid. For a small diagram inside a step, use `<svg class="pic" viewBox="...">`; the check flags its `<text>` labels when they overlap or leave the picture.

## Icons

`phone laptop server database cloud upload download folder doc mail chat user users bot clock calendar moon bell lock key shield gear search check cross warning chart money card cart box home globe link sync bolt star flag eye pencil trash list filter wifi plus branch arrow`

## Style

- One idea per step, usually 3–4 steps and at most 5, so the steps fit side by side in a 710px chat column. Split anything longer into two infographics.
- Titles are short, about 2–5 words; the `<p>` carries the detail in one plain sentence.
- Use one everyday example and no code terms. Someone with no context must understand the first step.
