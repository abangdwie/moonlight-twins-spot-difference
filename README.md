# Moonlight Twins — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/abangdwie/moonlight-twins-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/abangdwie/moonlight-twins-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

A six-picture spot-the-difference campaign painted entirely in code:
Harbor at Dawn, Night Market, Mountain Observatory, Coral Reef,
Autumn Station and a Garden Tea Party. Each twin picture hides ten
differences — a flag that changed colour, a cat that wandered off,
a clock that jumped an hour.

Click a difference in either picture (or move the ring with the arrow
keys and press Enter). Found differences get a green ring and check,
the counter shows how many remain, wrong clicks cost 5 seconds,
hints pulse around a missing difference for 40 points, and quick
finds build a scoring streak. Beat the clock across all six scenes.

## Play locally

```sh
node serve.ts
# open http://localhost:8080
```

No build step, no network requests, no assets: every scene is vector
painting code under `game/src/`, one file per scene.

## Source map

- `game/src/paint-kit.js` — shared vector-brush primitives
- `game/src/scene-harbor.js` … `scene-garden.js` — one painter + its
  ten differences per picture
- `game/src/scenes.js` — the six-picture campaign registry
- `game/src/state.js` — timer, score, streaks, hints, guess logic
- `game/src/render.js` — twin panels, markers, counter, HUD, buttons
- `game/src/input.js` — mouse panels, keyboard ring, button hits
- `game/src/audio.js` — WebAudio synth chimes
- `game/src/shots.js` — deterministic mid-hunt screenshot poses
- `game/src/main.js` — boot and frame loop
