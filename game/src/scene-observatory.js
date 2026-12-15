// Scene 3 — Mountain Observatory: telescope dome, aurora and pine slopes.
import { skyGradient, disc, ellipse, poly, line, starField, pineTree, textLabel, seeded, ring } from './paint-kit.js';

export const observatoryScene = {
  id: 'observatory',
  title: 'Mountain Observatory',
  subtitle: 'The astronomer charted ten things that moved.',
  seconds: 140,
  differences: [
    { id: 'aurora-band', x: 170, y: 58, r: 34, label: 'an aurora band faded away' },
    { id: 'dome-slit', x: 330, y: 150, r: 34, label: 'the dome slit closed' },
    { id: 'telescope-angle', x: 392, y: 128, r: 38, label: 'the telescope tilted down' },
    { id: 'cabin-window', x: 118, y: 322, r: 28, label: 'the cabin window went dark' },
    { id: 'snowman-scarf', x: 470, y: 356, r: 32, label: 'the snowman lost its scarf' },
    { id: 'extra-pine', x: 226, y: 330, r: 34, label: 'a pine tree appeared' },
    { id: 'comet', x: 512, y: 52, r: 36, label: 'the comet streaked away' },
    { id: 'sign-arrow', x: 64, y: 386, r: 34, label: 'the trail sign flipped direction' },
    { id: 'owl', x: 272, y: 262, r: 30, label: 'the owl left its branch' },
    { id: 'flag-colour', x: 330, y: 104, r: 28, label: 'the summit flag changed colour' },
  ],
  paint(ctx, alt) {
    skyGradient(ctx, [[0, '#0c1430'], [0.6, '#1d2c52'], [1, '#33507a']]);
    starField(ctx, 23, 110, 6, 210);
    disc(ctx, 66, 56, 20, '#f2ead8');
    disc(ctx, 60, 50, 4, '#d8cdb2');
    disc(ctx, 74, 64, 3, '#d8cdb2');
    // aurora ribbons
    auroraRibbon(ctx, 0, 92, '#3fe0a8', 0.34);
    if (!alt.has('aurora-band')) auroraRibbon(ctx, 40, 58, '#7ac7ff', 0.3);
    auroraRibbon(ctx, 190, 34, '#b48ce8', 0.22);
    if (!alt.has('comet')) {
      line(ctx, 512, 52, 452, 84, 'rgba(255,255,255,0.85)', 3);
      line(ctx, 512, 52, 466, 92, 'rgba(160,220,255,0.55)', 2);
      disc(ctx, 512, 52, 5, '#ffffff');
    }
    // far peaks
    poly(ctx, [[0, 300], [110, 170], [210, 300]], '#2c3d63');
    poly(ctx, [[150, 300], [300, 140], [450, 300]], '#35497a');
    poly(ctx, [[380, 300], [490, 190], [560, 300]], '#2c3d63');
    snowCap(ctx, 110, 170, 44);
    snowCap(ctx, 300, 140, 52);
    snowCap(ctx, 490, 190, 38);
    // snowy ground
    poly(ctx, [[0, 318], [160, 296], [380, 306], [560, 292], [560, 430], [0, 430]], '#dfe9f2');
    poly(ctx, [[0, 360], [220, 338], [560, 352], [560, 430], [0, 430]], '#cddcee');
    const rnd = seeded(31);
    for (let i = 0; i < 40; i++) disc(ctx, rnd() * 560, 320 + rnd() * 100, 1.6, 'rgba(255,255,255,0.9)');
    // observatory building
    ctx.fillStyle = '#e8e2d2';
    ctx.fillRect(268, 238, 124, 84);
    ctx.fillStyle = '#c9bfa8';
    ctx.fillRect(268, 238, 124, 10);
    ctx.beginPath();
    ctx.arc(330, 238, 62, Math.PI, 0);
    ctx.fillStyle = '#8fa3bd';
    ctx.fill();
    ctx.strokeStyle = 'rgba(20,28,48,0.35)';
    ctx.lineWidth = 2;
    for (const dx of [-40, -20, 0, 20, 40]) {
      ctx.beginPath();
      ctx.arc(330, 238, 62, Math.PI, 0);
      ctx.stroke();
      line(ctx, 330 + dx, 238 - Math.sqrt(62 * 62 - dx * dx), 330 + dx, 238, 'rgba(20,28,48,0.25)', 2);
    }
    if (!alt.has('dome-slit')) {
      poly(ctx, [[338, 238], [352, 182], [372, 188], [356, 238]], '#141c30');
      // telescope poking out
      ctx.save();
      ctx.translate(352, 196);
      ctx.rotate(alt.has('telescope-angle') ? -0.12 : -0.62);
      ctx.fillStyle = '#c9a86a';
      ctx.fillRect(0, -9, 74, 18);
      ctx.fillStyle = '#8a6f3f';
      ctx.fillRect(62, -12, 14, 24);
      ctx.fillStyle = '#5fb3cc';
      ctx.fillRect(72, -9, 5, 18);
      ctx.restore();
    } else if (alt.has('telescope-angle')) {
      poly(ctx, [[338, 238], [352, 182], [372, 188], [356, 238]], '#141c30');
    }
    line(ctx, 330, 176, 330, 140, '#2c2c3a', 3);
    poly(ctx, [[330, 140], [358, 147], [330, 155]], alt.has('flag-colour') ? '#1f8a8a' : '#c44b4b');
    // observatory windows and door
    for (const dx of [282, 306, 352]) {
      ctx.fillStyle = '#ffd678';
      ctx.fillRect(dx, 262, 16, 22);
      ctx.strokeStyle = '#8a7f68';
      ctx.strokeRect(dx, 262, 16, 22);
    }
    ctx.fillStyle = '#4a3226';
    ctx.fillRect(322, 288, 18, 34);
    disc(ctx, 336, 306, 2.2, '#ffd678');
    // cabin
    ctx.fillStyle = '#7a5236';
    ctx.fillRect(66, 300, 104, 62);
    for (let y = 308; y < 362; y += 11) line(ctx, 66, y, 170, y, 'rgba(0,0,0,0.28)', 2);
    poly(ctx, [[54, 302], [182, 302], [118, 262]], '#4a3428');
    poly(ctx, [[54, 302], [182, 302], [168, 290], [68, 290]], '#eef4fa');
    ctx.fillStyle = '#5f4028';
    ctx.fillRect(140, 268, 16, 30);
    smokePuffs(ctx, 148, 258);
    ctx.fillStyle = alt.has('cabin-window') ? '#31405c' : '#ffd678';
    ctx.fillRect(104, 310, 28, 26);
    ctx.strokeStyle = '#4a3226';
    ctx.lineWidth = 3;
    ctx.strokeRect(104, 310, 28, 26);
    line(ctx, 118, 310, 118, 336, '#4a3226', 2);
    ctx.fillStyle = '#4a3226';
    ctx.fillRect(78, 324, 18, 38);
    // pines
    pineTree(ctx, 36, 392, 96);
    pineTree(ctx, 196, 386, 78);
    if (alt.has('extra-pine')) pineTree(ctx, 226, 392, 92);
    pineTree(ctx, 428, 380, 84);
    pineTree(ctx, 528, 396, 104);
    // owl branch
    line(ctx, 238, 276, 306, 262, '#4a3428', 6);
    if (!alt.has('owl')) {
      ellipse(ctx, 272, 250, 13, 16, '#8a623f');
      disc(ctx, 272, 236, 11, '#a87c50');
      disc(ctx, 268, 236, 4.6, '#f2ead8');
      disc(ctx, 277, 236, 4.6, '#f2ead8');
      disc(ctx, 268, 236, 2, '#141021');
      disc(ctx, 277, 236, 2, '#141021');
      poly(ctx, [[269, 241], [275, 241], [272, 245]], '#e08a2e');
    }
    // snowman
    disc(ctx, 470, 388, 24, '#ffffff');
    disc(ctx, 470, 352, 16, '#ffffff');
    disc(ctx, 465, 348, 2.2, '#141021');
    disc(ctx, 475, 348, 2.2, '#141021');
    poly(ctx, [[470, 352], [486, 355], [470, 358]], '#e08a2e');
    if (!alt.has('snowman-scarf')) {
      ctx.fillStyle = '#c44b4b';
      ctx.fillRect(454, 362, 32, 9);
      ctx.fillRect(476, 368, 9, 22);
    }
    line(ctx, 448, 380, 424, 364, '#5f4028', 4);
    line(ctx, 492, 380, 516, 362, '#5f4028', 4);
    disc(ctx, 470, 382, 2.6, '#141021');
    disc(ctx, 470, 394, 2.6, '#141021');
    // trail sign
    line(ctx, 64, 418, 64, 368, '#4a3428', 6);
    ctx.fillStyle = '#7a5236';
    if (alt.has('sign-arrow')) poly(ctx, [[24, 372], [92, 372], [78, 386], [92, 400], [24, 400]], '#7a5236');
    else poly(ctx, [[36, 372], [104, 372], [118, 386], [104, 400], [36, 400]], '#7a5236');
    textLabel(ctx, 'DOME', 68, 387, 14, '#ffe9b0');
    // footprints
    const prints = [[150, 404], [178, 398], [206, 404], [234, 398], [262, 404], [290, 398]];
    for (const [x, y] of prints) ellipse(ctx, x, y, 7, 3.4, 'rgba(120,150,190,0.55)', 0.4);
    ring(ctx, 330, 330, 0, '#000', 0);
  },
};

function auroraRibbon(ctx, xOff, yBase, color, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(xOff - 40, yBase + 40);
  ctx.bezierCurveTo(xOff + 120, yBase - 34, xOff + 260, yBase + 44, xOff + 430, yBase - 16);
  ctx.lineTo(xOff + 430, yBase + 26);
  ctx.bezierCurveTo(xOff + 260, yBase + 82, xOff + 120, yBase + 6, xOff - 40, yBase + 76);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function snowCap(ctx, x, y, w) {
  poly(ctx, [[x - w / 2, y + w * 0.62], [x - w * 0.18, y + w * 0.4], [x, y + w * 0.58], [x + w * 0.2, y + w * 0.38], [x + w / 2, y + w * 0.62], [x, y]], '#eef4fa');
}

function smokePuffs(ctx, x, y) {
  disc(ctx, x, y, 8, 'rgba(240,244,250,0.85)');
  disc(ctx, x + 9, y - 14, 11, 'rgba(240,244,250,0.7)');
  disc(ctx, x + 22, y - 30, 14, 'rgba(240,244,250,0.5)');
}
