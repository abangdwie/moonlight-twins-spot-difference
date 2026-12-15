// Scene 1 — Harbor at Dawn: lighthouse, sailboats, dock cat and a pier sign.
import { skyGradient, disc, ellipse, poly, line, cloud, bird, lampPost, house, flag, catSilhouette, textLabel, seeded, ring } from './paint-kit.js';

export const harborScene = {
  id: 'harbor',
  title: 'Harbor at Dawn',
  subtitle: 'The lighthouse keeper swears nothing changed overnight.',
  seconds: 150,
  differences: [
    { id: 'boat-flag', x: 208, y: 172, r: 28, label: 'the sailboat flag changed colour' },
    { id: 'lighthouse-lamp', x: 484, y: 86, r: 32, label: 'the lighthouse lamp went out' },
    { id: 'extra-bird', x: 338, y: 64, r: 30, label: 'one gull left the flock' },
    { id: 'cottage-window', x: 66, y: 272, r: 28, label: 'a cottage window went dark' },
    { id: 'dock-cat', x: 424, y: 372, r: 34, label: 'the dock cat wandered off' },
    { id: 'sail-stripe', x: 214, y: 252, r: 34, label: 'the big sail lost its stripe' },
    { id: 'buoy', x: 512, y: 352, r: 30, label: 'the buoy changed colour' },
    { id: 'pier-sign', x: 282, y: 338, r: 36, label: 'the pier number changed' },
    { id: 'jumping-fish', x: 330, y: 382, r: 32, label: 'the jumping fish is gone' },
    { id: 'sun-cloud', x: 104, y: 58, r: 40, label: 'a cloud drifted over the sun' },
  ],
  paint(ctx, alt) {
    skyGradient(ctx, [[0, '#2b3a6e'], [0.42, '#7a5a8c'], [0.72, '#e88a5f'], [1, '#f7c873']]);
    disc(ctx, 104, 92, 30, '#ffd98a');
    disc(ctx, 104, 92, 42, 'rgba(255,217,138,0.22)');
    cloud(ctx, 230, 54, 0.9, 'rgba(255,214,190,0.8)');
    cloud(ctx, 420, 40, 0.7, 'rgba(255,214,190,0.65)');
    if (alt.has('sun-cloud')) cloud(ctx, 104, 58, 1.05, 'rgba(88,64,104,0.92)');
    else cloud(ctx, 150, 40, 0.62, 'rgba(255,214,190,0.7)');
    bird(ctx, 292, 76, 1);
    bird(ctx, 318, 52, 0.8);
    if (!alt.has('extra-bird')) bird(ctx, 338, 64, 1.1);
    bird(ctx, 368, 84, 0.75);
    bird(ctx, 256, 96, 0.7);
    // distant headland
    poly(ctx, [[0, 238], [90, 196], [190, 224], [300, 204], [420, 232], [560, 214], [560, 262], [0, 262]], '#4a4470');
    poly(ctx, [[0, 252], [140, 226], [320, 246], [560, 236], [560, 272], [0, 272]], '#37335c');
    // cottages on the quay
    house(ctx, 18, 318, 74, 62, '#e8d8b8', '#8c4a3c', [
      { dx: 8, dy: 14, lit: !alt.has('cottage-window') },
      { dx: 44, dy: 14, lit: true },
    ]);
    house(ctx, 102, 322, 64, 54, '#cfe0e4', '#31556e', [
      { dx: 8, dy: 12, lit: true },
      { dx: 38, dy: 12, lit: false },
    ]);
    pineSilhouette(ctx, 186, 322, 64);
    // lighthouse on rocks
    poly(ctx, [[430, 322], [470, 282], [528, 282], [552, 322]], '#3c3654');
    poly(ctx, [[462, 286], [470, 118], [498, 118], [506, 286]], '#f2ead8');
    poly(ctx, [[466, 238], [469, 196], [499, 196], [502, 238]], '#c44b4b');
    poly(ctx, [[468, 162], [470, 128], [498, 128], [500, 162]], '#c44b4b');
    ctx.fillStyle = '#2c2c3a';
    ctx.fillRect(464, 104, 40, 16);
    poly(ctx, [[460, 104], [508, 104], [484, 82]], '#2c2c3a');
    if (!alt.has('lighthouse-lamp')) {
      const g = ctx.createRadialGradient(484, 86, 2, 484, 86, 58);
      g.addColorStop(0, 'rgba(255,230,150,0.95)');
      g.addColorStop(1, 'rgba(255,230,150,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(484, 86, 58, 0, Math.PI * 2); ctx.fill();
      poly(ctx, [[484, 86], [356, 52], [356, 116]], 'rgba(255,230,150,0.16)');
    }
    disc(ctx, 484, 86, 8, alt.has('lighthouse-lamp') ? '#6b7288' : '#ffe696');
    ctx.fillStyle = '#31405c';
    ctx.fillRect(478, 252, 12, 20);
    // sea
    const sea = ctx.createLinearGradient(0, 318, 0, 430);
    sea.addColorStop(0, '#e8956a');
    sea.addColorStop(0.25, '#7a6a9c');
    sea.addColorStop(1, '#2e3a66');
    ctx.fillStyle = sea;
    ctx.fillRect(0, 318, 560, 112);
    const rnd = seeded(41);
    for (let i = 0; i < 46; i++) {
      const y = 326 + rnd() * 96;
      const x = rnd() * 540;
      const w = 12 + rnd() * 30;
      line(ctx, x, y, x + w, y, `rgba(255,220,170,${0.14 + rnd() * 0.3})`, 2);
    }
    ellipse(ctx, 104, 352, 46, 7, 'rgba(255,217,138,0.35)');
    ellipse(ctx, 484, 338, 30, 5, 'rgba(255,230,150,0.3)');
    // big sailboat
    line(ctx, 196, 318, 196, 196, '#3a2c22', 5);
    poly(ctx, [[202, 206], [202, 306], [252, 306]], '#f6efdd');
    if (!alt.has('sail-stripe')) poly(ctx, [[202, 252], [202, 276], [232, 276], [224, 252]], '#c44b4b');
    poly(ctx, [[190, 216], [190, 306], [146, 306]], '#e8d8b8');
    flag(ctx, 196, 196, alt.has('boat-flag') ? '#1f8a8a' : '#c44b4b');
    poly(ctx, [[128, 318], [268, 318], [244, 344], [150, 344]], '#7a4a32');
    ctx.fillStyle = '#5f3826';
    ctx.fillRect(128, 312, 140, 8);
    disc(ctx, 176, 330, 6, '#f2ead8');
    disc(ctx, 204, 330, 6, '#f2ead8');
    disc(ctx, 232, 330, 6, '#f2ead8');
    // small rowboat
    poly(ctx, [[356, 356], [430, 356], [414, 374], [370, 374]], '#31556e');
    line(ctx, 392, 356, 392, 330, '#3a2c22', 4);
    disc(ctx, 392, 324, 7, '#ffd678');
    // buoy
    disc(ctx, 512, 352, 13, alt.has('buoy') ? '#1f8a8a' : '#e4572e');
    ctx.fillStyle = '#f2ead8';
    ctx.fillRect(500, 348, 24, 7);
    line(ctx, 512, 340, 512, 326, '#2c2c3a', 3);
    disc(ctx, 512, 322, 4, '#ffd678');
    // jumping fish
    if (!alt.has('jumping-fish')) {
      ctx.save();
      ctx.translate(330, 382);
      ctx.rotate(-0.5);
      ellipse(ctx, 0, 0, 18, 7, '#9fd8e8');
      poly(ctx, [[-16, 0], [-28, -9], [-28, 9]], '#5fb3cc');
      disc(ctx, 10, -2, 2.2, '#1c2a3a');
      ctx.restore();
      ring(ctx, 330, 398, 16, 'rgba(255,255,255,0.5)', 2);
      ring(ctx, 330, 398, 26, 'rgba(255,255,255,0.28)', 2);
    }
    // dock foreground
    ctx.fillStyle = '#4a3428';
    ctx.fillRect(0, 392, 560, 38);
    for (let x = 8; x < 560; x += 46) line(ctx, x, 392, x, 430, 'rgba(0,0,0,0.35)', 3);
    line(ctx, 0, 392, 560, 392, '#6b4a36', 4);
    lampPost(ctx, 36, 396, 74, true);
    lampPost(ctx, 536, 396, 74, true);
    // crates and barrels
    ctx.fillStyle = '#8a623f';
    ctx.fillRect(452, 362, 34, 30);
    ctx.strokeStyle = '#5f4028';
    ctx.lineWidth = 3;
    ctx.strokeRect(452, 362, 34, 30);
    line(ctx, 452, 362, 486, 392, '#5f4028', 3);
    ellipse(ctx, 502, 392, 13, 5, '#6b4630');
    ctx.fillStyle = '#7a5236';
    ctx.fillRect(489, 360, 26, 32);
    line(ctx, 489, 370, 515, 370, '#4a3226', 3);
    line(ctx, 489, 384, 515, 384, '#4a3226', 3);
    // pier sign
    line(ctx, 282, 392, 282, 352, '#3a2c22', 5);
    ctx.fillStyle = '#31556e';
    ctx.fillRect(238, 322, 88, 32);
    ctx.strokeStyle = '#f2ead8';
    ctx.lineWidth = 2;
    ctx.strokeRect(238, 322, 88, 32);
    textLabel(ctx, alt.has('pier-sign') ? 'PIER 6' : 'PIER 9', 282, 339, 19, '#f2ead8');
    if (!alt.has('dock-cat')) catSilhouette(ctx, 424, 384, 1.05);
    // rope coils
    ring(ctx, 96, 404, 15, '#c9a86a', 4);
    ring(ctx, 96, 404, 8, '#b08d52', 3);
  },
};

function pineSilhouette(ctx, x, y, h) {
  ctx.fillStyle = '#2c2c3a';
  ctx.fillRect(x - 3, y - 12, 6, 12);
  poly(ctx, [[x - 22, y - 8], [x + 22, y - 8], [x, y - h]], '#24382f');
  poly(ctx, [[x - 16, y - h * 0.45], [x + 16, y - h * 0.45], [x, y - h - 14]], '#2c4a3a');
}
