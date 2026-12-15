// Input: mouse clicks on either twin, keyboard ring, buttons and shortcuts.
import { LEFT_PANEL, RIGHT_PANEL, PANEL_W, PANEL_H, buttonsFor } from './render.js';

// Converts a pointer event into logical 1280x720 view coordinates.
export function viewPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) / rect.width * 1280,
    y: (event.clientY - rect.top) / rect.height * 720,
  };
}

// Returns picture coordinates when the point lands inside either panel.
export function picturePoint(point) {
  for (const panel of [LEFT_PANEL, RIGHT_PANEL]) {
    const x = point.x - panel.x;
    const y = point.y - panel.y;
    if (x >= 0 && x <= PANEL_W && y >= 0 && y <= PANEL_H) return { x, y };
  }
  return null;
}

export function buttonAt(game, point) {
  const buttons = buttonsFor(game);
  for (let i = buttons.length - 1; i >= 0; i--) {
    const b = buttons[i];
    if (point.x >= b.x && point.x <= b.x + b.w && point.y >= b.y && point.y <= b.y + b.h) return b.id;
  }
  return null;
}

export function moveRing(game, dx, dy) {
  game.ring.x = Math.min(PANEL_W - 10, Math.max(10, game.ring.x + dx));
  game.ring.y = Math.min(PANEL_H - 10, Math.max(10, game.ring.y + dy));
}
