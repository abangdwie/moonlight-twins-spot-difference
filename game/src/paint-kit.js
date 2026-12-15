// Paint kit: shared vector-brush primitives every scene painter builds with.
// All coordinates are in a scene's own 560x430 picture space.

export function skyGradient(ctx, stops, w = 560, h = 430) {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

export function disc(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ring(ctx, x, y, r, color, width = 3) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
}

export function roundedRect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

export function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width = 3) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function ellipse(ctx, x, y, rx, ry, color, rot = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fill();
}

// Deterministic pseudo-random stream so both panels paint identical scatter.
export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function starField(ctx, seed, count, top, bottom, color = '#fff6d8') {
  const rnd = seeded(seed);
  for (let i = 0; i < count; i++) {
    const x = rnd() * 560;
    const y = top + rnd() * (bottom - top);
    const r = 0.8 + rnd() * 1.7;
    disc(ctx, x, y, r, color);
    if (r > 2.1) {
      line(ctx, x - 5, y, x + 5, y, color, 1);
      line(ctx, x, y - 5, x, y + 5, color, 1);
    }
  }
}

export function cloud(ctx, x, y, scale, color) {
  ellipse(ctx, x, y, 42 * scale, 15 * scale, color);
  ellipse(ctx, x - 26 * scale, y + 5 * scale, 28 * scale, 11 * scale, color);
  ellipse(ctx, x + 28 * scale, y + 5 * scale, 30 * scale, 12 * scale, color);
  ellipse(ctx, x + 2 * scale, y - 10 * scale, 26 * scale, 13 * scale, color);
}

export function crescentMoon(ctx, x, y, r, color, biteColor) {
  disc(ctx, x, y, r, color);
  disc(ctx, x + r * 0.45, y - r * 0.25, r * 0.85, biteColor);
}

export function pineTree(ctx, x, y, h, trunk = '#5a3d28', leaf = '#1f5c46') {
  ctx.fillStyle = trunk;
  ctx.fillRect(x - 3, y - h * 0.18, 6, h * 0.18);
  for (let i = 0; i < 3; i++) {
    const w = h * (0.42 - i * 0.09);
    const base = y - h * 0.12 - i * h * 0.26;
    poly(ctx, [[x - w / 2, base], [x + w / 2, base], [x, base - h * 0.42]], leaf);
  }
}

export function roundTree(ctx, x, y, r, leaf = '#2e7d4f', trunk = '#6b4630') {
  ctx.fillStyle = trunk;
  ctx.fillRect(x - 4, y - r * 0.9, 8, r * 0.9);
  disc(ctx, x, y - r * 1.25, r, leaf);
  disc(ctx, x - r * 0.65, y - r * 0.95, r * 0.62, leaf);
  disc(ctx, x + r * 0.65, y - r * 0.95, r * 0.62, leaf);
}

export function lampPost(ctx, x, y, h, lit = true, pole = '#2c2c3a') {
  line(ctx, x, y, x, y - h, pole, 5);
  line(ctx, x, y - h, x + 16, y - h, pole, 4);
  if (lit) {
    const g = ctx.createRadialGradient(x + 20, y - h + 8, 2, x + 20, y - h + 8, 34);
    g.addColorStop(0, 'rgba(255,214,120,0.85)');
    g.addColorStop(1, 'rgba(255,214,120,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x + 20, y - h + 8, 34, 0, Math.PI * 2);
    ctx.fill();
  }
  disc(ctx, x + 20, y - h + 8, 7, lit ? '#ffd678' : '#8a8fa3');
  ring(ctx, x + 20, y - h + 8, 7, pole, 2);
}

export function house(ctx, x, y, w, h, wall, roof, windows) {
  ctx.fillStyle = wall;
  ctx.fillRect(x, y - h, w, h);
  poly(ctx, [[x - 8, y - h], [x + w + 8, y - h], [x + w / 2, y - h - w * 0.42]], roof);
  ctx.fillStyle = '#4a3226';
  ctx.fillRect(x + w / 2 - 9, y - 34, 18, 34);
  disc(ctx, x + w / 2 + 5, y - 17, 2.4, '#ffd678');
  for (const win of windows) {
    ctx.fillStyle = win.lit ? '#ffd678' : '#31405c';
    ctx.fillRect(x + win.dx, y - h + win.dy, 16, 20);
    ctx.strokeStyle = 'rgba(20,16,33,0.55)';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + win.dx, y - h + win.dy, 16, 20);
    line(ctx, x + win.dx + 8, y - h + win.dy, x + win.dx + 8, y - h + win.dy + 20, 'rgba(20,16,33,0.55)', 2);
  }
}

export function flag(ctx, x, y, color, flip = 1) {
  line(ctx, x, y, x, y - 34, '#3a2c22', 3);
  poly(ctx, [[x, y - 34], [x + 26 * flip, y - 27], [x, y - 19]], color);
}

export function bird(ctx, x, y, scale, color = '#241d33') {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.4 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x - 7 * scale, y, 7 * scale, Math.PI * 1.15, Math.PI * 1.95);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 7 * scale, y, 7 * scale, Math.PI * 1.05, Math.PI * 1.85);
  ctx.stroke();
}

export function flowerPatch(ctx, seed, x, y, w, colors, count = 26) {
  const rnd = seeded(seed);
  for (let i = 0; i < count; i++) {
    const fx = x + rnd() * w;
    const fy = y + rnd() * 26;
    line(ctx, fx, fy + 8, fx, fy, '#2e7d4f', 2);
    disc(ctx, fx, fy - 2, 3.4, colors[i % colors.length]);
    disc(ctx, fx, fy - 2, 1.3, '#fff3c4');
  }
}

export function catSilhouette(ctx, x, y, scale, color = '#241d33', tailUp = true) {
  ellipse(ctx, x, y, 17 * scale, 10 * scale, color);
  disc(ctx, x + 15 * scale, y - 8 * scale, 8 * scale, color);
  poly(ctx, [[x + 9 * scale, y - 14 * scale], [x + 12 * scale, y - 22 * scale], [x + 15 * scale, y - 14 * scale]], color);
  poly(ctx, [[x + 16 * scale, y - 14 * scale], [x + 20 * scale, y - 22 * scale], [x + 22 * scale, y - 13 * scale]], color);
  ctx.strokeStyle = color;
  ctx.lineWidth = 4 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 15 * scale, y - 2 * scale);
  if (tailUp) ctx.quadraticCurveTo(x - 26 * scale, y - 16 * scale, x - 20 * scale, y - 28 * scale);
  else ctx.quadraticCurveTo(x - 28 * scale, y + 4 * scale, x - 34 * scale, y + 2 * scale);
  ctx.stroke();
  disc(ctx, x + 18 * scale, y - 9 * scale, 1.6 * scale, '#ffd678');
}

export function textLabel(ctx, txt, x, y, size, color, align = 'center', weight = 700) {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px Georgia, 'Times New Roman', serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(txt, x, y);
}
