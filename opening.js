import "./content.js";
import { onPress } from "./press-feedback.js";

const opening = document.getElementById("opening");
const portfolio = document.getElementById("portfolio");
const stage = opening.querySelector(".opening-stage");
const track = opening.querySelector(".opening-track");
const path = document.getElementById("opening-loop");
const trackText = track.querySelector("text");
const trackTextPath = track.querySelector("textPath");
const mark = opening.querySelector(".opening-mark");
const caption = opening.querySelector(".opening-caption");
const words = opening.querySelectorAll(".opening-sequence span");
const sparks = opening.querySelectorAll(".opening-spark");
const explore = opening.querySelector(".opening-explore");
const settings = document.getElementById("opening-settings");
const controls = document.getElementById("opening-controls");
const progress = opening.querySelector(".opening-progress span");
const pause = document.getElementById("opening-pause");
const replay = document.getElementById("opening-replay");
const skip = document.getElementById("opening-skip");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const openingDuration = 4550;

const phrase = window.PORTFOLIO.name + "  •  Electronics & software builder  •  Circuits, code & networks  •  ";
let intro = [];
let paused = reducedMotion.matches;
let frame = 0;
let lastFrame = 0;
let offset = 0;
let phraseLength = 0;

function positionText() {
  trackTextPath.setAttribute("startOffset", String(-offset));
}

function drawTrack() {
  const width = stage.clientWidth;
  const height = stage.clientHeight;
  if (!width || !height) return;

  const inset = width < 500 ? 18 : 25;
  const left = inset;
  const right = width - inset;
  const top = inset;
  const bottom = height - inset;
  const radius = Math.min(64, width * .12, height * .18);

  // Start along the bottom so the marquee reads left to right below the mark.
  path.setAttribute("d", [
    "M", left + radius, bottom,
    "H", right - radius, "Q", right, bottom, right, bottom - radius,
    "V", top + radius, "Q", right, top, right - radius, top,
    "H", left + radius, "Q", left, top, left, top + radius,
    "V", bottom - radius, "Q", left, bottom, left + radius, bottom, "Z",
  ].join(" "));

  const perimeter = path.getTotalLength();
  trackText.removeAttribute("textLength");
  trackTextPath.textContent = phrase;
  const count = Math.max(2, Math.round(perimeter / Math.max(1, trackTextPath.getComputedTextLength())));
  phraseLength = perimeter / count;
  offset %= phraseLength;
  trackTextPath.textContent = phrase.repeat(count + 1);
  trackText.setAttribute("textLength", String(perimeter + phraseLength));
  trackText.setAttribute("lengthAdjust", "spacing");
  positionText();
}

function tick(time) {
  if (lastFrame && phraseLength) {
    offset = (offset + Math.min(time - lastFrame, 48) * .041) % phraseLength;
    positionText();
  }
  lastFrame = time;
  frame = requestAnimationFrame(tick);
}

function syncMotion() {
  const playingIntro = intro.length > 0;
  opening.toggleAttribute("data-playing", playingIntro);
  skip.hidden = !playingIntro;
  pause.firstElementChild.textContent = paused ? "Resume Motion" : "Pause Motion";

  const shouldMove = !opening.hidden && !paused && !playingIntro && !document.hidden;
  if (shouldMove && !frame) {
    frame = requestAnimationFrame(tick);
  } else if (!shouldMove && frame) {
    cancelAnimationFrame(frame);
    frame = 0;
    lastFrame = 0;
  }
}

function finishOpening() {
  if (document.activeElement === skip) explore.focus();
  intro.forEach(animation => animation.cancel());
  intro = [];
  syncMotion();
}

function startOpening() {
  intro.forEach(animation => animation.cancel());
  paused = false;
  offset = 0;
  positionText();
  opening.setAttribute("data-playing", "");
  const ease = "cubic-bezier(.2,.72,.28,1)";
  intro = [
    ...Array.from(words, (word, index) => word.animate([
      { opacity: 0, transform: "translateY(.52em) scaleY(.78)" },
      { opacity: 1, transform: "translateY(0) scaleY(1)" },
    ], { delay: 490 + index * 375, duration: 520, easing: ease, fill: "both" })),
    ...Array.from(sparks, (spark, index) => spark.animate([
      { opacity: 0, transform: "translateX(-75%) scale(.52) rotate(-38deg)" },
      { opacity: 1, offset: .38 },
      { opacity: 0, transform: "translateX(120%) scale(1.08) rotate(38deg)" },
    ], { delay: index * 270, duration: 1800, easing: "ease-in-out", fill: "both" })),
    opening.querySelector(".opening-sequence").animate([
      { opacity: 1 }, { opacity: 0, transform: "translateY(-12px)" },
    ], { delay: 2730, duration: 400, easing: "ease-in", fill: "both" }),
    mark.animate([
      { opacity: 0, transform: "scale(.24) rotate(-24deg)" },
      { opacity: 1, transform: "scale(1.06) rotate(2deg)", offset: .77 },
      { opacity: 1, transform: "scale(1) rotate(0)" },
    ], { delay: 3020, duration: 1120, easing: ease, fill: "both" }),
    track.animate([{ opacity: 0 }, { opacity: 1 }], {
      delay: 3770, duration: 720, easing: ease, fill: "both",
    }),
    caption.animate([{ opacity: 0 }, { opacity: 1 }], {
      delay: openingDuration - 660, duration: 660, easing: ease, fill: "both",
    }),
    progress.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], {
      duration: openingDuration, fill: "both",
    }),
  ];
  const sequence = intro;
  Promise.all(sequence.map(animation => animation.finished)).then(() => {
    if (intro === sequence) finishOpening();
  }, () => {});
  syncMotion();
}

function setPaused(value) {
  if (paused === value) return;
  paused = value;
  intro.forEach(animation => value ? animation.pause() : animation.play());
  syncMotion();
}

function syncRoute() {
  const hash = location.hash;
  const showOpening = !hash || hash === "#opening";
  if (showOpening === !opening.hidden) return;

  opening.hidden = !showOpening;
  portfolio.hidden = showOpening;

  if (showOpening) {
    window.scrollTo(0, 0);
    drawTrack();
    if (!paused) startOpening();
    else syncMotion();
  } else {
    finishOpening();
    const target = document.getElementById(hash.slice(1));
    if (target && portfolio.contains(target)) {
      target.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }
}

onPress(settings, () => {
  controls.hidden = !controls.hidden;
  settings.setAttribute("aria-expanded", String(!controls.hidden));
}, opening);

onPress(pause, () => setPaused(!paused), opening);
onPress(replay, startOpening, opening);
onPress(skip, finishOpening, opening);
opening.querySelector(".opening-wordmark").addEventListener("click", event => {
  event.preventDefault();
  startOpening();
});
onPress(explore, () => {
  history.pushState(null, "", explore.hash);
  syncRoute();
  const top = document.getElementById("top");
  top.tabIndex = -1;
  top.focus({ preventScroll: true });
}, opening);

reducedMotion.addEventListener("change", event => {
  if (event.matches) {
    paused = true;
    finishOpening();
  }
});

document.addEventListener("visibilitychange", syncMotion);
window.addEventListener("popstate", syncRoute);
window.addEventListener("hashchange", syncRoute);
new ResizeObserver(drawTrack).observe(stage);
syncRoute();
