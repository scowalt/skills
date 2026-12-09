// Flat icons for infographic pages. Each icon is SVG markup in a 64x64 box, drawn in the
// step's colour: plain shapes are outlines, class "f" adds a light fill, class "s" is solid.
const ICONS = {
  phone: '<rect class="f" x="20" y="6" width="24" height="52" rx="5"/><path d="M28 13h8"/><circle class="s" cx="32" cy="50" r="2.5"/>',
  laptop: '<rect class="f" x="12" y="14" width="40" height="28" rx="3"/><path d="M6 48h52l-4 5H10z"/>',
  server: '<rect class="f" x="12" y="8" width="40" height="20" rx="3"/><rect class="f" x="12" y="36" width="40" height="20" rx="3"/><circle class="s" cx="21" cy="18" r="2.5"/><circle class="s" cx="21" cy="46" r="2.5"/><path d="M32 18h12M32 46h12"/>',
  database: '<path class="f" d="M12 14v36c0 5 9 8 20 8s20-3 20-8V14"/><ellipse class="f" cx="32" cy="14" rx="20" ry="7"/><path d="M12 26c0 5 9 8 20 8s20-3 20-8M12 38c0 5 9 8 20 8s20-3 20-8"/>',
  cloud: '<path class="f" d="M18 48a11 11 0 0 1-1-22 16 16 0 0 1 31-3 12 12 0 0 1-1 25z"/>',
  upload: '<path class="f" d="M18 48a11 11 0 0 1-1-22 16 16 0 0 1 31-3 12 12 0 0 1-1 25z"/><path d="M32 52V30M24 37l8-8 8 8"/>',
  download: '<path class="f" d="M18 44a11 11 0 0 1-1-22 16 16 0 0 1 31-3 12 12 0 0 1-1 25z"/><path d="M32 28v28M24 49l8 8 8-8"/>',
  folder: '<path class="f" d="M8 18a3 3 0 0 1 3-3h14l5 6h23a3 3 0 0 1 3 3v24a3 3 0 0 1-3 3H11a3 3 0 0 1-3-3z"/>',
  doc: '<path class="f" d="M16 6h22l10 10v42H16z"/><path d="M38 6v10h10M23 28h18M23 36h18M23 44h12"/>',
  mail: '<rect class="f" x="8" y="14" width="48" height="36" rx="4"/><path d="M8 18l24 18 24-18"/>',
  chat: '<path class="f" d="M10 14a4 4 0 0 1 4-4h36a4 4 0 0 1 4 4v24a4 4 0 0 1-4 4H26l-12 10V42h0a4 4 0 0 1-4-4z"/><path d="M20 22h24M20 30h16"/>',
  user: '<circle class="f" cx="32" cy="22" r="11"/><path class="f" d="M12 56a20 20 0 0 1 40 0z"/>',
  users: '<circle class="f" cx="24" cy="22" r="9"/><circle cx="44" cy="24" r="7"/><path class="f" d="M6 54a18 18 0 0 1 36 0z"/><path d="M40 38a15 15 0 0 1 18 16"/>',
  bot: '<rect class="f" x="12" y="18" width="40" height="32" rx="8"/><path d="M32 18v-8"/><circle class="s" cx="32" cy="9" r="3"/><circle class="s" cx="24" cy="32" r="4"/><circle class="s" cx="40" cy="32" r="4"/><path d="M25 42h14M12 34H7M52 34h5"/>',
  clock: '<circle class="f" cx="32" cy="32" r="24"/><path d="M32 18v14l9 7"/>',
  calendar: '<rect class="f" x="10" y="12" width="44" height="42" rx="4"/><path d="M10 24h44M22 6v12M42 6v12"/><circle class="s" cx="23" cy="35" r="2.5"/><circle class="s" cx="32" cy="35" r="2.5"/><circle class="s" cx="41" cy="35" r="2.5"/><circle class="s" cx="23" cy="45" r="2.5"/>',
  moon: '<path class="f" d="M40 8a24 24 0 1 0 16 38A20 20 0 0 1 40 8z"/>',
  bell: '<path class="f" d="M16 44V30a16 16 0 0 1 32 0v14l5 6H11z"/><path d="M26 54a6 6 0 0 0 12 0"/>',
  lock: '<rect class="f" x="14" y="28" width="36" height="28" rx="4"/><path d="M22 28v-8a10 10 0 0 1 20 0v8"/><circle class="s" cx="32" cy="42" r="3.5"/>',
  key: '<circle class="f" cx="20" cy="32" r="11"/><path d="M31 32h25M48 32v8M56 32v6"/>',
  shield: '<path class="f" d="M32 6l20 8v16c0 14-9 23-20 28-11-5-20-14-20-28V14z"/><path d="M23 32l6 6 12-12"/>',
  gear: '<circle class="f" cx="32" cy="32" r="15"/><circle cx="32" cy="32" r="6"/><path d="M32 6v8M32 50v8M6 32h8M50 32h8M13.6 13.6l5.7 5.7M44.7 44.7l5.7 5.7M13.6 50.4l5.7-5.7M44.7 19.3l5.7-5.7"/>',
  search: '<circle class="f" cx="27" cy="27" r="16"/><path d="M39 39l16 16"/>',
  check: '<circle class="f" cx="32" cy="32" r="24"/><path d="M21 33l8 8 15-17"/>',
  cross: '<circle class="f" cx="32" cy="32" r="24"/><path d="M23 23l18 18M41 23L23 41"/>',
  warning: '<path class="f" d="M32 7l27 48H5z"/><path d="M32 24v14"/><circle class="s" cx="32" cy="46" r="2.5"/>',
  chart: '<path d="M8 56h48"/><rect class="f" x="12" y="34" width="9" height="22"/><rect class="f" x="27" y="22" width="9" height="34"/><rect class="f" x="42" y="10" width="9" height="46"/>',
  money: '<rect class="f" x="6" y="16" width="52" height="32" rx="4"/><circle cx="32" cy="32" r="8"/><path d="M14 24v16M50 24v16"/>',
  card: '<rect class="f" x="6" y="14" width="52" height="36" rx="4"/><path d="M6 24h52M14 40h12"/>',
  cart: '<path d="M4 10h9l7 32h30l6-22H16"/><circle class="s" cx="24" cy="52" r="4"/><circle class="s" cx="46" cy="52" r="4"/>',
  box: '<path class="f" d="M8 20l24-12 24 12v26L32 58 8 46z"/><path d="M8 20l24 12 24-12M32 32v26"/>',
  home: '<path class="f" d="M10 30L32 10l22 20v26H10z"/><path d="M26 56V40h12v16"/>',
  globe: '<circle class="f" cx="32" cy="32" r="24"/><path d="M8 32h48M32 8c-8 8-8 40 0 48M32 8c8 8 8 40 0 48"/>',
  link: '<rect class="f" x="6" y="24" width="28" height="16" rx="8"/><rect class="f" x="30" y="24" width="28" height="16" rx="8"/><path d="M22 32h20"/>',
  sync: '<path d="M50 24A20 20 0 0 0 14 22M14 40a20 20 0 0 0 36 2"/><path d="M14 10v12h12M50 54V42H38"/>',
  bolt: '<path class="f" d="M36 4L12 36h18l-4 24 24-32H32z"/>',
  star: '<path class="f" d="M32 6l8 17 18 2-13 12 4 19-17-9-17 9 4-19L6 25l18-2z"/>',
  flag: '<path d="M14 58V6"/><path class="f" d="M14 8h34l-7 11 7 11H14z"/>',
  eye: '<path class="f" d="M4 32s10-18 28-18 28 18 28 18-10 18-28 18S4 32 4 32z"/><circle class="s" cx="32" cy="32" r="7"/>',
  pencil: '<path class="f" d="M42 8l14 14-30 30H12V38z"/><path d="M36 14l14 14"/>',
  trash: '<path class="f" d="M14 18h36l-3 38H17z"/><path d="M8 18h48M26 18v-8h12v8M27 28v18M37 28v18"/>',
  list: '<circle class="s" cx="12" cy="16" r="3"/><circle class="s" cx="12" cy="32" r="3"/><circle class="s" cx="12" cy="48" r="3"/><path d="M22 16h32M22 32h32M22 48h32"/>',
  filter: '<path class="f" d="M6 10h52L38 34v18l-12 6V34z"/>',
  wifi: '<path d="M6 24a37 37 0 0 1 52 0M14 33a25 25 0 0 1 36 0M22 42a13 13 0 0 1 20 0"/><circle class="s" cx="32" cy="51" r="4"/>',
  plus: '<circle class="f" cx="32" cy="32" r="24"/><path d="M32 20v24M20 32h24"/>',
  branch: '<circle class="f" cx="18" cy="12" r="6"/><circle class="f" cx="18" cy="52" r="6"/><circle class="f" cx="46" cy="22" r="6"/><path d="M18 18v28M46 28c0 12-28 8-28 18"/>',
  arrow: '<path d="M8 32h46M42 20l12 12-12 12"/>',
};

const STATES = ["ok", "broke", "skipped", "warned"];

// Puts each lane's callout just above the track, centred on its stop but inside the lane.
function placeCallouts(root) {
  for (const callout of root.querySelectorAll(".lane > .callout")) {
    const stop = callout.infographicStop;
    const track = stop.parentElement.getBoundingClientRect();
    const dot = stop.querySelector(".dot .icon").getBoundingClientRect();
    const centre = dot.left + dot.width / 2 - track.left;
    const left = Math.max(0, Math.min(centre - callout.offsetWidth / 2, track.width - callout.offsetWidth));
    callout.style.left = `${left}px`;
  }
}

// Wraps each stop's icon in a .dot and lifts its callout out of the track. Returns what's wrong.
function buildLanes(root) {
  const errors = [];
  const words = (el) => `"${el.textContent.trim().replace(/\s+/g, " ").slice(0, 40)}"`;
  const unknownState = (el, kind, name = words(el)) => {
    const extra = [...el.classList].filter((cls) => cls !== kind && !STATES.includes(cls));
    if (extra.length) errors.push(`${kind} ${name} has class "${extra.join(" ")}"; a ${kind}'s state is one of: ${STATES.join(", ")}`);
  };
  for (const lane of root.querySelectorAll(".lane")) {
    const name = words(lane.querySelector("h3") || lane);
    const stops = lane.querySelectorAll(":scope > ol.track > li.stop");
    if (!stops.length) errors.push(`lane ${name} has no stops: put <li class="stop"> items in an <ol class="track">`);
    if (lane.querySelectorAll(".callout").length > 1) errors.push(`lane ${name} has more than one callout; keep the one that names the example`);
    lane.querySelectorAll(":scope > .result").forEach((result) => unknownState(result, "result"));
    for (const stop of stops) {
      const label = words(stop.querySelector("h4") || stop);
      unknownState(stop, "stop", label);
      const icon = stop.querySelector(":scope > svg.icon");
      if (!icon) {
        errors.push(`stop ${label} has no icon: start it with <i data-icon="...">`);
        continue;
      }
      const dot = document.createElement("span");
      dot.className = "dot";
      icon.replaceWith(dot);
      dot.append(icon);
      const callout = stop.querySelector(".callout");
      if (callout) {
        callout.classList.add(...STATES.filter((state) => stop.classList.contains(state)));
        callout.infographicStop = stop;
        stop.classList.add("pointed");
        stop.parentElement.before(callout);
      }
    }
  }
  if (root.querySelector(".lane")) {
    placeCallouts(root);
    new ResizeObserver(() => placeCallouts(root)).observe(root.querySelector(".infographic") || root.body);
  }
  return errors;
}

const infographic = {
  icons: ICONS,
  render(root = document) {
    const errors = [];
    for (const slot of root.querySelectorAll("i[data-icon]")) {
      const name = slot.dataset.icon;
      if (!ICONS[name]) {
        errors.push(`unknown icon "${name}"; the icons are: ${Object.keys(ICONS).join(", ")}`);
        slot.textContent = "?";
        continue;
      }
      const label = slot.getAttribute("aria-label");
      slot.outerHTML = `<svg class="icon icon-${name}" viewBox="0 0 64 64" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${ICONS[name]}</svg>`;
    }
    if (!root.querySelector(".infographic")) errors.push('the page has no <div class="infographic"> block');
    for (const flow of root.querySelectorAll(".flow"))
      if (!flow.querySelector(":scope > .step")) errors.push('a flow has no steps: put <li class="step"> items in the <ol class="flow">');
    errors.push(...buildLanes(root));
    return { errors };
  },
};

window.infographicReady = new Promise((done) => {
  const run = () => done(infographic.render());
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
});
