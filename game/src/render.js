// Rendering: twin panels, found markers, remaining counter, HUD and buttons.
import { SCENES } from './scenes.js';
import { currentScene, remainingCount, formatClock, starRating } from './state.js';
import { isMuted } from './audio.js';

export const VIEW_W = 1280;
export const VIEW_H = 720;
export const PANEL_W = 560;
export const PANEL_H = 430;
export const LEFT_PANEL = { x: 36, y: 116 };
export const RIGHT_PANEL = { x: 684, y: 116 };

const INK = '#f6efdd';
const GOLD = '#ffd678';
const PANEL_BG = '#1d1830';

export function buttonsFor(game) {
  const buttons = [];
  if (game.screen === 'title') {
    buttons.push({ id: 'start', x: 490, y: 560, w: 300, h: 58, label: '▶  Start the hunt' });
  }
  if (game.screen === 'play') {
    buttons.push({ id: 'hint', x: 36, y: 632, w: 190, h: 52, label: `💡 Hint (${game.hintsLeft} left)` });
    buttons.push({ id: 'pause', x: 242, y: 632, w: 150, h: 52, label: game.paused ? '▶ Resume' : '⏸ Pause' });
    buttons.push({ id: 'restart', x: 408, y: 632, w: 170, h: 52, label: '↻ Restart picture' });
    buttons.push({ id: 'mute', x: 594, y: 632, w: 140, h: 52, label: isMuted() ? '🔇 Sound off' : '🔊 Sound on' });
  }
  if (game.screen === 'level-clear') {
    buttons.push({ id: 'next', x: 490, y: 560, w: 300, h: 58, label: 'Next picture  ▶' });
  }
  if (game.screen === 'time-up') {
    buttons.push({ id: 'retry', x: 490, y: 560, w: 300, h: 58, label: '↻  Try this picture again' });
  }
  if (game.screen === 'campaign-clear') {
    buttons.push({ id: 'again', x: 490, y: 560, w: 300, h: 58, label: '↻  Play the campaign again' });
  }
  SCENES.forEach((scene, i) => {
    buttons.push({ id: `level-${i}`, x: 880 + i * 62, y: 632, w: 52, h: 52, label: String(i + 1), levelDot: true });
  });
  return buttons;
}

export function drawGame(ctx, game, now) {
  const scene = currentScene(game);
  const shake = now < game.shakeUntil ? Math.sin(now / 18) * 5 : 0;
  drawBackdrop(ctx);
  drawHeader(ctx, game, scene);
  drawPanel(ctx, game, scene, LEFT_PANEL, false, shake, now);
  drawPanel(ctx, game, scene, RIGHT_PANEL, true, shake, now);
  drawVersusBadge(ctx, game);
  drawFooter(ctx, game, scene, now);
  if (game.screen === 'title') drawTitleOverlay(ctx, game);
  if (game.screen === 'level-clear' || game.screen === 'campaign-clear' || game.screen === 'time-up') {
    drawEndOverlay(ctx, game, scene);
  }
  if (game.paused && game.screen === 'play') drawPausedOverlay(ctx);
}

function drawBackdrop(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, VIEW_H);
  g.addColorStop(0, '#241b3d');
  g.addColorStop(0.55, '#191331');
  g.addColorStop(1, '#120e24');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  ctx.fillStyle = 'rgba(255,246,216,0.5)';
  for (let i = 0; i < 70; i++) {
    const x = (i * 173) % VIEW_W;
    const y = (i * 97) % 110;
    ctx.beginPath();
    ctx.arc(x, y, i % 5 === 0 ? 1.8 : 1, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawHeader(ctx, game, scene) {
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillStyle = GOLD;
  ctx.font = '700 34px Georgia, serif';
  ctx.fillText('☾ Moonlight Twins', 36, 38);
  ctx.fillStyle = INK;
  ctx.font = '600 19px Georgia, serif';
  ctx.fillText(`Picture ${game.levelIndex + 1} of ${SCENES.length} — ${scene.title}`, 38, 76);
  ctx.fillStyle = 'rgba(246,239,221,0.72)';
  ctx.font = 'italic 16px Georgia, serif';
  ctx.fillText(scene.subtitle, 38, 100);

  // Remaining counter: the number the whole hunt revolves around.
  const left = remainingCount(game);
  pill(ctx, 470, 20, 340, 64, left === 0 ? '#2e7d4f' : '#8c2f4a');
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 33px Georgia, serif';
  ctx.fillText(left === 0 ? 'ALL FOUND ✓' : `${left} LEFT TO FIND`, 640, 54);
  ctx.font = '600 15px Georgia, serif';
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.fillText(`${game.found.size} of ${scene.differences.length} differences found`, 640, 96);

  ctx.textAlign = 'right';
  const urgent = game.timeLeft <= 20 && game.screen === 'play';
  ctx.fillStyle = urgent ? '#ff8a7a' : GOLD;
  ctx.font = '800 36px Georgia, serif';
  ctx.fillText(`⏱ ${formatClock(game.timeLeft)}`, 1244, 38);
  ctx.fillStyle = INK;
  ctx.font = '700 20px Georgia, serif';
  ctx.fillText(`Score ${game.score}`, 1244, 74);
  ctx.font = '600 16px Georgia, serif';
  ctx.fillStyle = 'rgba(246,239,221,0.78)';
  ctx.fillText(`Streak ×${Math.max(game.streak, 1)}   ·   Mistakes ${game.mistakes}`, 1244, 98);
}

function drawPanel(ctx, game, scene, panel, isRight, shake, now) {
  ctx.save();
  ctx.translate(panel.x + shake, panel.y);
  ctx.shadowColor = 'rgba(0,0,0,0.55)';
  ctx.shadowBlur = 22;
  ctx.shadowOffsetY = 8;
  ctx.fillStyle = PANEL_BG;
  ctx.beginPath();
  ctx.roundRect(-8, -8, PANEL_W + 16, PANEL_H + 16, 18);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(0, 0, PANEL_W, PANEL_H, 12);
  ctx.clip();
  scene.paint(ctx, isRight ? new Set(scene.differences.map((d) => d.id)) : new Set());
  drawMarkers(ctx, game, scene, now);
  if (game.wrongMark && now < game.wrongMark.until) drawWrongMark(ctx, game.wrongMark);
  if (game.screen === 'play' && game.ringVisible) drawKeyboardRing(ctx, game, now);
  ctx.restore();
  ctx.strokeStyle = isRight ? GOLD : 'rgba(246,239,221,0.65)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(0, 0, PANEL_W, PANEL_H, 12);
  ctx.stroke();
  ctx.fillStyle = 'rgba(18,14,36,0.72)';
  ctx.beginPath();
  ctx.roundRect(10, 10, isRight ? 92 : 132, 30, 15);
  ctx.fill();
  ctx.fillStyle = isRight ? GOLD : INK;
  ctx.font = '700 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(isRight ? 'THE TWIN' : 'THE ORIGINAL', isRight ? 56 : 76, 26);
  ctx.restore();
}

function drawMarkers(ctx, game, scene, now) {
  for (const diff of scene.differences) {
    if (!game.found.has(diff.id)) continue;
    const pulse = 1 + Math.sin(now / 260) * 0.05;
    ctx.strokeStyle = '#7be495';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, (diff.r + 8) * pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(20,40,24,0.85)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, (diff.r + 13) * pulse, 0, Math.PI * 2);
    ctx.stroke();
    const bx = diff.x + (diff.r + 8) * 0.72;
    const by = diff.y - (diff.r + 8) * 0.72;
    ctx.fillStyle = '#2e7d4f';
    ctx.beginPath();
    ctx.arc(bx, by, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(bx - 6, by);
    ctx.lineTo(bx - 1.5, by + 5);
    ctx.lineTo(bx + 7, by - 6);
    ctx.stroke();
  }
  if (game.hintTarget && now < game.hintUntil && !game.found.has(game.hintTarget.id)) {
    const t = game.hintTarget;
    const wave = (now % 700) / 700;
    ctx.strokeStyle = `rgba(255,214,120,${1 - wave})`;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(t.x, t.y, 22 + wave * 46, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 3;
    ctx.setLineDash([8, 7]);
    ctx.beginPath();
    ctx.arc(t.x, t.y, t.r + 16, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }
}

function drawWrongMark(ctx, mark) {
  ctx.strokeStyle = '#ff6b5e';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(mark.x - 14, mark.y - 14);
  ctx.lineTo(mark.x + 14, mark.y + 14);
  ctx.moveTo(mark.x + 14, mark.y - 14);
  ctx.lineTo(mark.x - 14, mark.y + 14);
  ctx.stroke();
  ctx.fillStyle = '#ff6b5e';
  ctx.font = '800 24px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('−5s', mark.x, mark.y - 34);
}

function drawKeyboardRing(ctx, game, now) {
  ctx.strokeStyle = `rgba(255,214,120,${0.55 + Math.sin(now / 300) * 0.25})`;
  ctx.lineWidth = 3;
  ctx.setLineDash([7, 6]);
  ctx.beginPath();
  ctx.arc(game.ring.x, game.ring.y, 26, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
}

function drawVersusBadge(ctx, game) {
  ctx.fillStyle = '#8c2f4a';
  ctx.beginPath();
  ctx.arc(640, 331, 30, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 21px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('VS', 640, 332);
}

function drawFooter(ctx, game, scene, now) {
  // Found checklist pips
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = INK;
  ctx.font = '700 17px Georgia, serif';
  ctx.fillText('Differences:', 36, 578);
  scene.differences.forEach((diff, i) => {
    const x = 168 + i * 44;
    const found = game.found.has(diff.id);
    ctx.fillStyle = found ? '#2e7d4f' : 'rgba(246,239,221,0.16)';
    ctx.beginPath();
    ctx.arc(x, 578, 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = found ? '#7be495' : 'rgba(246,239,221,0.45)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = found ? '#ffffff' : 'rgba(246,239,221,0.65)';
    ctx.font = '700 16px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(found ? '✓' : '?', x, 579);
    ctx.textAlign = 'left';
  });
  ctx.fillStyle = 'rgba(246,239,221,0.78)';
  ctx.font = '600 16px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText('Click either picture · Arrow keys + Enter · H = hint · P = pause', 1244, 578);
  ctx.textAlign = 'left';
  if (game.message && now < game.messageUntil) {
    ctx.fillStyle = GOLD;
    ctx.font = 'italic 700 20px Georgia, serif';
    ctx.fillText(game.message, 36, 612);
  }
  for (const button of buttonsFor(game)) drawButton(ctx, button, game);
  ctx.fillStyle = 'rgba(246,239,221,0.65)';
  ctx.font = '600 15px Georgia, serif';
  ctx.fillText('Pictures:', 800, 658);
}

function drawButton(ctx, button, game) {
  const active = button.levelDot && Number(button.id.split('-')[1]) === game.levelIndex;
  const done = button.levelDot && game.completedLevels.includes(Number(button.id.split('-')[1]));
  ctx.fillStyle = active ? '#8c2f4a' : done ? '#2e7d4f' : '#2c2450';
  ctx.beginPath();
  ctx.roundRect(button.x, button.y, button.w, button.h, 14);
  ctx.fill();
  ctx.strokeStyle = active ? GOLD : 'rgba(246,239,221,0.4)';
  ctx.lineWidth = active ? 3 : 2;
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.font = `700 ${button.levelDot ? 21 : 19}px Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(done && !active ? '✓' : button.label, button.x + button.w / 2, button.y + button.h / 2 + 1);
}

function pill(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, h / 2);
  ctx.fill();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 2.6;
  ctx.stroke();
}

function overlayCard(ctx, title, lines) {
  ctx.fillStyle = 'rgba(12,9,26,0.62)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  ctx.fillStyle = '#241b3d';
  ctx.beginPath();
  ctx.roundRect(340, 196, 600, 330, 24);
  ctx.fill();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = GOLD;
  ctx.font = '800 44px Georgia, serif';
  ctx.fillText(title, 640, 258);
  ctx.fillStyle = INK;
  ctx.font = '600 20px Georgia, serif';
  lines.forEach((line, i) => ctx.fillText(line, 640, 322 + i * 34));
}

function drawTitleOverlay(ctx, game) {
  overlayCard(ctx, '☾ Moonlight Twins', [
    'Two pictures. Ten sneaky differences in each.',
    'Click a difference in either picture to mark it.',
    'Wrong clicks cost 5 seconds. Hints cost 40 points.',
    'Six pictures: harbor, market, observatory, reef,',
    'station and a garden tea party. Good hunting!',
  ]);
  for (const button of buttonsFor(game)) if (button.id === 'start') drawButton(ctx, button, game);
}

function drawEndOverlay(ctx, game, scene) {
  const stars = '★'.repeat(starRating(game)) + '☆'.repeat(3 - starRating(game));
  if (game.screen === 'campaign-clear') {
    overlayCard(ctx, '🏆 Campaign complete!', [
      `All six pictures solved — ${game.totalFound} differences found.`,
      `Final score ${game.score} · Best streak ×${game.bestStreak}`,
      stars,
      'The twins bow to the sharpest eyes in town.',
    ]);
  } else if (game.screen === 'level-clear') {
    overlayCard(ctx, '✓ Picture complete!', [
      `${scene.title} solved with ${formatClock(game.timeLeft)} to spare.`,
      `Score ${game.score} · Mistakes ${game.mistakes} · ${stars}`,
      `Next: ${SCENES[game.levelIndex + 1].title}`,
    ]);
  } else {
    overlayCard(ctx, '⏱ Time up!', [
      `${game.found.size} of ${scene.differences.length} differences found in ${scene.title}.`,
      'The unfound ones are ringed in red — study them,',
      'then try the picture again.',
    ]);
    drawMissedRings(ctx, game, scene);
  }
  for (const button of buttonsFor(game)) {
    if (['next', 'retry', 'again'].includes(button.id)) drawButton(ctx, button, game);
  }
}

function drawMissedRings(ctx, game, scene) {
  for (const panel of [LEFT_PANEL, RIGHT_PANEL]) {
    ctx.save();
    ctx.translate(panel.x, panel.y);
    for (const diff of scene.differences) {
      if (game.found.has(diff.id)) continue;
      ctx.strokeStyle = '#ff6b5e';
      ctx.lineWidth = 4;
      ctx.setLineDash([9, 7]);
      ctx.beginPath();
      ctx.arc(diff.x, diff.y, diff.r + 10, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();
  }
}

function drawPausedOverlay(ctx) {
  ctx.fillStyle = 'rgba(12,9,26,0.55)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  ctx.fillStyle = GOLD;
  ctx.font = '800 52px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('⏸ Paused', 640, 340);
  ctx.fillStyle = INK;
  ctx.font = '600 20px Georgia, serif';
  ctx.fillText('Press P or Resume to keep hunting.', 640, 392);
}
