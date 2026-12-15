// Twin Ponds game logic: two painted panels, one set of hidden
// differences, a countdown, combos, hints and keyboard play.
import { LEVELS, TOTAL_DIFFS } from "./levels.js";
import {
  setSoundEnabled, soundEnabled, playFind, playMiss, playHint,
  playWin, playLose, playTick,
} from "./audio.js";

const $ = (id) => document.getElementById(id);
const els = {
  levelName: $("levelName"), remaining: $("remaining"), found: $("foundCount"),
  timer: $("timer"), timerBar: $("timerBar"), score: $("score"), combo: $("combo"),
  hints: $("hints"), dots: $("progressDots"), status: $("status"),
  overlay: $("overlay"), overlayEyebrow: $("overlayEyebrow"),
  overlayTitle: $("overlayTitle"), overlayText: $("overlayText"),
  overlayStars: $("overlayStars"), overlayPrimary: $("overlayPrimary"),
  overlaySecondary: $("overlaySecondary"), levelNav: $("levelNav"),
};
const panels = [
  { canvas: $("canvasA"), markers: $("markersA"), section: $("panelA") },
  { canvas: $("canvasB"), markers: $("markersB"), section: $("panelB") },
];

const params = new URLSearchParams(location.search);
const shotMode = params.get("shot");

const state = {
  level: 0,
  found: new Set(),
  score: 0,
  combo: 1,
  lastFindAt: 0,
  mistakes: 0,
  hintsLeft: 3,
  hintsUsed: 0,
  secondsLeft: 0,
  running: false,
  paused: false,
  finished: false,
  completed: new Set(),
  reticle: { panel: 0, x: 400, y: 300, visible: false },
  timerId: null,
};

function level() {
  return LEVELS[state.level];
}

function remaining() {
  return level().diffs.length - state.found.size;
}

function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function announce(text) {
  els.status.textContent = text;
}

function paintPanels() {
  panels.forEach((panel, side) => {
    const ctx = panel.canvas.getContext("2d");
    ctx.clearRect(0, 0, 800, 600);
    level().paint(ctx, side);
  });
}

function markerElement(diff, className) {
  const el = document.createElement("div");
  el.className = className;
  el.style.left = `${(diff.x / 800) * 100}%`;
  el.style.top = `${(diff.y / 600) * 100}%`;
  el.style.width = `${((diff.r * 2) / 800) * 100}%`;
  el.style.aspectRatio = "1";
  return el;
}

function renderMarkers() {
  for (const panel of panels) panel.markers.replaceChildren();
  for (const index of state.found) {
    const diff = level().diffs[index];
    for (const panel of panels) panel.markers.append(markerElement(diff, "marker"));
  }
  renderReticle();
}

function renderReticle() {
  document.querySelectorAll(".reticle").forEach((el) => el.remove());
  if (!state.reticle.visible || state.finished) return;
  const el = document.createElement("div");
  el.className = "reticle";
  el.style.left = `${(state.reticle.x / 800) * 100}%`;
  el.style.top = `${(state.reticle.y / 600) * 100}%`;
  panels[state.reticle.panel].markers.append(el);
}

function renderHud() {
  els.levelName.textContent = `${state.level + 1} · ${level().name} — ${level().tagline}`;
  els.remaining.textContent = String(remaining());
  els.found.textContent = `${state.found.size}/${level().diffs.length}`;
  els.timer.textContent = formatTime(state.secondsLeft);
  els.score.textContent = String(state.score);
  els.combo.textContent = `×${state.combo}`;
  els.hints.textContent = String(state.hintsLeft);
  $("hintBtn").disabled = state.hintsLeft <= 0 || state.finished || remaining() === 0;
  const pct = Math.max(0, Math.min(100, (state.secondsLeft / level().seconds) * 100));
  els.timerBar.style.width = `${pct}%`;
  els.timerBar.classList.toggle("low", state.secondsLeft <= 20);
  els.timer.parentElement.classList.toggle("danger", state.secondsLeft <= 20 && state.running);
  els.dots.replaceChildren(...level().diffs.map((_, i) => {
    const dot = document.createElement("span");
    dot.className = state.found.has(i) ? "dot found" : "dot";
    return dot;
  }));
  document.querySelectorAll(".levelBtn").forEach((btn, i) => {
    btn.classList.toggle("active", i === state.level);
    btn.classList.toggle("done", state.completed.has(i));
  });
}

function showOverlay({ eyebrow, title, text, stars = "", primary, secondary }) {
  els.overlayEyebrow.textContent = eyebrow;
  els.overlayTitle.textContent = title;
  els.overlayText.textContent = text;
  els.overlayStars.textContent = stars;
  els.overlayPrimary.textContent = primary;
  els.overlaySecondary.textContent = secondary;
  els.overlay.hidden = false;
}

function hideOverlay() {
  els.overlay.hidden = true;
}

function startLevel(index, keepScore = true) {
  state.level = Math.max(0, Math.min(LEVELS.length - 1, index));
  state.found = new Set();
  state.combo = 1;
  state.mistakes = 0;
  state.hintsLeft = 3;
  state.hintsUsed = 0;
  state.secondsLeft = level().seconds;
  state.running = !shotMode;
  state.paused = false;
  state.finished = false;
  if (!keepScore) state.score = 0;
  $("pauseBtn").textContent = "Pause";
  hideOverlay();
  paintPanels();
  renderMarkers();
  renderHud();
  announce(`${level().name}: find ${level().diffs.length} differences.`);
}

function starsForLevel() {
  let stars = 3;
  if (state.mistakes >= 3 || state.hintsUsed >= 2) stars -= 1;
  if (state.mistakes >= 6 || state.secondsLeft < level().seconds * 0.15) stars -= 1;
  return Math.max(1, stars);
}

function finishLevel(won) {
  state.running = false;
  state.finished = true;
  if (won) {
    state.completed.add(state.level);
    const bonus = Math.ceil(state.secondsLeft) * 5;
    state.score += bonus;
    playWin();
    const last = state.level === LEVELS.length - 1;
    showOverlay({
      eyebrow: last ? "All scenes complete" : "Level complete",
      title: last ? "Master of both ponds" : "Every ripple found",
      text: `${level().name} cleared with ${formatTime(state.secondsLeft)} to spare. ` +
        `Time bonus +${bonus}. Score ${state.score}. ` +
        (last ? `You found all ${TOTAL_DIFFS} differences across six scenes.` : "The next scene hides its differences a little deeper."),
      stars: "★".repeat(starsForLevel()) + "☆".repeat(3 - starsForLevel()),
      primary: last ? "Play again" : "Next scene",
      secondary: "Replay",
    });
    announce("Level complete.");
  } else {
    playLose();
    showOverlay({
      eyebrow: "Time up",
      title: `${remaining()} still hiding`,
      text: `The ${level().name} twin kept ${remaining()} secret${remaining() === 1 ? "" : "s"}. ` +
        "Hints pulse gold on one panel; quick finds build your combo.",
      primary: "Try again",
      secondary: "Next scene",
    });
    announce("Time up.");
  }
  renderHud();
}

function findDifference(index) {
  state.found.add(index);
  const now = performance.now();
  state.combo = now - state.lastFindAt < 8000 ? Math.min(8, state.combo + 1) : 1;
  state.lastFindAt = now;
  const gained = 100 * state.combo;
  state.score += gained;
  playFind(state.combo);
  renderMarkers();
  renderHud();
  announce(`${level().diffs[index].label}. ${remaining()} remaining.`);
  if (remaining() === 0) finishLevel(true);
}

function missAt(panelIndex, x, y) {
  state.mistakes += 1;
  state.combo = 1;
  state.score = Math.max(0, state.score - 25);
  state.secondsLeft = Math.max(0, state.secondsLeft - 5);
  playMiss();
  const el = document.createElement("div");
  el.className = "miss";
  el.textContent = "✕";
  el.style.left = `${(x / 800) * 100}%`;
  el.style.top = `${(y / 600) * 100}%`;
  panels[panelIndex].markers.append(el);
  setTimeout(() => el.remove(), 700);
  panels[panelIndex].section.classList.remove("shake");
  void panels[panelIndex].section.offsetWidth;
  panels[panelIndex].section.classList.add("shake");
  renderHud();
  announce(`Not a difference. Five seconds lost, ${remaining()} remaining.`);
  if (state.secondsLeft <= 0) finishLevel(false);
}

function guess(panelIndex, x, y) {
  if (!state.running || state.paused || state.finished) return;
  let best = -1;
  let bestDist = Infinity;
  level().diffs.forEach((diff, i) => {
    if (state.found.has(i)) return;
    const dist = Math.hypot(x - diff.x, y - diff.y);
    if (dist <= diff.r && dist < bestDist) {
      best = i;
      bestDist = dist;
    }
  });
  if (best >= 0) findDifference(best);
  else missAt(panelIndex, x, y);
}

function useHint() {
  if (!state.running || state.paused || state.finished || state.hintsLeft <= 0) return;
  const hidden = level().diffs
    .map((diff, i) => ({ diff, i }))
    .filter(({ i }) => !state.found.has(i));
  if (!hidden.length) return;
  const pick = hidden[Math.floor(Math.random() * hidden.length)];
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - 50);
  playHint();
  const ring = markerElement(pick.diff, "hintRing");
  panels[1].markers.append(ring);
  setTimeout(() => ring.remove(), 2400);
  renderHud();
  announce("A gold ring pulses on the twin picture.");
}

function togglePause(force) {
  if (state.finished || shotMode) return;
  state.paused = force !== undefined ? force : !state.paused;
  $("pauseBtn").textContent = state.paused ? "Resume" : "Pause";
  if (state.paused) {
    showOverlay({
      eyebrow: "Paused",
      title: "The ponds hold still",
      text: `${remaining()} differences remain in ${level().name}, with ${formatTime(state.secondsLeft)} on the clock.`,
      primary: "Resume",
      secondary: "Restart",
    });
  } else {
    hideOverlay();
  }
}

function buildLevelNav() {
  els.levelNav.replaceChildren(...LEVELS.map((item, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "levelBtn";
    const num = document.createElement("span");
    num.className = "num";
    num.textContent = String(i + 1);
    btn.append(num, document.createTextNode(item.name));
    btn.addEventListener("click", () => startLevel(i));
    return btn;
  }));
}

function bindPanel(panel, index) {
  panel.canvas.addEventListener("pointerdown", (event) => {
    const rect = panel.canvas.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 800;
    const y = ((event.clientY - rect.top) / rect.height) * 600;
    state.reticle = { panel: index, x, y, visible: state.reticle.visible };
    guess(index, x, y);
  });
}

function bindControls() {
  $("hintBtn").addEventListener("click", useHint);
  $("pauseBtn").addEventListener("click", () => togglePause());
  $("restartBtn").addEventListener("click", () => startLevel(state.level));
  $("soundBtn").addEventListener("click", (event) => {
    const next = !soundEnabled();
    setSoundEnabled(next);
    event.currentTarget.textContent = next ? "Sound on" : "Sound off";
    event.currentTarget.setAttribute("aria-pressed", String(next));
  });
  els.overlayPrimary.addEventListener("click", () => {
    if (state.paused) { togglePause(false); return; }
    if (state.finished && remaining() === 0 && state.level === LEVELS.length - 1) {
      state.completed.clear();
      startLevel(0, false);
    } else if (state.finished && remaining() === 0) {
      startLevel(state.level + 1);
    } else {
      startLevel(state.level);
    }
  });
  els.overlaySecondary.addEventListener("click", () => {
    if (state.paused) { togglePause(false); startLevel(state.level); return; }
    if (state.finished && remaining() > 0) startLevel(Math.min(LEVELS.length - 1, state.level + 1));
    else startLevel(state.level);
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && state.running && !state.paused && !state.finished) togglePause(true);
  });
  document.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();
    const step = event.shiftKey ? 42 : 18;
    if (key.startsWith("arrow")) {
      event.preventDefault();
      state.reticle.visible = true;
      if (key === "arrowleft") state.reticle.x -= step;
      if (key === "arrowright") state.reticle.x += step;
      if (key === "arrowup") state.reticle.y -= step;
      if (key === "arrowdown") state.reticle.y += step;
      state.reticle.x = Math.max(12, Math.min(788, state.reticle.x));
      state.reticle.y = Math.max(12, Math.min(588, state.reticle.y));
      renderReticle();
    } else if (key === "tab") {
      event.preventDefault();
      state.reticle.visible = true;
      state.reticle.panel = state.reticle.panel === 0 ? 1 : 0;
      renderReticle();
    } else if (key === "enter" || key === " ") {
      event.preventDefault();
      state.reticle.visible = true;
      guess(state.reticle.panel, state.reticle.x, state.reticle.y);
      renderReticle();
    } else if (key === "h") useHint();
    else if (key === "p" || key === "escape") togglePause();
    else if (key === "m") $("soundBtn").click();
    else if (/^[1-6]$/.test(key)) startLevel(Number(key) - 1);
  });
}

function startClock() {
  let last = performance.now();
  let lastWhole = Math.ceil(state.secondsLeft);
  state.timerId = setInterval(() => {
    const now = performance.now();
    const dt = (now - last) / 1000;
    last = now;
    if (!state.running || state.paused || state.finished) return;
    state.secondsLeft -= dt;
    const whole = Math.ceil(state.secondsLeft);
    if (whole !== lastWhole) {
      lastWhole = whole;
      if (whole <= 10 && whole > 0) playTick();
    }
    if (state.secondsLeft <= 0) {
      state.secondsLeft = 0;
      renderHud();
      finishLevel(false);
      return;
    }
    renderHud();
  }, 200);
}

function applyShotPreset() {
  const presets = {
    cover: { level: 0, found: [0, 2, 6], score: 650, combo: 3, seconds: 104 },
    market: { level: 2, found: [3, 4, 7], score: 1450, combo: 4, seconds: 82 },
    reef: { level: 4, found: [1, 3, 6, 9], score: 2300, combo: 5, seconds: 67 },
    library: { level: 5, found: [1, 4, 8], score: 3100, combo: 4, seconds: 58 },
  };
  const preset = presets[shotMode];
  if (!preset) return;
  startLevel(preset.level, false);
  state.found = new Set(preset.found);
  state.score = preset.score;
  state.combo = preset.combo;
  state.secondsLeft = preset.seconds;
  state.running = false;
  renderMarkers();
  renderHud();
}

buildLevelNav();
panels.forEach(bindPanel);
bindControls();
startLevel(Math.max(0, Math.min(LEVELS.length - 1, Number(params.get("level") || 1) - 1)), false);
applyShotPreset();
startClock();

// Small handle for automated play-testing in a browser console.
window.TwinPonds = { state, startLevel, guess, useHint, LEVELS };
