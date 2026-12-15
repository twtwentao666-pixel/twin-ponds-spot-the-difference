// Tiny WebAudio synth: no audio files, every sound is made here.
let ctx = null;
let enabled = true;

function ensureContext() {
  if (!ctx) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (AudioCtor) ctx = new AudioCtor();
  }
  if (ctx && ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, start, length, type = "sine", gain = 0.16) {
  const audio = ensureContext();
  if (!audio || !enabled) return;
  const osc = audio.createOscillator();
  const amp = audio.createGain();
  const t = audio.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(0.0001, t);
  amp.gain.exponentialRampToValueAtTime(gain, t + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(amp).connect(audio.destination);
  osc.start(t);
  osc.stop(t + length + 0.05);
}

export function setSoundEnabled(value) {
  enabled = value;
  if (enabled) ensureContext();
}

export function soundEnabled() {
  return enabled;
}

export function playFind(combo = 1) {
  const base = 660 + Math.min(combo, 8) * 45;
  tone(base, 0, 0.16, "sine", 0.18);
  tone(base * 1.5, 0.07, 0.22, "sine", 0.16);
  tone(base * 2, 0.14, 0.28, "triangle", 0.1);
}

export function playMiss() {
  tone(180, 0, 0.18, "square", 0.06);
  tone(140, 0.08, 0.22, "square", 0.05);
}

export function playHint() {
  tone(880, 0, 0.14, "triangle", 0.12);
  tone(1174, 0.1, 0.2, "triangle", 0.1);
}

export function playWin() {
  [523, 659, 784, 1046, 1318].forEach((freq, i) => {
    tone(freq, i * 0.11, 0.34, "triangle", 0.15);
  });
}

export function playLose() {
  [392, 330, 262].forEach((freq, i) => tone(freq, i * 0.16, 0.3, "sine", 0.12));
}

export function playTick() {
  tone(1046, 0, 0.07, "sine", 0.07);
}
