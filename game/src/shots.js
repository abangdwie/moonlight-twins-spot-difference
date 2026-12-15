// Screenshot poses: deterministic mid-hunt states for the entry screenshots.
// Each pose shows found markers, several differences still unfound and the
// remaining counter — exactly what a player sees halfway through a picture.
import { SCENES } from './scenes.js';

const POSES = {
  harbor: { level: 0, found: 5, score: 640, streak: 3, mistakes: 1, timeLeft: 96, hintsLeft: 2 },
  market: { level: 1, found: 4, score: 1180, streak: 2, mistakes: 2, timeLeft: 88, hintsLeft: 3 },
  observatory: { level: 2, found: 5, score: 1620, streak: 3, mistakes: 1, timeLeft: 82, hintsLeft: 2 },
  reef: { level: 3, found: 6, score: 2140, streak: 4, mistakes: 1, timeLeft: 74, hintsLeft: 1 },
  station: { level: 4, found: 5, score: 2760, streak: 2, mistakes: 2, timeLeft: 69, hintsLeft: 2 },
  garden: { level: 5, found: 5, score: 3380, streak: 3, mistakes: 2, timeLeft: 63, hintsLeft: 2, hintIndex: 8 },
};

export function applyShotPose(game, name, now) {
  const pose = POSES[name];
  if (!pose) return false;
  const scene = SCENES[pose.level];
  game.screen = 'play';
  game.levelIndex = pose.level;
  game.found = new Set(scene.differences.slice(0, pose.found).map((d) => d.id));
  game.score = pose.score;
  game.streak = pose.streak;
  game.bestStreak = pose.streak;
  game.mistakes = pose.mistakes;
  game.timeLeft = pose.timeLeft;
  game.hintsLeft = pose.hintsLeft;
  game.totalFound = pose.found + pose.level * 10;
  game.completedLevels = Array.from({ length: pose.level }, (_, i) => i);
  game.message = `Found: ${scene.differences[pose.found - 1].label}  (+125)`;
  game.messageUntil = now + 60000;
  if (pose.hintIndex !== undefined) {
    game.hintTarget = scene.differences[pose.hintIndex];
    game.hintUntil = now + 60000;
    game.message = 'Hint: follow the pulsing ring (−40 points).';
  }
  game.ring = { x: 280, y: 215 };
  return true;
}
