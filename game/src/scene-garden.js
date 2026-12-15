// Scene 6 — Garden Tea Party: the hardest hunt, small changes in a busy garden.
import { skyGradient, disc, ellipse, poly, line, cloud, roundTree, flowerPatch, catSilhouette, textLabel, seeded, bird } from './paint-kit.js';

export const gardenScene = {
  id: 'garden',
  title: 'Garden Tea Party',
  subtitle: 'Final hunt: the gardeners changed ten tiny things.',
  seconds: 120,
  differences: [
    { id: 'teapot-colour', x: 280, y: 322, r: 32, label: 'the teapot changed colour' },
    { id: 'cup-count', x: 340, y: 344, r: 30, label: 'a teacup disappeared' },
    { id: 'butterfly', x: 452, y: 150, r: 30, label: 'the butterfly flew away' },
    { id: 'sunflower-face', x: 76, y: 238, r: 34, label: 'a sunflower lost its smile' },
    { id: 'birdhouse', x: 488, y: 262, r: 32, label: 'the birdhouse roof changed colour' },
    { id: 'cat-bow', x: 150, y: 384, r: 32, label: 'the cat lost its bow' },
    { id: 'cake-cherries', x: 222, y: 338, r: 30, label: 'the cake lost a cherry' },
    { id: 'rainbow', x: 150, y: 84, r: 48, label: 'a rainbow band vanished' },
    { id: 'frog', x: 452, y: 396, r: 32, label: 'the frog left its lily pad' },
    { id: 'sign-word', x: 392, y: 404, r: 38, label: 'the garden sign changed its word' },
  ],
  paint(ctx, alt) {
    skyGradient(ctx, [[0, '#8fd0e8'], [0.6, '#c4e8d8'], [1, '#f2f0c8']]);
    disc(ctx, 512, 56, 26, '#fff0bc');
    cloud(ctx, 330, 52, 0.8, 'rgba(255,255,255,0.9)');
    cloud(ctx, 92, 118, 0.6, 'rgba(255,255,255,0.8)');
    rainbowArc(ctx, alt.has('rainbow'));
    bird(ctx, 250, 92, 0.9, '#31556e');
    bird(ctx, 286, 74, 0.7, '#31556e');
    // hedge and lawn
    poly(ctx, [[0, 300], [0, 238], [90, 214], [190, 240], [300, 218], [420, 242], [560, 222], [560, 300]], '#2e7d4f');
    const rnd = seeded(83);
    for (let i = 0; i < 60; i++) disc(ctx, rnd() * 560, 226 + rnd() * 66, 7 + rnd() * 8, i % 3 ? '#35945e' : '#256b42');
    ctx.fillStyle = '#57a85e';
    ctx.fillRect(0, 300, 560, 130);
    poly(ctx, [[0, 352], [220, 330], [560, 344], [560, 430], [0, 430]], '#4c9a54');
    for (let i = 0; i < 70; i++) {
      const x = rnd() * 560;
      const y = 308 + rnd() * 116;
      line(ctx, x, y, x + 2, y - 8, '#3f8a48', 2);
    }
    // trees
    roundTree(ctx, 44, 318, 44, '#2e7d4f');
    roundTree(ctx, 524, 322, 40, '#35945e');
    for (const [x, y] of [[30, 252], [58, 238], [44, 276], [510, 258], [538, 272]]) disc(ctx, x, y, 6, '#e4572e');
    // sunflowers
    sunflower(ctx, 76, 300, !alt.has('sunflower-face'));
    sunflower(ctx, 118, 312, true, 0.8);
    sunflower(ctx, 492, 330, true, 0.85);
    // birdhouse
    line(ctx, 488, 352, 488, 286, '#6b4630', 6);
    ctx.fillStyle = '#e8d8b8';
    ctx.fillRect(464, 252, 48, 42);
    poly(ctx, [[458, 254], [518, 254], [488, 228]], alt.has('birdhouse') ? '#31556e' : '#c44b4b');
    disc(ctx, 488, 268, 9, '#241d33');
    line(ctx, 480, 286, 496, 286, '#6b4630', 4);
    bird(ctx, 488, 244, 0.65, '#e08a2e');
    if (!alt.has('butterfly')) butterfly(ctx, 452, 150);
    butterfly(ctx, 180, 168, '#5fb3cc', 0.8);
    // flower beds
    flowerPatch(ctx, 91, 8, 372, 150, ['#e88ac0', '#ffd678', '#c44b4b', '#b48ce8'], 30);
    flowerPatch(ctx, 97, 404, 356, 140, ['#ffd678', '#e4572e', '#f2ead8'], 24);
    // tea table
    ellipse(ctx, 280, 356, 118, 20, '#f6efdd');
    ctx.fillStyle = '#e8d8b8';
    ctx.fillRect(162, 356, 236, 26);
    ellipse(ctx, 280, 382, 118, 18, '#e0cda6');
    line(ctx, 196, 384, 186, 420, '#8a623f', 7);
    line(ctx, 364, 384, 374, 420, '#8a623f', 7);
    for (let i = 0; i < 7; i++) disc(ctx, 182 + i * 33, 368, 5, i % 2 ? '#e88ac0' : '#5fb3cc');
    // teapot
    teapotGarden(ctx, 280, 330, alt.has('teapot-colour') ? '#31556e' : '#c44b4b');
    // cake stand
    line(ctx, 222, 356, 222, 342, '#8a8fa3', 5);
    ellipse(ctx, 222, 342, 34, 7, '#d8dce6');
    ctx.fillStyle = '#f2c4ce';
    ctx.fillRect(194, 316, 56, 24);
    ctx.fillStyle = '#f6efdd';
    ctx.fillRect(194, 316, 56, 9);
    const cherries = alt.has('cake-cherries') ? 2 : 3;
    for (let i = 0; i < cherries; i++) {
      disc(ctx, 206 + i * 16, 312, 6, '#c44b4b');
      line(ctx, 206 + i * 16, 308, 210 + i * 16, 300, '#2e7d4f', 2);
    }
    // cups
    cupShape(ctx, 322, 348, '#5fb3cc');
    if (!alt.has('cup-count')) cupShape(ctx, 352, 352, '#e88ac0');
    cupShape(ctx, 186, 352, '#ffd678');
    // chairs
    chairShape(ctx, 140, 398, '#8c5a44');
    chairShape(ctx, 420, 398, '#8c5a44');
    // cat with bow
    catSilhouette(ctx, 150, 392, 1.0, '#3a2c22', true);
    if (!alt.has('cat-bow')) {
      poly(ctx, [[158, 372], [146, 364], [148, 378]], '#e88ac0');
      poly(ctx, [[158, 372], [170, 364], [168, 378]], '#e88ac0');
      disc(ctx, 158, 372, 4, '#c44b4b');
    }
    // pond and frog
    ellipse(ctx, 452, 404, 66, 20, '#5fb3cc');
    ellipse(ctx, 452, 400, 56, 15, '#7ac7e8');
    ellipse(ctx, 452, 402, 24, 9, '#2e9c6e');
    if (!alt.has('frog')) frogShape(ctx, 452, 394);
    // garden sign
    line(ctx, 392, 424, 392, 398, '#6b4630', 5);
    ctx.fillStyle = '#7a5236';
    ctx.fillRect(344, 390, 96, 28);
    textLabel(ctx, alt.has('sign-word') ? 'TEA TIME' : 'TEA PARTY', 392, 405, 14, '#ffe9b0');
  },
};

function rainbowArc(ctx, missingBand) {
  const bands = ['#e4572e', '#f08c2e', '#ffd678', '#57a85e', '#5fb3cc', '#b48ce8'];
  bands.forEach((color, i) => {
    if (missingBand && i === 3) return;
    ctx.strokeStyle = color;
    ctx.lineWidth = 11;
    ctx.globalAlpha = 0.75;
    ctx.beginPath();
    ctx.arc(150, 196, 128 - i * 12, Math.PI, Math.PI * 1.92);
    ctx.stroke();
    ctx.globalAlpha = 1;
  });
}

function sunflower(ctx, x, y, smile, s = 1) {
  line(ctx, x, y, x, y - 62 * s, '#2e7d4f', 6);
  ellipse(ctx, x - 16 * s, y - 30 * s, 15 * s, 7 * s, '#35945e', -0.6);
  ellipse(ctx, x + 16 * s, y - 42 * s, 15 * s, 7 * s, '#2e7d4f', 0.6);
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    ellipse(ctx, x + Math.cos(a) * 24 * s, y - 72 * s + Math.sin(a) * 24 * s, 13 * s, 7 * s, '#f7c873', a);
  }
  disc(ctx, x, y - 72 * s, 19 * s, '#7a4a26');
  disc(ctx, x - 6 * s, y - 76 * s, 2.4 * s, '#241d33');
  disc(ctx, x + 6 * s, y - 76 * s, 2.4 * s, '#241d33');
  if (smile) {
    ctx.strokeStyle = '#241d33';
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(x, y - 70 * s, 8 * s, 0.25, Math.PI - 0.25); ctx.stroke();
  }
}

function butterfly(ctx, x, y, color = '#e88ac0', s = 1) {
  ellipse(ctx, x - 13 * s, y - 7 * s, 14 * s, 9 * s, color, -0.6);
  ellipse(ctx, x + 13 * s, y - 7 * s, 14 * s, 9 * s, color, 0.6);
  ellipse(ctx, x - 11 * s, y + 8 * s, 11 * s, 8 * s, color, 0.6);
  ellipse(ctx, x + 11 * s, y + 8 * s, 11 * s, 8 * s, color, -0.6);
  ellipse(ctx, x, y, 4 * s, 13 * s, '#241d33');
  line(ctx, x, y - 12 * s, x - 9 * s, y - 22 * s, '#241d33', 2);
  line(ctx, x, y - 12 * s, x + 9 * s, y - 22 * s, '#241d33', 2);
  disc(ctx, x - 14 * s, y - 8 * s, 3.4 * s, '#ffffff');
  disc(ctx, x + 14 * s, y - 8 * s, 3.4 * s, '#ffffff');
}

function teapotGarden(ctx, x, y, color) {
  ellipse(ctx, x, y, 27, 21, color);
  poly(ctx, [[x + 22, y - 8], [x + 44, y - 20], [x + 26, y + 6]], color);
  ctx.strokeStyle = color;
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(x - 28, y - 2, 13, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke();
  disc(ctx, x, y - 22, 7, '#ffd678');
  disc(ctx, x - 9, y - 4, 4.4, 'rgba(255,255,255,0.8)');
  disc(ctx, x + 8, y + 5, 4.4, 'rgba(255,255,255,0.8)');
  ctx.strokeStyle = 'rgba(255,255,255,0.85)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + 40, y - 24);
  ctx.bezierCurveTo(x + 32, y - 36, x + 48, y - 42, x + 42, y - 54);
  ctx.stroke();
}

function cupShape(ctx, x, y, color) {
  ellipse(ctx, x, y + 10, 17, 4.4, '#d8dce6');
  poly(ctx, [[x - 14, y - 8], [x + 14, y - 8], [x + 10, y + 8], [x - 10, y + 8]], color);
  ellipse(ctx, x, y - 8, 14, 4, '#7a4a26');
  ctx.strokeStyle = color;
  ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.arc(x + 16, y, 7, -1.2, 1.2); ctx.stroke();
}

function chairShape(ctx, x, y, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x - 24, y - 58, 8, 58);
  ctx.fillRect(x - 24, y - 58, 48, 8);
  ctx.fillRect(x - 24, y - 36, 48, 7);
  ctx.fillRect(x - 26, y - 14, 52, 8);
  line(ctx, x - 20, y - 6, x - 22, y + 22, color, 6);
  line(ctx, x + 20, y - 6, x + 22, y + 22, color, 6);
}

function frogShape(ctx, x, y) {
  ellipse(ctx, x, y, 17, 11, '#57a85e');
  disc(ctx, x - 9, y - 10, 6, '#57a85e');
  disc(ctx, x + 9, y - 10, 6, '#57a85e');
  disc(ctx, x - 9, y - 11, 3.4, '#ffffff');
  disc(ctx, x + 9, y - 11, 3.4, '#ffffff');
  disc(ctx, x - 9, y - 11, 1.7, '#141021');
  disc(ctx, x + 9, y - 11, 1.7, '#141021');
  ctx.strokeStyle = '#256b42';
  ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(x, y - 2, 9, 0.3, Math.PI - 0.3); ctx.stroke();
  disc(ctx, x - 14, y + 2, 4, 'rgba(232,138,192,0.85)');
  disc(ctx, x + 14, y + 2, 4, 'rgba(232,138,192,0.85)');
}
