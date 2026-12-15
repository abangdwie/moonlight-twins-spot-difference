// Scene registry: the six-picture campaign, easiest hunt first.
import { harborScene } from './scene-harbor.js';
import { marketScene } from './scene-market.js';
import { observatoryScene } from './scene-observatory.js';
import { reefScene } from './scene-reef.js';
import { stationScene } from './scene-station.js';
import { gardenScene } from './scene-garden.js';

export const SCENES = [harborScene, marketScene, observatoryScene, reefScene, stationScene, gardenScene];
export const TOTAL_DIFFERENCES = SCENES.reduce((sum, s) => sum + s.differences.length, 0);
