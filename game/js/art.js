// Shared hand-drawn shapes for every Twin Ponds scene.
// All scenes are painted on an 800x600 canvas with plain Canvas 2D.

export const W = 800;
export const H = 600;

export function skyGradient(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

export function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color, rot = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fill();
}

export function roundRect(ctx, x, y, w, h, r, color) {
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
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function sun(ctx, x, y, r, color = "#ffd166") {
  const glow = ctx.createRadialGradient(x, y, r * 0.4, x, y, r * 3.2);
  glow.addColorStop(0, "rgba(255,209,102,.55)");
  glow.addColorStop(1, "rgba(255,209,102,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(x - r * 3.2, y - r * 3.2, r * 6.4, r * 6.4);
  circle(ctx, x, y, r, color);
  circle(ctx, x - r * 0.3, y - r * 0.3, r * 0.55, "rgba(255,255,255,.35)");
}

export function moon(ctx, x, y, r) {
  circle(ctx, x, y, r, "#f6ecd2");
  circle(ctx, x - r * 0.35, y - r * 0.15, r * 0.16, "#e3d3ac");
  circle(ctx, x + r * 0.25, y + r * 0.35, r * 0.12, "#e3d3ac");
  circle(ctx, x + r * 0.45, y - r * 0.4, r * 0.1, "#e3d3ac");
}

export function cloud(ctx, x, y, s, color = "rgba(255,255,255,.92)") {
  ctx.fillStyle = color;
  for (const [dx, dy, r] of [[0, 0, 34], [36, 6, 26], [-38, 8, 24], [12, -14, 26]]) {
    ctx.beginPath();
    ctx.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2);
    ctx.fill();
  }
  roundRect(ctx, x - 58 * s, y - 2 * s, 118 * s, 26 * s, 13 * s, color);
}

export function bird(ctx, x, y, s, color = "#274156") {
  ctx.strokeStyle = color;
  ctx.lineWidth = 3.4 * s;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(x - 13 * s, y, 13 * s, Math.PI * 1.15, Math.PI * 1.95);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 13 * s, y, 13 * s, Math.PI * 1.05, Math.PI * 1.85);
  ctx.stroke();
}

export function star(ctx, x, y, r, color = "#fff3c4") {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 === 0 ? r : r * 0.45;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

export function tree(ctx, x, y, s, leaf = "#2e8b57", trunk = "#7a4a2b") {
  roundRect(ctx, x - 7 * s, y - 78 * s, 14 * s, 82 * s, 6 * s, trunk);
  circle(ctx, x, y - 118 * s, 52 * s, leaf);
  circle(ctx, x - 42 * s, y - 88 * s, 36 * s, leaf);
  circle(ctx, x + 42 * s, y - 88 * s, 36 * s, leaf);
  circle(ctx, x - 18 * s, y - 132 * s, 20 * s, "rgba(255,255,255,.16)");
}

export function pine(ctx, x, y, s, color = "#1f6f5b") {
  roundRect(ctx, x - 6 * s, y - 34 * s, 12 * s, 38 * s, 4 * s, "#6b4226");
  for (let i = 0; i < 3; i++) {
    const w = (64 - i * 15) * s;
    const top = y - (150 - i * 38) * s;
    poly(ctx, [[x - w / 2, top + 58 * s], [x + w / 2, top + 58 * s], [x, top]], color);
  }
}

export function house(ctx, x, y, w, h, wall, roof) {
  roundRect(ctx, x, y, w, h, 6, wall);
  poly(ctx, [[x - 12, y + 4], [x + w + 12, y + 4], [x + w / 2, y - h * 0.52]], roof);
  roundRect(ctx, x + w * 0.4, y + h * 0.42, w * 0.2, h * 0.58, 5, "#6b4226");
  circle(ctx, x + w * 0.55, y + h * 0.72, 3.5, "#ffd166");
}

export function windowLit(ctx, x, y, w, h, lit = true) {
  roundRect(ctx, x - 3, y - 3, w + 6, h + 6, 5, "#ffffff");
  roundRect(ctx, x, y, w, h, 3, lit ? "#ffd166" : "#33566e");
  line(ctx, x + w / 2, y, x + w / 2, y + h, "rgba(255,255,255,.85)", 3);
  line(ctx, x, y + h / 2, x + w, y + h / 2, "rgba(255,255,255,.85)", 3);
}

export function boat(ctx, x, y, s, hull, sail = "#ffffff") {
  poly(ctx, [[x - 62 * s, y], [x + 62 * s, y], [x + 42 * s, y + 30 * s], [x - 42 * s, y + 30 * s]], hull);
  roundRect(ctx, x - 62 * s, y - 8 * s, 124 * s, 10 * s, 5 * s, "#8a5a33");
  line(ctx, x, y - 6 * s, x, y - 108 * s, "#6b4226", 5 * s);
  poly(ctx, [[x + 6 * s, y - 104 * s], [x + 6 * s, y - 14 * s], [x + 52 * s, y - 14 * s]], sail);
  poly(ctx, [[x - 6 * s, y - 92 * s], [x - 6 * s, y - 14 * s], [x - 42 * s, y - 14 * s]], "rgba(255,255,255,.82)");
}

export function lantern(ctx, x, y, s, color = "#ff8c42") {
  line(ctx, x, y - 34 * s, x, y - 16 * s, "rgba(20,30,50,.7)", 2.5 * s);
  const glow = ctx.createRadialGradient(x, y, 4, x, y, 52 * s);
  glow.addColorStop(0, "rgba(255,180,84,.5)");
  glow.addColorStop(1, "rgba(255,180,84,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(x - 52 * s, y - 52 * s, 104 * s, 104 * s);
  ellipse(ctx, x, y, 20 * s, 25 * s, color);
  ellipse(ctx, x, y, 11 * s, 25 * s, "rgba(255,255,255,.28)");
  roundRect(ctx, x - 11 * s, y - 29 * s, 22 * s, 7 * s, 3 * s, "#8a3324");
  roundRect(ctx, x - 11 * s, y + 22 * s, 22 * s, 7 * s, 3 * s, "#8a3324");
  line(ctx, x, y + 29 * s, x, y + 44 * s, "#c0392b", 3 * s);
}

export function flower(ctx, x, y, s, petal, center = "#ffd166") {
  line(ctx, x, y, x, y - 26 * s, "#2e8b57", 3.5 * s);
  ellipse(ctx, x - 9 * s, y - 12 * s, 10 * s, 5 * s, "#37a86b", -0.6);
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    circle(ctx, x + Math.cos(a) * 11 * s, y - 34 * s + Math.sin(a) * 11 * s, 9 * s, petal);
  }
  circle(ctx, x, y - 34 * s, 7.5 * s, center);
}

export function butterfly(ctx, x, y, s, color) {
  ellipse(ctx, x - 16 * s, y - 8 * s, 17 * s, 11 * s, color, -0.55);
  ellipse(ctx, x + 16 * s, y - 8 * s, 17 * s, 11 * s, color, 0.55);
  ellipse(ctx, x - 13 * s, y + 10 * s, 13 * s, 9 * s, color, 0.5);
  ellipse(ctx, x + 13 * s, y + 10 * s, 13 * s, 9 * s, color, -0.5);
  ellipse(ctx, x, y, 4.5 * s, 17 * s, "#263238");
  line(ctx, x, y - 14 * s, x - 12 * s, y - 28 * s, "#263238", 2.4 * s);
  line(ctx, x, y - 14 * s, x + 12 * s, y - 28 * s, "#263238", 2.4 * s);
  circle(ctx, x - 17 * s, y - 9 * s, 4 * s, "rgba(255,255,255,.75)");
  circle(ctx, x + 17 * s, y - 9 * s, 4 * s, "rgba(255,255,255,.75)");
}

export function fish(ctx, x, y, s, color, flip = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip * s, s);
  ellipse(ctx, 0, 0, 42, 20, color);
  poly(ctx, [[-38, 0], [-66, -24], [-66, 24]], color);
  poly(ctx, [[-6, -16], [16, -34], [24, -12]], "rgba(255,255,255,.35)");
  circle(ctx, 24, -5, 5, "#ffffff");
  circle(ctx, 25, -5, 2.8, "#10233b");
  ctx.strokeStyle = "rgba(255,255,255,.65)";
  ctx.lineWidth = 4;
  for (const dx of [-16, 2]) {
    ctx.beginPath();
    ctx.arc(dx, 0, 15, -1.1, 1.1);
    ctx.stroke();
  }
  ctx.restore();
}

export function cat(ctx, x, y, s, color = "#f4a261") {
  ellipse(ctx, x, y, 34 * s, 24 * s, color);
  circle(ctx, x + 30 * s, y - 24 * s, 21 * s, color);
  poly(ctx, [[x + 15 * s, y - 38 * s], [x + 20 * s, y - 58 * s], [x + 31 * s, y - 42 * s]], color);
  poly(ctx, [[x + 34 * s, y - 42 * s], [x + 45 * s, y - 58 * s], [x + 48 * s, y - 36 * s]], color);
  circle(ctx, x + 24 * s, y - 26 * s, 3 * s, "#10233b");
  circle(ctx, x + 39 * s, y - 26 * s, 3 * s, "#10233b");
  poly(ctx, [[x + 30 * s, y - 18 * s], [x + 35 * s, y - 18 * s], [x + 32.5 * s, y - 14 * s]], "#d96c6c");
  ctx.strokeStyle = color;
  ctx.lineWidth = 9 * s;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(x - 38 * s, y - 8 * s, 24 * s, Math.PI * 0.4, Math.PI * 1.45);
  ctx.stroke();
  for (const dx of [-18, 14]) roundRect(ctx, x + dx * s, y + 14 * s, 10 * s, 20 * s, 5 * s, color);
}

export function waves(ctx, y, color, count = 9, amp = 7) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  for (let i = 0; i < count; i++) {
    const x = 42 + i * 86 + (i % 2) * 22;
    ctx.beginPath();
    ctx.arc(x, y + (i % 3) * 17, 24, Math.PI * 1.08, Math.PI * 1.72);
    ctx.stroke();
  }
  void amp;
}

export function grassTuft(ctx, x, y, s, color = "#37a86b") {
  ctx.strokeStyle = color;
  ctx.lineWidth = 3.4 * s;
  ctx.lineCap = "round";
  for (const dx of [-12, -5, 2, 9, 15]) {
    ctx.beginPath();
    ctx.moveTo(x + dx * s, y);
    ctx.quadraticCurveTo(x + dx * 1.5 * s, y - 20 * s, x + dx * 1.9 * s, y - 32 * s);
    ctx.stroke();
  }
}

export function bookSpines(ctx, x, y, widths, colors, h = 92) {
  let cx = x;
  widths.forEach((w, i) => {
    roundRect(ctx, cx, y - h + (i % 3) * 5, w, h - (i % 3) * 5, 4, colors[i % colors.length]);
    roundRect(ctx, cx + 4, y - h + 14 + (i % 3) * 5, w - 8, 5, 2, "rgba(255,255,255,.55)");
    roundRect(ctx, cx + 4, y - 20, w - 8, 5, 2, "rgba(255,255,255,.4)");
    cx += w + 4;
  });
  return cx;
}
