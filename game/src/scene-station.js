// Scene 5 — Autumn Station: steam train, clock tower and falling leaves.
import { skyGradient, disc, ellipse, poly, line, cloud, roundTree, lampPost, textLabel, seeded, catSilhouette } from './paint-kit.js';

export const stationScene = {
  id: 'station',
  title: 'Autumn Station',
  subtitle: 'The 5:10 train left ten clues on the platform.',
  seconds: 130,
  differences: [
    { id: 'clock-time', x: 470, y: 152, r: 36, label: 'the station clock jumped an hour' },
    { id: 'train-number', x: 196, y: 286, r: 36, label: 'the engine number changed' },
    { id: 'steam-puff', x: 128, y: 176, r: 40, label: 'a steam puff drifted away' },
    { id: 'suitcase', x: 340, y: 386, r: 34, label: 'a suitcase vanished from the platform' },
    { id: 'sign-word', x: 318, y: 196, r: 42, label: 'the station sign changed its name' },
    { id: 'cat-bench', x: 452, y: 386, r: 32, label: 'the platform cat left its bench' },
    { id: 'window-passenger', x: 286, y: 272, r: 30, label: 'a passenger left the window' },
    { id: 'leaf-pile', x: 84, y: 400, r: 36, label: 'the leaf pile grew taller' },
    { id: 'lamp-out', x: 536, y: 300, r: 30, label: 'a platform lamp went out' },
    { id: 'flag-bunting', x: 150, y: 120, r: 38, label: 'the bunting lost a flag' },
  ],
  paint(ctx, alt) {
    skyGradient(ctx, [[0, '#f2a65a'], [0.55, '#f7c873'], [1, '#fbe3ae']]);
    disc(ctx, 84, 70, 28, '#fff0bc');
    cloud(ctx, 240, 56, 0.85, 'rgba(255,240,214,0.85)');
    cloud(ctx, 430, 40, 0.65, 'rgba(255,240,214,0.75)');
    // hills
    poly(ctx, [[0, 250], [130, 176], [280, 250]], '#b86a4a');
    poly(ctx, [[220, 250], [400, 160], [560, 250]], '#a85a44');
    // clock tower
    ctx.fillStyle = '#8c5a44';
    ctx.fillRect(438, 118, 64, 172);
    poly(ctx, [[430, 120], [510, 120], [470, 74]], '#5c3a44');
    ctx.fillStyle = '#f6efdd';
    ctx.beginPath(); ctx.arc(470, 96, 0, 0, 0); ctx.fill();
    disc(ctx, 470, 152, 27, '#f6efdd');
    ctx.strokeStyle = '#4a3226';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(470, 152, 27, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      line(ctx, 470 + Math.sin(a) * 21, 152 - Math.cos(a) * 21, 470 + Math.sin(a) * 25, 152 - Math.cos(a) * 25, '#4a3226', 2.4);
    }
    const hourAngle = (alt.has('clock-time') ? 6.1 : 5.1) / 12 * Math.PI * 2;
    line(ctx, 470, 152, 470 + Math.sin(hourAngle) * 14, 152 - Math.cos(hourAngle) * 14, '#241d33', 4.4);
    line(ctx, 470, 152, 470 + Math.sin(0.17) * 20, 152 - Math.cos(0.17) * 20, '#241d33', 3);
    disc(ctx, 470, 152, 3.4, '#c44b4b');
    ctx.fillStyle = '#ffd678';
    ctx.fillRect(458, 206, 24, 32);
    ctx.strokeStyle = '#4a3226';
    ctx.strokeRect(458, 206, 24, 32);
    // station building
    ctx.fillStyle = '#e8d0ae';
    ctx.fillRect(252, 214, 196, 80);
    poly(ctx, [[240, 216], [460, 216], [350, 176]], '#7a4a3c');
    ctx.fillStyle = '#31556e';
    ctx.fillRect(268, 182, 164, 30);
    textLabel(ctx, alt.has('sign-word') ? 'MAPLEW00D' : 'MAPLEWOOD', 350, 198, 19, '#ffe9b0');
    for (const dx of [272, 316, 396]) {
      ctx.fillStyle = '#ffd678';
      ctx.fillRect(dx, 232, 26, 36);
      ctx.strokeStyle = '#7a5a44';
      ctx.lineWidth = 2.4;
      ctx.strokeRect(dx, 232, 26, 36);
      line(ctx, dx + 13, 232, dx + 13, 268, '#7a5a44', 2);
    }
    ctx.fillStyle = '#4a3226';
    ctx.fillRect(356, 240, 24, 54);
    // bunting from tower to roof
    buntingRow(ctx, 56, 96, 252, 140, alt.has('flag-bunting'));
    // autumn trees
    roundTree(ctx, 44, 330, 40, '#d96f32');
    roundTree(ctx, 528, 336, 36, '#c44b4b');
    roundTree(ctx, 232, 322, 30, '#e8a33d');
    // platform
    ctx.fillStyle = '#9c8a76';
    ctx.fillRect(0, 356, 560, 74);
    line(ctx, 0, 356, 560, 356, '#f2ead8', 5);
    for (let x = 0; x < 560; x += 56) line(ctx, x, 380, x + 30, 430, 'rgba(90,70,55,0.35)', 3);
    // tracks
    ctx.fillStyle = '#6e5a4a';
    ctx.fillRect(0, 404, 560, 26);
    for (let x = 6; x < 560; x += 34) ctx.fillRect(x, 408, 20, 16);
    line(ctx, 0, 410, 560, 410, '#c9ccd4', 3.4);
    line(ctx, 0, 422, 560, 422, '#c9ccd4', 3.4);
    // train: engine
    trainEngine(ctx, alt);
    // carriage
    ctx.fillStyle = '#31556e';
    ctx.fillRect(252, 246, 168, 78);
    ctx.fillStyle = '#27455c';
    ctx.fillRect(252, 246, 168, 14);
    for (let i = 0; i < 4; i++) {
      const x = 266 + i * 40;
      ctx.fillStyle = '#ffe9b0';
      ctx.fillRect(x, 266, 28, 34);
      ctx.strokeStyle = '#1c3448';
      ctx.lineWidth = 2.4;
      ctx.strokeRect(x, 266, 28, 34);
      if (i === 0 && !alt.has('window-passenger')) passengerHead(ctx, x + 14, 288);
      if (i === 2) passengerHead(ctx, x + 14, 288, '#8c5a44');
    }
    disc(ctx, 282, 336, 17, '#241d33');
    disc(ctx, 282, 336, 7, '#8a8fa3');
    disc(ctx, 388, 336, 17, '#241d33');
    disc(ctx, 388, 336, 7, '#8a8fa3');
    ctx.fillStyle = '#c44b4b';
    ctx.fillRect(252, 318, 168, 7);
    // bench, suitcases, cat
    bench(ctx, 404, 398);
    if (!alt.has('suitcase')) {
      ctx.fillStyle = '#8c5a44';
      ctx.fillRect(316, 372, 48, 34);
      ctx.strokeStyle = '#5c3a28';
      ctx.lineWidth = 3;
      ctx.strokeRect(316, 372, 48, 34);
      line(ctx, 316, 389, 364, 389, '#5c3a28', 3);
      ctx.strokeRect(332, 364, 16, 10);
      ctx.fillStyle = '#31556e';
      ctx.fillRect(324, 346, 34, 26);
      ctx.strokeRect(324, 346, 34, 26);
    }
    if (!alt.has('cat-bench')) catSilhouette(ctx, 452, 390, 0.9, '#3a2c22', true);
    lampPost(ctx, 520, 404, 96, !alt.has('lamp-out'));
    lampPost(ctx, 24, 404, 88, true);
    // leaf pile
    leafPile(ctx, 84, 414, alt.has('leaf-pile') ? 1.5 : 1);
    // falling leaves
    const rnd = seeded(67);
    const leafColors = ['#d96f32', '#c44b4b', '#e8a33d', '#b86a4a'];
    for (let i = 0; i < 34; i++) {
      ellipse(ctx, rnd() * 560, 90 + rnd() * 280, 5, 2.8, leafColors[i % 4], rnd() * 3);
    }
  },
};

function trainEngine(ctx, alt) {
  if (!alt.has('steam-puff')) {
    disc(ctx, 128, 176, 24, 'rgba(255,255,255,0.92)');
    disc(ctx, 104, 152, 30, 'rgba(255,255,255,0.85)');
    disc(ctx, 72, 128, 36, 'rgba(255,255,255,0.72)');
    disc(ctx, 156, 196, 17, 'rgba(255,255,255,0.95)');
  } else {
    disc(ctx, 156, 196, 17, 'rgba(255,255,255,0.95)');
  }
  ctx.fillStyle = '#2e5c46';
  ctx.fillRect(56, 252, 150, 56);
  ellipse(ctx, 62, 280, 14, 28, '#24483a');
  ctx.fillStyle = '#1f4032';
  ctx.fillRect(168, 224, 62, 84);
  ctx.fillStyle = '#ffe9b0';
  ctx.fillRect(182, 238, 34, 32);
  ctx.strokeStyle = '#16302a';
  ctx.lineWidth = 3;
  ctx.strokeRect(182, 238, 34, 32);
  passengerHead(ctx, 199, 262, '#5c3a44');
  poly(ctx, [[162, 226], [238, 226], [226, 210], [174, 210]], '#16302a');
  ctx.fillStyle = '#241d33';
  ctx.fillRect(116, 214, 22, 42);
  poly(ctx, [[110, 216], [144, 216], [136, 202], [118, 202]], '#241d33');
  disc(ctx, 92, 240, 13, '#c9a86a');
  ctx.fillStyle = '#c44b4b';
  ctx.fillRect(48, 300, 190, 12);
  textLabel(ctx, alt.has('train-number') ? '710' : '510', 196, 290, 20, '#ffe9b0');
  disc(ctx, 88, 332, 24, '#241d33');
  disc(ctx, 88, 332, 10, '#c44b4b');
  disc(ctx, 152, 338, 17, '#241d33');
  disc(ctx, 152, 338, 7, '#c44b4b');
  disc(ctx, 206, 338, 17, '#241d33');
  disc(ctx, 206, 338, 7, '#c44b4b');
  line(ctx, 88, 332, 206, 338, '#8a8fa3', 5);
  poly(ctx, [[40, 312], [66, 312], [48, 344]], '#8a8fa3');
  disc(ctx, 54, 272, 8, '#ffd678');
}

function passengerHead(ctx, x, y, hair = '#3a2c22') {
  disc(ctx, x, y - 6, 9, '#f2c49b');
  ctx.beginPath();
  ctx.arc(x, y - 9, 9, Math.PI, 0);
  ctx.fillStyle = hair;
  ctx.fill();
  ellipse(ctx, x, y + 9, 12, 8, '#8c2f4a');
}

function bench(ctx, x, y) {
  ctx.fillStyle = '#7a5236';
  ctx.fillRect(x - 52, y - 26, 104, 8);
  ctx.fillRect(x - 52, y - 46, 104, 8);
  ctx.fillRect(x - 52, y - 62, 104, 8);
  line(ctx, x - 44, y - 18, x - 44, y + 8, '#3a2c22', 6);
  line(ctx, x + 44, y - 18, x + 44, y + 8, '#3a2c22', 6);
}

function buntingRow(ctx, x1, y1, x2, y2, missingOne) {
  ctx.strokeStyle = 'rgba(60,40,30,0.7)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 34, x2, y2);
  ctx.stroke();
  const colors = ['#c44b4b', '#e8a33d', '#31556e', '#2e7d4f', '#e88ac0', '#f08c2e', '#5fb3cc'];
  for (let i = 0; i < 8; i++) {
    if (missingOne && i === 3) continue;
    const t = (i + 0.5) / 8;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + 34) + t * t * y2;
    poly(ctx, [[x - 11, y], [x + 11, y + 2], [x, y + 24]], colors[i % colors.length]);
  }
}

function leafPile(ctx, x, y, s) {
  ellipse(ctx, x, y, 52 * s, 17 * s, '#d96f32');
  ellipse(ctx, x - 18 * s, y - 8 * s, 34 * s, 14 * s, '#e8a33d');
  ellipse(ctx, x + 16 * s, y - 12 * s, 30 * s, 13 * s, '#c44b4b');
  const rnd = seeded(71);
  for (let i = 0; i < 22; i++) {
    ellipse(ctx, x + (rnd() - 0.5) * 84 * s, y - rnd() * 20 * s, 6, 3.4, ['#f08c2e', '#b86a4a', '#e8a33d'][i % 3], rnd() * 3);
  }
}
