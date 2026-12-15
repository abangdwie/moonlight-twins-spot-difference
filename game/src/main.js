// Moonlight Twins — a spot-the-difference campaign of six hand-painted scenes.
// Boot, frame loop, click/keyboard wiring and the screenshot pose hook.
import { createGame, startCampaign, startLevel, guessAt, useHint, tickTimer, currentScene } from './state.js';
import { drawGame, VIEW_W, VIEW_H } from './render.js';
import { viewPoint, picturePoint, buttonAt, moveRing } from './input.js';
import { playFound, playWrong, playHint, playWin, playTick, toggleMute } from './audio.js';
import { applyShotPose } from './shots.js';
import { SCENES } from './scenes.js';

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const ctx = canvas.getContext('2d');
const game = createGame();
let lastFrame = performance.now();
let lastWholeSecond = Math.ceil(game.timeLeft);

function resize() {
  const scale = Math.min(window.innerWidth / VIEW_W, window.innerHeight / VIEW_H);
  canvas.width = Math.round(VIEW_W * scale * window.devicePixelRatio);
  canvas.height = Math.round(VIEW_H * scale * window.devicePixelRatio);
  canvas.style.width = `${Math.round(VIEW_W * scale)}px`;
  canvas.style.height = `${Math.round(VIEW_H * scale)}px`;
  canvas.style.left = `${Math.round((window.innerWidth - VIEW_W * scale) / 2)}px`;
  canvas.style.top = `${Math.round((window.innerHeight - VIEW_H * scale) / 2)}px`;
  canvas.style.position = 'fixed';
}
window.addEventListener('resize', resize);
resize();

// Screenshot poses (?shot=harbor|market|reef|garden) freeze a mid-hunt state.
const params = new URLSearchParams(window.location.search);
const shotName = params.get('shot');
const frozen = shotName ? applyShotPose(game, shotName, performance.now()) : false;
if (frozen) document.title = `Moonlight Twins — ${currentScene(game).title}`;

function announce(text) {
  status.textContent = text;
}

function handleGuess(x, y) {
  if (game.screen !== 'play' || game.paused) return;
  const now = performance.now();
  const { result } = guessAt(game, x, y, now);
  if (result === 'found') {
    playFound(game.streak);
    announce(game.message);
    if (game.screen !== 'play') playWin();
  } else if (result === 'wrong') {
    playWrong();
    announce(game.message);
  }
}

function handleButton(id) {
  const now = performance.now();
  if (id === 'start' || id === 'again') startCampaign(game, now);
  else if (id === 'next') startLevel(game, Math.min(game.levelIndex + 1, SCENES.length - 1), now);
  else if (id === 'retry' || id === 'restart') startLevel(game, game.levelIndex, now);
  else if (id === 'hint') { if (useHint(game, now)) playHint(); }
  else if (id === 'pause') game.paused = !game.paused;
  else if (id === 'mute') toggleMute();
  else if (id.startsWith('level-')) startLevel(game, Number(id.split('-')[1]), now);
  announce(game.message || currentScene(game).title);
}

canvas.addEventListener('pointerdown', (event) => {
  const point = viewPoint(canvas, event);
  const button = buttonAt(game, point);
  if (button) {
    handleButton(button);
    return;
  }
  const picture = picturePoint(point);
  if (picture) {
    game.ring = { x: picture.x, y: picture.y };
    handleGuess(picture.x, picture.y);
  }
});

window.addEventListener('keydown', (event) => {
  const step = event.shiftKey ? 42 : 16;
  if (event.key.startsWith('Arrow')) game.ringVisible = true;
  if (event.key === 'ArrowLeft') moveRing(game, -step, 0);
  else if (event.key === 'ArrowRight') moveRing(game, step, 0);
  else if (event.key === 'ArrowUp') moveRing(game, 0, -step);
  else if (event.key === 'ArrowDown') moveRing(game, 0, step);
  else if (event.key === 'Enter' || event.key === ' ') {
    if (game.screen === 'play') handleGuess(game.ring.x, game.ring.y);
    else if (game.screen === 'title') handleButton('start');
    else if (game.screen === 'level-clear') handleButton('next');
    else if (game.screen === 'time-up') handleButton('retry');
    else if (game.screen === 'campaign-clear') handleButton('again');
  } else if (event.key === 'h' || event.key === 'H') handleButton('hint');
  else if (event.key === 'p' || event.key === 'P') handleButton('pause');
  else if (event.key === 'm' || event.key === 'M') handleButton('mute');
  else return;
  event.preventDefault();
});

function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (!frozen) {
    const expired = tickTimer(game, dt, now);
    const whole = Math.ceil(game.timeLeft);
    if (game.screen === 'play' && whole !== lastWholeSecond && whole <= 10 && whole > 0) playTick();
    lastWholeSecond = whole;
    if (expired) announce(game.message);
  }
  ctx.setTransform(canvas.width / VIEW_W, 0, 0, canvas.height / VIEW_H, 0, 0);
  drawGame(ctx, game, frozen ? 1000 : now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
