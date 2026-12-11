# Parts

These parts are already styled. Use any of them, mix them, or write your own markup with a `<style>` element in the scene. The check covers everything inside the `.infographic` block.

## Page

- `<h2>` title and `<p class="lede">` optional subtitle.
- `<p class="note">`: a yellow dashed box for a caveat or an open question. It also works inside a step.
- `<p class="foot">`: a small grey line for scope or proof.
- `<div class="later"><h3>…</h3><ul><li><i data-icon="…"></i>…<small>when</small></li></ul></div>`: a dashed strip of what isn't built yet.

## Icons

`<i data-icon="name" aria-label="optional">` renders a flat icon:

`phone laptop server database cloud upload download folder doc mail chat user users bot clock calendar moon bell lock key shield gear search check cross warning chart money card cart box home globe link sync bolt star flag eye pencil trash list filter wifi plus branch arrow`

When none fits, draw `<svg class="icon" viewBox="0 0 64 64">` in the same style: outlines in `currentColor`, class `f` for a light fill and class `s` for solid. `<svg class="pic">` is a small diagram up to 150px wide. Put words in HTML, not SVG `<text>`, because a picture shrinks on a phone.

## Step flow

`<ol class="flow">` of `<li class="step">`. Steps number and colour themselves, arrows go between them, and the flow stacks vertically on a phone. A step holds `<div class="icons">` with one or two icons (put `<i data-icon="arrow">` between two to mean "becomes"), an `<h3>` and a `<p>`. `<span class="new">New</span>` adds a badge. See [../assets/flow.scene.html](../assets/flow.scene.html).
