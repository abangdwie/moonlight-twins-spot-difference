// Scene 2 — Night Market: lantern strings, food stalls and a paper moon.
import { skyGradient, disc, ellipse, poly, line, crescentMoon, starField, textLabel, catSilhouette, seeded } from './paint-kit.js';

export const marketScene = {
  id: 'market',
  title: 'Night Market',
  subtitle: 'Someone rearranged the stalls while the lanterns were lit.',
  seconds: 150,
  differences: [
    { id: 'moon-bite', x: 486, y: 62, r: 36, label: 'the moon changed phase' },
    { id: 'lantern-colour', x: 178, y: 140, r: 30, label: 'a lantern changed colour' },
    { id: 'missing-lantern', x: 372, y: 96, r: 30, label: 'a lantern vanished from the string' },
    { id: 'stall-sign', x: 108, y: 238, r: 38, label: 'the noodle sign changed its word' },
    { id: 'fruit-pile', x: 452, y: 318, r: 34, label: 'the oranges became plums' },
    { id: 'cat-umbrella', x: 300, y: 386, r: 34, label: 'the cat under the umbrella left' },
    { id: 'banner-star', x: 282, y: 168, r: 32, label: 'the banner lost its star' },
    { id: 'teapot-steam', x: 176, y: 330, r: 32, label: 'the teapot stopped steaming' },
    { id: 'extra-bunting', x: 84, y: 140, r: 34, label: 'extra bunting appeared' },
    { id: 'drum', x: 520, y: 392, r: 32, label: 'the street drum moved away' },
  ],
  paint(ctx, alt) {
    skyGradient(ctx, [[0, '#171233'], [0.55, '#33204f'], [1, '#5c2e4a']]);
    starField(ctx, 7, 70, 8, 170);
    if (alt.has('moon-bite')) disc(ctx, 486, 62, 27, '#f7e3ae');
    else crescentMoon(ctx, 486, 62, 27, '#f7e3ae', '#1d1740');
    // rooftops
    poly(ctx, [[0, 210], [70, 160], [150, 210]], '#241a3e');
    poly(ctx, [[120, 214], [230, 150], [340, 214]], '#2b1f47');
    poly(ctx, [[330, 210], [450, 146], [560, 210]], '#241a3e');
    for (const [x, y] of [[52, 196], [196, 188], [404, 190], [492, 198]]) {
      ctx.fillStyle = '#ffd678';
      ctx.fillRect(x, y, 13, 17);
    }
    // lantern strings
    lanternString(ctx, -10, 66, 300, 128, alt);
    lanternString(ctx, 260, 58, 570, 118, alt);
    if (alt.has('extra-bunting')) bunting(ctx, 10, 128, 170, 162);
    // banner across the street
    line(ctx, 196, 150, 372, 150, '#0f0b22', 3);
    ctx.fillStyle = '#8c2f4a';
    ctx.fillRect(216, 150, 132, 38);
    ctx.strokeStyle = '#ffd678';
    ctx.lineWidth = 2;
    ctx.strokeRect(216, 150, 132, 38);
    textLabel(ctx, 'MOON FEST', 282, 163, 16, '#ffe9b0');
    if (!alt.has('banner-star')) starShape(ctx, 282, 180, 7, '#ffd678');
    // left noodle stall
    stall(ctx, 22, 392, 176, '#c44b4b', '#f2ead8');
    ctx.fillStyle = '#31556e';
    ctx.fillRect(52, 220, 112, 34);
    textLabel(ctx, alt.has('stall-sign') ? 'SOUP' : 'NOODLE', 108, 238, 20, '#ffe9b0');
    bowlStack(ctx, 66, 344);
    teapot(ctx, 176, 352, !alt.has('teapot-steam'));
    stool(ctx, 84, 392);
    stool(ctx, 142, 392);
    // centre lantern stall
    stall(ctx, 218, 392, 150, '#1f8a8a', '#f7e3ae');
    for (let i = 0; i < 5; i++) {
      const x = 240 + i * 28;
      line(ctx, x, 292, x, 306, '#0f0b22', 2);
      lantern(ctx, x, 322, 11, ['#e4572e', '#ffd678', '#7ac74f', '#e88ac0', '#5fb3cc'][i]);
    }
    crateRow(ctx, 232, 366, '#8a623f');
    // right fruit stall
    stall(ctx, 386, 392, 160, '#e08a2e', '#f2ead8');
    fruitPile(ctx, 424, 330, alt.has('fruit-pile') ? '#6a3d9c' : '#f08c2e');
    fruitPile(ctx, 476, 330, '#c44b4b');
    fruitPile(ctx, 452, 306, alt.has('fruit-pile') ? '#6a3d9c' : '#f08c2e');
    crateRow(ctx, 400, 368, '#7a5236');
    // street
    ctx.fillStyle = '#2a1e3e';
    ctx.fillRect(0, 392, 560, 38);
    const rnd = seeded(19);
    for (let i = 0; i < 30; i++) {
      ellipse(ctx, rnd() * 560, 398 + rnd() * 26, 14 + rnd() * 16, 3.5, 'rgba(255,214,120,0.13)');
    }
    // umbrella and cat
    line(ctx, 300, 404, 300, 352, '#0f0b22', 4);
    poly(ctx, [[252, 358], [348, 358], [300, 322]], '#c44b4b');
    poly(ctx, [[276, 358], [324, 358], [300, 322]], '#e8d8b8');
    if (!alt.has('cat-umbrella')) catSilhouette(ctx, 300, 396, 0.95, '#171233', false);
    shopper(ctx, 206, 404, '#31556e', '#f2c49b');
    shopper(ctx, 386, 408, '#8c2f4a', '#c98a5e');
    if (!alt.has('drum')) {
      ellipse(ctx, 520, 380, 22, 8, '#e8d8b8');
      ctx.fillStyle = '#8c2f4a';
      ctx.fillRect(498, 380, 44, 24);
      ellipse(ctx, 520, 404, 22, 7, '#6e2439');
      line(ctx, 506, 368, 522, 380, '#c9a86a', 3);
      line(ctx, 536, 366, 524, 380, '#c9a86a', 3);
    }
  },
};

function lantern(ctx, x, y, r, color) {
  const g = ctx.createRadialGradient(x, y, 2, x, y, r * 2.6);
  g.addColorStop(0, 'rgba(255,220,150,0.55)');
  g.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, r * 2.6, 0, Math.PI * 2); ctx.fill();
  ellipse(ctx, x, y, r, r * 1.18, color);
  line(ctx, x - r * 0.55, y - r * 1.05, x - r * 0.55, y + r * 1.05, 'rgba(0,0,0,0.22)', 1.6);
  line(ctx, x + r * 0.55, y - r * 1.05, x + r * 0.55, y + r * 1.05, 'rgba(0,0,0,0.22)', 1.6);
  ctx.fillStyle = '#3a2c22';
  ctx.fillRect(x - 5, y - r * 1.18 - 4, 10, 5);
  line(ctx, x, y + r * 1.18, x, y + r * 1.18 + 9, '#ffd678', 2.4);
}

function lanternString(ctx, x1, y1, x2, y2, alt) {
  ctx.strokeStyle = 'rgba(10,8,24,0.8)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 42, x2, y2);
  ctx.stroke();
  const colors = ['#e4572e', '#ffd678', '#e88ac0', '#5fb3cc', '#7ac74f', '#f08c2e'];
  for (let i = 1; i <= 6; i++) {
    const t = i / 7;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + 42) + t * t * y2;
    if (alt.has('missing-lantern') && Math.abs(x - 372) < 26) continue;
    const changed = alt.has('lantern-colour') && Math.abs(x - 196) < 26;
    lantern(ctx, x, y + 18, 13, changed ? '#7ac74f' : colors[i % colors.length]);
  }
}

function bunting(ctx, x1, y1, x2, y2) {
  const colors = ['#e4572e', '#ffd678', '#5fb3cc', '#e88ac0', '#7ac74f'];
  for (let i = 0; i < 7; i++) {
    const t = i / 7;
    const x = x1 + (x2 - x1) * t;
    const y = y1 + (y2 - y1) * t + Math.sin(t * Math.PI) * 16;
    poly(ctx, [[x, y], [x + 20, y + 3], [x + 10, y + 22]], colors[i % colors.length]);
  }
}

function stall(ctx, x, groundY, w, awning, stripe) {
  ctx.fillStyle = '#3a2a44';
  ctx.fillRect(x, groundY - 96, w, 96);
  for (let i = 0; i < 6; i++) {
    poly(ctx, [[x - 6 + i * (w + 12) / 6, groundY - 128], [x - 6 + (i + 1) * (w + 12) / 6, groundY - 128],
      [x + 2 + (i + 1) * (w - 4) / 6, groundY - 96], [x + 2 + i * (w - 4) / 6, groundY - 96]], i % 2 ? stripe : awning);
  }
  line(ctx, x + 8, groundY - 96, x + 8, groundY, '#241a33', 6);
  line(ctx, x + w - 8, groundY - 96, x + w - 8, groundY, '#241a33', 6);
  ctx.fillStyle = '#5f4028';
  ctx.fillRect(x + 4, groundY - 44, w - 8, 10);
}

function bowlStack(ctx, x, y) {
  for (let i = 0; i < 3; i++) {
    poly(ctx, [[x - 20, y - i * 13], [x + 20, y - i * 13], [x + 12, y + 9 - i * 13], [x - 12, y + 9 - i * 13]], i % 2 ? '#5fb3cc' : '#f2ead8');
  }
  ellipse(ctx, x, y - 28, 20, 5, '#f7c873');
}

function teapot(ctx, x, y, steam) {
  ellipse(ctx, x, y, 20, 15, '#31556e');
  poly(ctx, [[x + 16, y - 6], [x + 32, y - 14], [x + 18, y + 4]], '#31556e');
  ctx.strokeStyle = '#31556e';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(x - 20, y - 2, 10, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke();
  disc(ctx, x, y - 16, 5, '#ffd678');
  if (steam) {
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 3;
    for (const dx of [-8, 4]) {
      ctx.beginPath();
      ctx.moveTo(x + dx, y - 24);
      ctx.bezierCurveTo(x + dx - 7, y - 36, x + dx + 7, y - 44, x + dx, y - 56);
      ctx.stroke();
    }
  }
}

function stool(ctx, x, y) {
  ctx.fillStyle = '#8a623f';
  ctx.fillRect(x - 16, y - 24, 32, 7);
  line(ctx, x - 11, y - 17, x - 13, y, '#5f4028', 4);
  line(ctx, x + 11, y - 17, x + 13, y, '#5f4028', 4);
}

function crateRow(ctx, x, y, color) {
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = color;
    ctx.fillRect(x + i * 42, y, 38, 24);
    ctx.strokeStyle = 'rgba(0,0,0,0.4)';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + i * 42, y, 38, 24);
  }
}

function fruitPile(ctx, x, y, color) {
  const rows = [5, 4, 3];
  rows.forEach((n, row) => {
    for (let i = 0; i < n; i++) {
      disc(ctx, x + (i - (n - 1) / 2) * 17, y - row * 14, 9, color);
      disc(ctx, x + (i - (n - 1) / 2) * 17 - 3, y - row * 14 - 3, 2.6, 'rgba(255,255,255,0.55)');
    }
  });
}

function shopper(ctx, x, y, coat, skin) {
  disc(ctx, x, y - 52, 10, skin);
  poly(ctx, [[x - 13, y], [x + 13, y], [x + 9, y - 42], [x - 9, y - 42]], coat);
  line(ctx, x - 9, y - 34, x - 20, y - 14, coat, 6);
  line(ctx, x + 9, y - 34, x + 19, y - 18, coat, 6);
  ctx.fillStyle = '#ffd678';
  ctx.fillRect(x + 14, y - 20, 15, 18);
}

function starShape(ctx, x, y, r, color) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5;
    const rad = i % 2 ? r * 0.45 : r;
    pts.push([x + Math.cos(a) * rad, y + Math.sin(a) * rad]);
  }
  poly(ctx, pts, color);
}
