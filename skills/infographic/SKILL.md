---
name: infographic
description: Infographics of what a change does or how something works, drawn as Before and After lanes or a numbered step flow of flat icons in one self-contained HTML page, and attached to pull requests. Use when asked for an infographic, a visual explanation of a PR, or a picture of how something works.
license: MIT
compatibility: Needs Python 3.9 or later. The check step uses a temporary, signed-out bb browser in a bb thread, and Playwright for Python with Chromium, Chrome or Edge anywhere else. Attaching an infographic to a pull request needs, on GitHub, the GitHub CLI (gh) 2.102 or later logged in with push access, and on Gitea, a tea login for that server whose token can write to the repository.
---

# Infographic

The page style, icons, build and check already exist in this skill. Write only the scene: a title, the lanes or steps and their words, and which icons they show. `<skill>` below is this skill's directory, and `<dir>` is where infographics go: `$BB_THREAD_STORAGE/reports` in a bb thread, otherwise `/tmp/infographic`. A subagent writes to the folder its brief names, because its own `$BB_THREAD_STORAGE` belongs to its thread, not the parent's.

## Steps

1. **Facts.** Readers take an infographic as settled. Base every stop, step and line on what the code, spec or thread says. Carry each caveat in the facts onto the picture as a `.note`, such as "seen only in made-up test data", and mark anything undecided the same way.
2. **Form.** Choose it from what the change does:
   - **Compare** for a fix or a change in behaviour, which is most pull requests: a Before lane and an After lane of the same stops, each stop coloured by what happened to it.
   - **Flow** for how something works or a new feature: numbered steps with arrows.
   - **Screen**, rarely, when the change is what a person sees: draw the product's real screen, after reading the code that renders it. Draw only what it shows, and keep your labels outside the drawn screen.
   - **Numbers**, rarely, when the change is a measured difference: one headline contrast, such as 12 s → 2 s. Define every number, mark rough ones with "~", and label made-up inputs as examples.
3. **Scene.** Write `<dir>/<name>.scene.html` in the format below. [assets/compare.scene.html](assets/compare.scene.html) and [assets/flow.scene.html](assets/flow.scene.html) are complete scenes to start from.
4. **Build.** `python3 <skill>/scripts/build.py <dir>/<name>.scene.html` writes `<name>.html` beside the scene: one self-contained page.
5. **Check.** `timeout 580 python3 <skill>/scripts/check.py <dir>/<name>.html`. It lists problems at desktop and phone width: unknown icons, scene mistakes, words or icons that spill out of any box, words that overlap other words or an icon, picture words that leave the picture or show smaller than 11px, and a page wider than its column. It prints screenshots of the whole page at both widths and saves it as `<dir>/<name>.png`. Outside bb it runs in Playwright; when that isn't installed, run `timeout 580 uv run --no-project --with playwright python <skill>/scripts/check.py <dir>/<name>.html` instead. Fix every listed problem. Then open every screenshot and fix whatever reads wrong, using the rules under **Picture**. Rebuild and check until the list is empty and the screenshots read right. Leave the `previewDirective` line it prints out of your reply: that browser closes when the check ends.
6. **Show.** In a bb thread, put `::inline-vis{source="thread-storage" file="reports/<name>.html"}` in the final reply. Elsewhere, give the page's path, and open it in the user's browser when the agent runs on their machine (`open` on macOS, `xdg-open` on Linux).
7. **Pull request.** When this thread has a pull request on GitHub or Gitea, attach the finished infographic to its description: `python3 <skill>/scripts/attach.py <dir>/<name>.png`. Run it in the thread's checkout, where it finds the pull request for the current branch; for a pull request on another branch or repository, pass its number or URL as a second argument. It works out the forge from the pull request's URL or the branch's remote, uploads the PNG as dragging it into the description would, and prints the pull request's URL. A description shows one infographic: the first attach adds it at the end, and every later attach replaces it in place, whatever the file is called. On GitHub it uses `gh pr edit --attach`; on Gitea it uses the API with tea's login for that server. When it reports no pull request, skip this step. When it reports a host that is neither GitHub nor a Gitea server tea is logged in to, tell the user that the infographic wasn't attached and why.

**Revisions and alternatives** go in new files, such as `<name>-v2.scene.html`, so earlier versions stay as they were. In bb this matters more: the directive shows a file's current contents, so overwriting a page also changes the infographic in earlier messages. Attach only the one the user chose.

## Picture

- The main point reads from shape and colour alone in two seconds, before anyone reads a word: a Before track that turns red and then grey, an After track that stays green. The words confirm it.
- Use one everyday example and no code terms. Put that example on the picture by name, such as the driver or the parcel, in the callout. Someone with no context must understand the first stop or step.
- Every title, callout, result, note and footer agrees with the picture. Read each one against the picture before you finish. A caption that says "nothing looks different" under a picture of something freezing is wrong.
- Words go in HTML, not in SVG `<text>`: a picture shrinks on a phone and its words with it.
- Icons must read at 30px and smaller, as on a phone: one bold shape and few details.

## Compare format

A scene is an HTML fragment: one `.infographic` block. Each lane is a `section` with `before` or `after`, which draws its tag. The stops are the same in both lanes, 3 to 5 of them, each an icon and a name of two or three words.

```html
<div class="infographic">
  <h2>One smudged label no longer keeps the van at the depot</h2>
  <p class="lede">Every morning the van makes the same four stops. Here one parcel's label can't be read.</p>
  <section class="lane before">
    <h3>The van waits at the first bad label</h3>
    <ol class="track">
      <li class="stop"><i data-icon="box"></i><h4>Load parcels</h4></li>
      <li class="stop broke">
        <i data-icon="search"></i><h4>Read labels</h4>
        <p class="callout"><b>Ana Ruiz's parcel</b> has a smudged label, so reading stops</p>
      </li>
      <li class="stop skipped"><i data-icon="home"></i><h4>Deliver</h4></li>
    </ol>
    <p class="result broke"><b>No parcels go out.</b> Tomorrow the same label stops the van again.</p>
  </section>
  <section class="lane after">…the same stops, with this change…</section>
  <p class="note">So far seen only in a test run.</p>
  <p class="foot">Checked by 3 tests: all failed before, all pass now.</p>
</div>
```

- Colour means state, never order. Give each `.stop` and `.result` its state: none for worked (green), `broke` (red, with a cross), `skipped` (grey, dashed and struck through), or `warned` (green, with a yellow warning sign). A lane's tag and border take its result's colour.
- A lane has one `.callout`, inside the stop it is about. It names the example and says what happened to it there, and the build moves it above the track, pointing at that stop.
- Give a state only to stops whose change the reader can see in both lanes. When the change also fixes a stop the Before lane never reaches, leave that stop plain and say so in the `.foot`.
- A lane ends with one `.result`: what the reader gets, bold first, then one plain sentence.
- `.note` is a yellow dashed caveat or open question, and `.foot` a small grey line for scope or proof under the lanes.

## Flow format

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

- Steps number and colour themselves, and arrows appear between them. On a phone the steps stack with arrows pointing down. One idea per step, usually 3–4 and at most 5; cut anything longer to the steps the reader needs.
- Step titles are about 2–5 words; the `<p>` carries the detail in one plain sentence.
- `.new` is a badge for a step this change adds. `.note` also works under the flow. `.later` is a dashed strip of what isn't built yet.
- Each step shows one icon, or two side by side. Put `<i data-icon="arrow"></i>` between two icons for "this becomes that".

## Screen and Numbers

They have no built-in layout. Write their markup inside the `.infographic` block, with a `<style>` element in the scene for what the built-in classes lack, and build and check them like any scene. The check covers every box and every word in the block.

## Icons

`phone laptop server database cloud upload download folder doc mail chat user users bot clock calendar moon bell lock key shield gear search check cross warning chart money card cart box home globe link sync bolt star flag eye pencil trash list filter wifi plus branch arrow`

When no icon fits, put a hand-made `<svg class="icon" viewBox="0 0 64 64">` where the `<i>` would go, drawn the same way: outlines in `currentColor`, class `f` for a light fill, class `s` for solid. For a small diagram, use `<svg class="pic" viewBox="...">`; it is at most 150px wide, so keep any words in it few and large.
