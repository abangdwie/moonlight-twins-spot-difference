// Sound effects: tiny WebAudio synth chimes, no audio files needed.
let ctx = null;
let muted = false;

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = 'sine', gain = 0.12) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  amp.gain.setValueAtTime(gain, ac.currentTime + start);
  amp.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + start + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(ac.currentTime + start);
  osc.stop(ac.currentTime + start + dur + 0.02);
}

export function playFound(streak = 1) {
  const base = 660 + Math.min(streak, 8) * 45;
  tone(base, 0, 0.16, 'sine', 0.14);
  tone(base * 1.335, 0.07, 0.2, 'sine', 0.12);
  tone(base * 2, 0.14, 0.24, 'triangle', 0.08);
}

export function playWrong() {
  tone(196, 0, 0.18, 'triangle', 0.1);
  tone(147, 0.09, 0.24, 'triangle', 0.09);
}

export function playHint() {
  tone(880, 0, 0.3, 'sine', 0.07);
  tone(1174, 0.12, 0.34, 'sine', 0.06);
}

export function playWin() {
  [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, i * 0.11, 0.34, 'triangle', 0.12));
}

export function playTick() {
  tone(1046, 0, 0.05, 'square', 0.03);
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

export function isMuted() {
  return muted;
}
