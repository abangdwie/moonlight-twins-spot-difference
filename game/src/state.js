// Game state: campaign progress, timer, score, streaks and hint economy.
import { SCENES } from './scenes.js';

export function createGame() {
  return {
    screen: 'title', // title | play | level-clear | campaign-clear | time-up
    levelIndex: 0,
    found: new Set(),
    mistakes: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    hintsLeft: 3,
    hintTarget: null,
    hintUntil: 0,
    timeLeft: SCENES[0].seconds,
    elapsed: 0,
    lastFindAt: 0,
    message: '',
    messageUntil: 0,
    shakeUntil: 0,
    wrongMark: null,
    ring: { x: 280, y: 215 },
    ringVisible: false,
    completedLevels: [],
    totalFound: 0,
    paused: false,
  };
}

export function currentScene(game) {
  return SCENES[game.levelIndex];
}

export function remainingCount(game) {
  return currentScene(game).differences.length - game.found.size;
}

export function startLevel(game, index, now) {
  game.levelIndex = index;
  game.found = new Set();
  game.mistakes = 0;
  game.streak = 0;
  game.hintsLeft = 3;
  game.hintTarget = null;
  game.timeLeft = currentScene(game).seconds;
  game.elapsed = 0;
  game.lastFindAt = now;
  game.screen = 'play';
  game.paused = false;
  game.message = currentScene(game).subtitle;
  game.messageUntil = now + 4200;
}

export function startCampaign(game, now) {
  game.score = 0;
  game.totalFound = 0;
  game.completedLevels = [];
  game.bestStreak = 0;
  startLevel(game, 0, now);
}

// Returns 'found' | 'already' | 'wrong' for a click in picture coordinates.
export function guessAt(game, x, y, now) {
  const scene = currentScene(game);
  let nearest = null;
  let nearestDist = Infinity;
  for (const diff of scene.differences) {
    const d = Math.hypot(x - diff.x, y - diff.y);
    if (d < nearestDist) {
      nearestDist = d;
      nearest = diff;
    }
  }
  if (nearest && nearestDist <= nearest.r + 14) {
    if (game.found.has(nearest.id)) return { result: 'already', diff: nearest };
    game.found.add(nearest.id);
    game.totalFound += 1;
    const quick = now - game.lastFindAt < 9000;
    game.streak = quick ? game.streak + 1 : 1;
    game.bestStreak = Math.max(game.bestStreak, game.streak);
    game.lastFindAt = now;
    const points = 100 + (game.streak - 1) * 25;
    game.score += points;
    if (game.hintTarget && game.hintTarget.id === nearest.id) game.hintTarget = null;
    game.message = `Found: ${nearest.label}  (+${points})`;
    game.messageUntil = now + 3400;
    if (game.found.size === scene.differences.length) {
      const bonus = Math.round(game.timeLeft) * 5;
      game.score += bonus;
      game.completedLevels.push(game.levelIndex);
      game.screen = game.levelIndex === SCENES.length - 1 ? 'campaign-clear' : 'level-clear';
      game.message = `Picture complete! Time bonus +${bonus}`;
      game.messageUntil = now + 6000;
    }
    return { result: 'found', diff: nearest, points };
  }
  game.mistakes += 1;
  game.streak = 0;
  game.timeLeft = Math.max(0, game.timeLeft - 5);
  game.shakeUntil = now + 320;
  game.wrongMark = { x, y, until: now + 700 };
  game.message = 'Not a difference — 5 seconds lost.';
  game.messageUntil = now + 2400;
  return { result: 'wrong', diff: null };
}

export function useHint(game, now) {
  if (game.hintsLeft <= 0 || game.screen !== 'play') return null;
  const missing = currentScene(game).differences.filter((d) => !game.found.has(d.id));
  if (!missing.length) return null;
  game.hintsLeft -= 1;
  game.score = Math.max(0, game.score - 40);
  game.hintTarget = missing[Math.floor(Math.random() * missing.length)];
  game.hintUntil = now + 2600;
  game.message = 'Hint: follow the pulsing ring (−40 points).';
  game.messageUntil = now + 3000;
  return game.hintTarget;
}

export function tickTimer(game, dtSeconds, now) {
  if (game.screen !== 'play' || game.paused) return false;
  game.timeLeft -= dtSeconds;
  game.elapsed += dtSeconds;
  if (game.timeLeft <= 0) {
    game.timeLeft = 0;
    game.screen = 'time-up';
    game.message = 'Time up — the twins keep their secrets. Try again!';
    game.messageUntil = now + 6000;
    return true;
  }
  return false;
}

export function formatClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function starRating(game) {
  const scene = currentScene(game);
  const ratio = game.found.size / scene.differences.length;
  if (ratio >= 1 && game.mistakes <= 2) return 3;
  if (ratio >= 1 && game.mistakes <= 5) return 2;
  if (ratio >= 0.6) return 1;
  return 0;
}
