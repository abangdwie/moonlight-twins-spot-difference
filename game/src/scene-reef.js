// Scene 4 — Coral Reef: turtle, treasure chest and a very smug octopus.
import { disc, ellipse, poly, line, seeded, textLabel } from './paint-kit.js';

export const reefScene = {
  id: 'reef',
  title: 'Coral Reef',
  subtitle: 'The tide rearranged the reef while you blinked.',
  seconds: 140,
  differences: [
    { id: 'turtle-shell', x: 150, y: 120, r: 40, label: 'the turtle shell pattern changed' },
    { id: 'chest-open', x: 452, y: 366, r: 40, label: 'the treasure chest opened' },
    { id: 'octopus-hat', x: 330, y: 330, r: 36, label: 'the octopus lost its hat' },
    { id: 'seahorse', x: 512, y: 210, r: 32, label: 'the seahorse swam away' },
    { id: 'starfish-colour', x: 96, y: 392, r: 32, label: 'the starfish changed colour' },
    { id: 'bubble-count', x: 250, y: 108, r: 38, label: 'a stream of bubbles appeared' },
    { id: 'fish-school', x: 420, y: 96, r: 40, label: 'one fish left the school' },
    { id: 'anchor', x: 222, y: 372, r: 34, label: 'the anchor vanished into the sand' },
    { id: 'coral-bloom', x: 56, y: 268, r: 34, label: 'the coral bloomed pink' },
    { id: 'sign-word', x: 318, y: 402, r: 36, label: 'the sunken sign changed its word' },
  ],
  paint(ctx, alt) {
    const water = ctx.createLinearGradient(0, 0, 0, 430);
    water.addColorStop(0, '#3fb6c9');
    water.addColorStop(0.55, '#1d7fa8');
    water.addColorStop(1, '#144a75');
    ctx.fillStyle = water;
    ctx.fillRect(0, 0, 560, 430);
    // sun rays
    for (let i = 0; i < 6; i++) {
      poly(ctx, [[40 + i * 92, 0], [76 + i * 92, 0], [30 + i * 92, 430], [-30 + i * 92, 430]], 'rgba(255,255,220,0.07)');
    }
    // distant reef silhouettes
    poly(ctx, [[0, 430], [0, 300], [90, 262], [180, 330], [260, 430]], 'rgba(16,70,96,0.55)');
    poly(ctx, [[560, 430], [560, 280], [470, 240], [390, 340], [350, 430]], 'rgba(16,70,96,0.55)');
    // sandy floor
    poly(ctx, [[0, 386], [180, 366], [400, 378], [560, 362], [560, 430], [0, 430]], '#e8d29a');
    const rnd = seeded(53);
    for (let i = 0; i < 46; i++) disc(ctx, rnd() * 560, 382 + rnd() * 42, 2, 'rgba(160,130,80,0.5)');
    // turtle
    turtle(ctx, 150, 120, alt.has('turtle-shell'));
    // fish school
    const school = [[382, 74], [414, 60], [446, 78], [398, 104], [432, 112], [466, 100]];
    school.forEach(([x, y], i) => {
      if (alt.has('fish-school') && i === 2) return;
      fishShape(ctx, x, y, 0.85, i % 2 ? '#ffd678' : '#f08c2e');
    });
    fishShape(ctx, 84, 206, 1.1, '#e88ac0');
    fishShape(ctx, 500, 150, 0.9, '#7ac74f');
    if (!alt.has('seahorse')) seahorse(ctx, 512, 210);
    if (alt.has('bubble-count')) bubbleStream(ctx, 250, 150);
    bubbleStream(ctx, 96, 330, 5);
    // coral gardens
    coralBranch(ctx, 56, 340, alt.has('coral-bloom') ? '#e88ac0' : '#e4572e', 1.15);
    coralBranch(ctx, 112, 368, '#b48ce8', 0.85);
    coralBranch(ctx, 498, 352, '#e4572e', 1.0);
    seaweed(ctx, 168, 392, 86);
    seaweed(ctx, 392, 398, 70);
    seaweed(ctx, 532, 400, 96);
    anemone(ctx, 150, 392, '#e88ac0');
    anemone(ctx, 428, 402, '#7ac7ff');
    // octopus with hat
    octopus(ctx, 330, 330, !alt.has('octopus-hat'));
    // anchor
    if (!alt.has('anchor')) {
      ctx.strokeStyle = '#3c4454';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      line(ctx, 222, 330, 222, 398, '#3c4454', 7);
      line(ctx, 198, 346, 246, 346, '#3c4454', 6);
      ctx.beginPath();
      ctx.arc(222, 380, 30, Math.PI * 0.15, Math.PI * 0.85);
      ctx.stroke();
      poly(ctx, [[190, 366], [204, 392], [182, 392]], '#3c4454');
      poly(ctx, [[254, 366], [240, 392], [262, 392]], '#3c4454');
      ctx.beginPath(); ctx.arc(222, 322, 9, 0, Math.PI * 2); ctx.stroke();
    }
    // treasure chest
    chest(ctx, 452, 392, alt.has('chest-open'));
    // starfish
    starfish(ctx, 96, 392, 24, alt.has('starfish-colour') ? '#5fb3cc' : '#f08c2e');
    starfish(ctx, 272, 410, 15, '#e88ac0');
    // sunken sign
    line(ctx, 318, 424, 318, 388, '#5f4028', 6);
    ctx.fillStyle = '#7a5236';
    ctx.fillRect(272, 388, 92, 28);
    ctx.strokeStyle = '#4a3226';
    ctx.lineWidth = 2;
    ctx.strokeRect(272, 388, 92, 28);
    textLabel(ctx, alt.has('sign-word') ? 'NO SWIM' : 'REEF RD', 318, 403, 15, '#ffe9b0');
    // shells
    shellShape(ctx, 196, 414, '#f2c4ce');
    shellShape(ctx, 520, 414, '#f7e3ae');
  },
};

function turtle(ctx, x, y, altShell) {
  ellipse(ctx, x - 52, y + 16, 20, 9, '#3f9c6e', 0.6);
  ellipse(ctx, x + 44, y + 22, 20, 9, '#3f9c6e', -0.5);
  ellipse(ctx, x, y, 58, 36, altShell ? '#7a5a2e' : '#2e7d4f');
  ellipse(ctx, x, y - 4, 46, 27, altShell ? '#a87c3f' : '#3f9c6e');
  const spots = [[-26, -12], [0, -18], [26, -12], [-14, 6], [14, 6], [0, -2]];
  for (const [dx, dy] of spots) {
    ctx.beginPath();
    ctx.arc(x + dx, y + dy, 10, 0, Math.PI * 2);
    ctx.strokeStyle = altShell ? '#7a5a2e' : '#256b42';
    ctx.lineWidth = 3;
    ctx.stroke();
  }
  disc(ctx, x + 68, y - 8, 15, '#57b57e');
  disc(ctx, x + 73, y - 12, 2.6, '#10241a');
  ctx.strokeStyle = '#10241a';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x + 72, y - 2, 6, 0.2, 1.6); ctx.stroke();
  ellipse(ctx, x + 30, y - 34, 18, 8, '#3f9c6e', -0.7);
}

function fishShape(ctx, x, y, s, color) {
  ellipse(ctx, x, y, 17 * s, 9 * s, color);
  poly(ctx, [[x - 15 * s, y], [x - 28 * s, y - 10 * s], [x - 28 * s, y + 10 * s]], color);
  disc(ctx, x + 9 * s, y - 2 * s, 2.2 * s, '#10241a');
  ctx.strokeStyle = 'rgba(16,36,26,0.4)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x + 2 * s, y, 7 * s, -1, 1); ctx.stroke();
}

function seahorse(ctx, x, y) {
  ctx.strokeStyle = '#f7c873';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y - 30);
  ctx.bezierCurveTo(x + 16, y - 12, x - 10, y + 4, x + 4, y + 22);
  ctx.bezierCurveTo(x + 14, y + 34, x - 4, y + 40, x - 8, y + 30);
  ctx.stroke();
  disc(ctx, x + 2, y - 34, 9, '#f7c873');
  line(ctx, x + 8, y - 32, x + 22, y - 28, '#f7c873', 5);
  disc(ctx, x + 4, y - 37, 2, '#10241a');
  poly(ctx, [[x - 6, y - 18], [x - 24, y - 26], [x - 12, y - 4]], 'rgba(247,200,115,0.7)');
}

function bubbleStream(ctx, x, yBase, count = 7) {
  for (let i = 0; i < count; i++) {
    const y = yBase - i * 17;
    const bx = x + Math.sin(i * 1.4) * 9;
    ctx.beginPath();
    ctx.arc(bx, y, 4 + (i % 3) * 2, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    disc(ctx, bx - 2, y - 2, 1.4, 'rgba(255,255,255,0.9)');
  }
}

function coralBranch(ctx, x, y, color, s) {
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  const branch = (bx, by, angle, len, w) => {
    if (len < 12) { disc(ctx, bx, by, 4.5 * s, color); return; }
    const nx = bx + Math.sin(angle) * len;
    const ny = by - Math.cos(angle) * len;
    line(ctx, bx, by, nx, ny, color, w);
    branch(nx, ny, angle - 0.42, len * 0.72, w * 0.75);
    branch(nx, ny, angle + 0.38, len * 0.76, w * 0.75);
  };
  branch(x, y, 0, 44 * s, 9 * s);
}

function seaweed(ctx, x, y, h) {
  ctx.strokeStyle = '#2e9c6e';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.bezierCurveTo(x - 14, y - h * 0.35, x + 14, y - h * 0.65, x - 4, y - h);
  ctx.stroke();
  ctx.strokeStyle = '#3fb57e';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x + 14, y);
  ctx.bezierCurveTo(x + 26, y - h * 0.3, x + 2, y - h * 0.6, x + 16, y - h * 0.82);
  ctx.stroke();
}

function anemone(ctx, x, y, color) {
  for (let i = -3; i <= 3; i++) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + i * 5, y);
    ctx.quadraticCurveTo(x + i * 8, y - 16, x + i * 10, y - 24);
    ctx.stroke();
    disc(ctx, x + i * 10, y - 25, 3.4, color);
  }
}

function octopus(ctx, x, y, hat) {
  ctx.strokeStyle = '#b45a8c';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(x + i * 11, y + 22);
    ctx.bezierCurveTo(x + i * 16, y + 40, x + i * 22, y + 34, x + i * 24, y + 48);
    ctx.stroke();
  }
  ellipse(ctx, x, y, 38, 34, '#c96a9c');
  disc(ctx, x - 13, y - 4, 6, '#ffffff');
  disc(ctx, x + 13, y - 4, 6, '#ffffff');
  disc(ctx, x - 13, y - 4, 3, '#241021');
  disc(ctx, x + 13, y - 4, 3, '#241021');
  ctx.strokeStyle = '#7a2f56';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x, y + 8, 10, 0.3, Math.PI - 0.3); ctx.stroke();
  disc(ctx, x - 24, y + 8, 6, 'rgba(232,138,192,0.8)');
  disc(ctx, x + 24, y + 8, 6, 'rgba(232,138,192,0.8)');
  if (hat) {
    ctx.fillStyle = '#241d33';
    ctx.fillRect(x - 17, y - 58, 34, 28);
    ellipse(ctx, x, y - 30, 30, 7, '#241d33');
    ctx.fillStyle = '#c44b4b';
    ctx.fillRect(x - 17, y - 38, 34, 8);
  }
}

function chest(ctx, x, y, open) {
  if (open) {
    const g = ctx.createRadialGradient(x, y - 34, 4, x, y - 34, 70);
    g.addColorStop(0, 'rgba(255,220,120,0.8)');
    g.addColorStop(1, 'rgba(255,220,120,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y - 34, 70, 0, Math.PI * 2); ctx.fill();
    for (let i = 0; i < 9; i++) disc(ctx, x - 34 + i * 9, y - 38 - (i % 3) * 6, 6, '#ffd678');
    ctx.save();
    ctx.translate(x - 42, y - 34);
    ctx.rotate(-0.85);
    ctx.fillStyle = '#7a4a32';
    ctx.fillRect(0, -20, 84, 20);
    ctx.fillStyle = '#c9a86a';
    ctx.fillRect(36, -20, 12, 20);
    ctx.restore();
  } else {
    ctx.beginPath();
    ctx.arc(x, y - 30, 42, Math.PI, 0);
    ctx.fillStyle = '#8a5a3a';
    ctx.fill();
    ctx.fillStyle = '#c9a86a';
    ctx.fillRect(x - 6, y - 72, 12, 42);
  }
  ctx.fillStyle = '#7a4a32';
  ctx.fillRect(x - 44, y - 34, 88, 36);
  ctx.strokeStyle = '#4a2c1c';
  ctx.lineWidth = 3;
  ctx.strokeRect(x - 44, y - 34, 88, 36);
  ctx.fillStyle = '#c9a86a';
  ctx.fillRect(x - 44, y - 34, 88, 8);
  ctx.fillRect(x - 8, y - 34, 16, 36);
  disc(ctx, x, y - 14, 7, '#ffd678');
  disc(ctx, x, y - 14, 3, '#4a2c1c');
}

function starfish(ctx, x, y, r, color) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5;
    const rad = i % 2 ? r * 0.52 : r;
    pts.push([x + Math.cos(a) * rad, y + Math.sin(a) * rad]);
  }
  poly(ctx, pts, color);
  disc(ctx, x, y, 3.4, 'rgba(255,255,255,0.65)');
}

function shellShape(ctx, x, y, color) {
  ctx.beginPath();
  ctx.arc(x, y, 14, Math.PI, 0);
  ctx.fillStyle = color;
  ctx.fill();
  for (let i = -2; i <= 2; i++) line(ctx, x, y, x + i * 6, y - 13, 'rgba(140,90,90,0.5)', 2);
}
