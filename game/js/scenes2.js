// Scenes 4-6: the Alpine Cabin, the Coral Reef, and the Clockwork Library.
import {
  W, H, skyGradient, circle, ellipse, roundRect, poly, line, sun, moon,
  cloud, bird, star, tree, pine, house, windowLit, lantern, flower,
  fish, cat, bookSpines, grassTuft,
} from "./art.js";

export function paintAlpineCabin(ctx, side) {
  const twin = side === 1;
  skyGradient(ctx, [[0, "#a8d8f0"], [0.5, "#e3f2fb"], [1, "#ffffff"]]);
  sun(ctx, 112, 96, 42, "#ffe29a");
  cloud(ctx, 330, 84, 0.9);
  cloud(ctx, 620, 66, 0.7, "rgba(255,255,255,.85)");
  bird(ctx, 470, 140, 0.85, "#33566e");
  if (!twin) bird(ctx, 528, 116, 0.7, "#33566e");

  // peaks
  const peak = (x, base, h, w, rock) => {
    poly(ctx, [[x - w / 2, base], [x + w / 2, base], [x, base - h]], rock);
    poly(ctx, [[x - w * 0.17, base - h * 0.68], [x + w * 0.17, base - h * 0.68], [x, base - h]], "#ffffff");
    poly(ctx, [[x - w * 0.17, base - h * 0.68], [x, base - h * 0.56], [x + w * 0.17, base - h * 0.68]], "#eef6fb");
  };
  peak(150, 400, 250, 330, "#7d9bb3");
  peak(430, 410, 310, 400, "#6888a3");
  peak(690, 400, 235, 320, "#7d9bb3");
  ellipse(ctx, 400, 640, 520, 190, "#f4f9fc");
  ellipse(ctx, 120, 600, 300, 110, "#e8f2f8");
  ellipse(ctx, 700, 606, 300, 112, "#eef6fb");

  pine(ctx, 72, 500, 1.15);
  pine(ctx, 138, 528, 0.9, "#2a7f62");
  pine(ctx, 716, 506, 1.1);
  pine(ctx, 648, 536, 0.85, "#2a7f62");
  pine(ctx, 596, 478, 0.66);

  // cabin
  roundRect(ctx, 292, 372, 216, 128, 8, "#8a5a33");
  for (let i = 0; i < 5; i++) line(ctx, 296, 396 + i * 24, 504, 396 + i * 24, "rgba(80,45,20,.45)", 4);
  poly(ctx, [[268, 382], [532, 382], [400, 282]], "#6d4c41");
  poly(ctx, [[268, 382], [532, 382], [512, 362], [288, 362]], "#ffffff");
  poly(ctx, [[352, 318], [448, 318], [400, 282]], "#ffffff");
  roundRect(ctx, 452, 292, 30, 62, 5, "#8d6e63");
  roundRect(ctx, 446, 284, 42, 14, 5, "#ffffff");
  if (!twin) {
    circle(ctx, 474, 258, 15, "rgba(255,255,255,.9)");
    circle(ctx, 492, 232, 19, "rgba(255,255,255,.8)");
    circle(ctx, 516, 202, 24, "rgba(255,255,255,.65)");
  }
  windowLit(ctx, 318, 404, 42, 46, true);
  windowLit(ctx, 440, 404, 42, 46, !twin);
  roundRect(ctx, 380, 404, 42, 96, 7, "#5d4037");
  circle(ctx, 412, 452, 4, "#ffd166");
  if (!twin) {
    // wreath on the door
    ctx.strokeStyle = "#2e8b57";
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.arc(401, 428, 15, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      circle(ctx, 401 + Math.cos(a) * 15, 428 + Math.sin(a) * 15, 4, "#e63946");
    }
  }
  lantern(ctx, 348, 382, 0.62, "#ffb703");
  lantern(ctx, 458, 382, 0.62, twin ? "#00bbf9" : "#ffb703");

  // snowman
  circle(ctx, 196, 528, 42, "#ffffff");
  circle(ctx, 196, 462, 30, "#ffffff");
  circle(ctx, 186, 456, 4, "#10233b");
  circle(ctx, 206, 456, 4, "#10233b");
  poly(ctx, [[196, 464], [196, 472], [224, 468]], "#ff8c42");
  roundRect(ctx, 172, 478, 48, 13, 6, twin ? "#2a9d8f" : "#e63946");
  roundRect(ctx, 184, 486, 15, 34, 6, twin ? "#2a9d8f" : "#e63946");
  circle(ctx, 196, 516, 5, "#10233b");
  circle(ctx, 196, 540, 5, "#10233b");
  line(ctx, 164, 512, 118, 478, "#6b4226", 6);
  line(ctx, 228, 512, 272, 484, "#6b4226", 6);

  // sled, skis and footprints
  roundRect(ctx, 548, 548, 118, 13, 6, twin ? "#7c4d9e" : "#c75146");
  line(ctx, 560, 548, 560, 570, "#6b4226", 6);
  line(ctx, 648, 548, 648, 570, "#6b4226", 6);
  line(ctx, 544, 574, 676, 574, "#8a5a33", 6);
  ctx.strokeStyle = "#2a6f97";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(286, 566); ctx.lineTo(392, 546); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(292, 582); ctx.lineTo(398, 562); ctx.stroke();
  for (let i = 0; i < 5; i++) {
    ellipse(ctx, 430 + i * 26, 536 + (i % 2) * 16, 10, 5, "rgba(140,175,200,.55)", 0.5);
  }
  if (!twin) pine(ctx, 248, 470, 0.62, "#2a7f62");
  if (!twin) cat(ctx, 616, 478, 0.72, "#f4a261");
}

export function paintCoralReef(ctx, side) {
  const twin = side === 1;
  const sea = ctx.createLinearGradient(0, 0, 0, H);
  sea.addColorStop(0, "#37c8d9");
  sea.addColorStop(0.55, "#1b8fb5");
  sea.addColorStop(1, "#0d5e86");
  ctx.fillStyle = sea;
  ctx.fillRect(0, 0, W, H);
  // light rays
  ctx.fillStyle = "rgba(255,255,255,.13)";
  for (const x of [90, 260, 470, 650]) {
    poly(ctx, [[x, 0], [x + 54, 0], [x + 150, 430], [x + 30, 430]], "rgba(255,255,255,.12)");
  }
  ellipse(ctx, 400, 640, 520, 130, "#f2d492");
  ellipse(ctx, 130, 612, 260, 86, "#eac987");
  ellipse(ctx, 690, 616, 270, 90, "#f6dd9f");

  // distant rocks and kelp
  ellipse(ctx, 96, 512, 110, 74, "#5b7d8a");
  ellipse(ctx, 712, 500, 120, 86, "#54788a");
  const kelp = (x, h, color) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = 13;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x, 600);
    ctx.bezierCurveTo(x - 26, 600 - h * 0.35, x + 26, 600 - h * 0.65, x - 8, 600 - h);
    ctx.stroke();
  };
  kelp(58, 250, "#1f9d74");
  kelp(96, 190, "#27ae7d");
  kelp(736, 262, "#1f9d74");
  kelp(696, 196, "#27ae7d");
  if (!twin) kelp(650, 150, "#2fbf8f");

  // corals
  const branchCoral = (x, y, s, color) => {
    ctx.strokeStyle = color;
    ctx.lineCap = "round";
    const branch = (bx, by, len, angle, wdt, depth) => {
      if (depth === 0 || len < 9) { circle(ctx, bx, by, wdt * 0.75, color); return; }
      const ex = bx + Math.cos(angle) * len;
      const ey = by + Math.sin(angle) * len;
      ctx.lineWidth = wdt;
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(ex, ey); ctx.stroke();
      branch(ex, ey, len * 0.72, angle - 0.5, wdt * 0.74, depth - 1);
      branch(ex, ey, len * 0.72, angle + 0.45, wdt * 0.74, depth - 1);
    };
    branch(x, y, 52 * s, -Math.PI / 2, 15 * s, 4);
  };
  branchCoral(168, 566, 1, twin ? "#00bbf9" : "#ff6b9d");
  branchCoral(612, 574, 0.88, "#ff9f1c");
  branchCoral(402, 586, 0.66, "#f15bb5");
  // anemone
  for (let i = 0; i < 13; i++) {
    const a = Math.PI + (i / 12) * Math.PI;
    line(ctx, 292, 556, 292 + Math.cos(a) * 44, 556 + Math.sin(a) * 40, twin ? "#7bf1a8" : "#b388ff", 8);
    circle(ctx, 292 + Math.cos(a) * 46, 556 + Math.sin(a) * 42, 7, "#d7b8ff");
  }
  ellipse(ctx, 292, 562, 42, 18, "#7c4d9e");
  // brain coral and starfish
  circle(ctx, 500, 548, 42, "#ffb703");
  ctx.strokeStyle = "#e08e00";
  ctx.lineWidth = 5;
  for (const r of [30, 20, 11]) { ctx.beginPath(); ctx.arc(500, 548, r, 0.4, Math.PI * 1.75); ctx.stroke(); }
  star(ctx, 356, 560, 30, twin ? "#2a9d8f" : "#ff8c42");
  circle(ctx, 356, 560, 6, "rgba(255,255,255,.7)");
  // shells
  const shell = (x, y, s, color) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, 26 * s, Math.PI, 0);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,.65)";
    ctx.lineWidth = 3.5 * s;
    for (const dx of [-16, -6, 5, 15]) line(ctx, x, y, x + dx * s, y - 24 * s, "rgba(255,255,255,.6)", 3 * s);
  };
  shell(96, 574, 1, "#ffd6e0");
  shell(700, 582, 0.85, "#ffe5b4");
  if (!twin) shell(452, 584, 0.72, "#cdb4f6");

  // treasure chest
  roundRect(ctx, 548, 500, 104, 58, 8, "#8a5a33");
  ctx.fillStyle = "#a9713d";
  ctx.beginPath();
  ctx.arc(600, 502, 52, Math.PI, 0);
  ctx.fill();
  roundRect(ctx, 548, 494, 104, 14, 6, "#6b4226");
  roundRect(ctx, 588, 492, 24, 34, 6, "#ffd166");
  circle(ctx, 600, 506, 6, "#8a5a00");
  if (!twin) {
    circle(ctx, 566, 486, 11, "#ffd166");
    circle(ctx, 592, 478, 12, "#ffe29a");
    circle(ctx, 620, 486, 11, "#ffd166");
  }

  // turtle
  ellipse(ctx, 612, 176, 72, 44, "#2e9e62");
  ellipse(ctx, 612, 168, 54, 32, "#43b581");
  for (const [dx, dy] of [[-26, -8], [4, -16], [30, -4], [-8, 12], [22, 12]]) {
    poly(ctx, [[612 + dx - 13, 168 + dy], [612 + dx + 13, 168 + dy], [612 + dx + 7, 168 + dy + 15], [612 + dx - 7, 168 + dy + 15]], "rgba(20,90,55,.5)");
  }
  circle(ctx, 692, 162, 20, "#57cc99");
  circle(ctx, 698, 156, 4, "#10233b");
  ellipse(ctx, 566, 216, 30, 13, "#57cc99", 0.7);
  ellipse(ctx, 660, 218, 30, 13, "#57cc99", -0.7);

  fish(ctx, 210, 180, 1, "#ff9f1c", 1);
  fish(ctx, 330, 128, 0.78, twin ? "#f15bb5" : "#00bbf9", 1);
  fish(ctx, 150, 300, 0.86, "#fee440", 1);
  fish(ctx, 470, 300, 0.92, "#ff6b9d", -1);
  if (!twin) fish(ctx, 560, 392, 0.7, "#7bf1a8", -1);
  fish(ctx, 262, 404, 0.66, "#6ecbff", 1);

  // bubbles and a jellyfish
  const bubbles = [[120, 120, 10], [142, 84, 7], [398, 210, 8], [420, 168, 6], [716, 320, 9], [692, 282, 6], [512, 96, 7]];
  bubbles.forEach(([x, y, r], i) => {
    if (twin && i === 4) return;
    ctx.strokeStyle = "rgba(255,255,255,.85)";
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
    circle(ctx, x - r * 0.35, y - r * 0.35, r * 0.28, "rgba(255,255,255,.9)");
  });
  ctx.fillStyle = twin ? "rgba(110,203,255,.82)" : "rgba(255,168,211,.82)";
  ctx.beginPath();
  ctx.arc(96, 196, 36, Math.PI, 0);
  ctx.quadraticCurveTo(96, 224, 60, 196);
  ctx.fill();
  ctx.strokeStyle = twin ? "rgba(110,203,255,.85)" : "rgba(255,168,211,.85)";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  for (const dx of [-24, -8, 8, 24]) {
    ctx.beginPath();
    ctx.moveTo(96 + dx, 214);
    ctx.bezierCurveTo(96 + dx - 12, 246, 96 + dx + 12, 272, 96 + dx - 4, 306);
    ctx.stroke();
  }
}

export function paintClockworkLibrary(ctx, side) {
  const twin = side === 1;
  skyGradient(ctx, [[0, "#3b2d4f"], [0.6, "#54406b"], [1, "#6d5578"]]);
  // arched window with night sky
  roundRect(ctx, 316, 46, 168, 252, 80, "#1d2748");
  moon(ctx, 438, 112, 27);
  for (const [x, y] of [[352, 92], [388, 150], [348, 196], [452, 196], [408, 238]]) {
    star(ctx, x, y, 7, "#fff3c4");
  }
  if (!twin) star(ctx, 366, 262, 9, "#ffd166");
  ctx.strokeStyle = "#c9a86a";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.roundRect(316, 46, 168, 252, 80);
  ctx.stroke();
  line(ctx, 400, 46, 400, 298, "#c9a86a", 6);
  line(ctx, 316, 172, 484, 172, "#c9a86a", 6);

  // wall clock
  circle(ctx, 400, 356, 52, "#f6ecd2");
  ctx.strokeStyle = "#8a5a33";
  ctx.lineWidth = 9;
  ctx.beginPath(); ctx.arc(400, 356, 52, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    line(ctx, 400 + Math.cos(a) * 40, 356 + Math.sin(a) * 40, 400 + Math.cos(a) * 47, 356 + Math.sin(a) * 47, "#5d4037", 4);
  }
  line(ctx, 400, 356, 400, 322, "#10233b", 7);
  line(ctx, 400, 356, twin ? 374 : 428, twin ? 376 : 342, "#10233b", 6);
  circle(ctx, 400, 356, 7, "#c75146");

  // gears
  const gear = (x, y, r, teeth, color, hole) => {
    ctx.fillStyle = color;
    for (let i = 0; i < teeth; i++) {
      const a = (i / teeth) * Math.PI * 2;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(a);
      roundRect(ctx, r - 4, -7, 16, 14, 4, color);
      ctx.restore();
    }
    circle(ctx, x, y, r, color);
    circle(ctx, x, y, r * 0.42, hole);
    circle(ctx, x, y, r * 0.18, color);
  };
  gear(118, 118, 46, 10, "#c9a86a", "#3b2d4f");
  gear(196, 76, 30, 8, twin ? "#7bf1a8" : "#a8dadc", "#3b2d4f");
  gear(688, 108, 50, 11, "#b08968", "#3b2d4f");
  gear(606, 66, 28, 8, "#e9c46a", "#3b2d4f");

  // bookcases
  const shelf = (x, y, w) => {
    roundRect(ctx, x, y, w, 318, 10, "#5d4037");
    roundRect(ctx, x + 12, y + 12, w - 24, 294, 8, "#3e2723");
    for (let row = 0; row < 3; row++) {
      const base = y + 104 + row * 100;
      roundRect(ctx, x + 8, base, w - 16, 12, 5, "#8a5a33");
    }
  };
  shelf(36, 196, 218);
  shelf(546, 196, 218);
  const palette = ["#c75146", "#2a9d8f", "#e9c46a", "#457b9d", "#9b5de5", "#f4845f", "#43aa8b"];
  bookSpines(ctx, 56, 300, [24, 18, 28, 20, 24, 18, 26, 20], palette, 88);
  bookSpines(ctx, 56, 400, [20, 26, 18, 24, 28, 18, 22], palette.slice(2), 86);
  if (!twin) bookSpines(ctx, 196, 400, [22], ["#ffd166"], 92);
  bookSpines(ctx, 56, 500, [26, 20, 18, 28, 22, 24, 18], palette.slice(4), 88);
  bookSpines(ctx, 566, 300, [22, 28, 18, 24, 20, 26, 18], palette.slice(1), 88);
  bookSpines(ctx, 566, 400, [26, 18, 24, 20, 28, 18, 22], palette.slice(3), 86);
  bookSpines(ctx, 566, 500, [20, 24, 28, 18, 22, 26, 18], palette, 88);

  // floor, rug and reading table
  roundRect(ctx, 0, 514, W, 86, 0, "#4a3358");
  ellipse(ctx, 400, 562, 230, 38, "#7c4d9e");
  ellipse(ctx, 400, 562, 178, 27, "#9b5de5");
  ellipse(ctx, 400, 562, 118, 17, "#c77dff");
  roundRect(ctx, 306, 478, 188, 18, 8, "#8a5a33");
  roundRect(ctx, 326, 496, 16, 52, 6, "#6d4c41");
  roundRect(ctx, 458, 496, 16, 52, 6, "#6d4c41");
  // open book
  poly(ctx, [[400, 452], [344, 438], [344, 478], [400, 490]], "#fff8e7");
  poly(ctx, [[400, 452], [456, 438], [456, 478], [400, 490]], "#fdf0d5");
  line(ctx, 400, 452, 400, 490, "#c9a86a", 4);
  for (let i = 0; i < 3; i++) {
    line(ctx, 356, 452 + i * 9, 388, 458 + i * 9, "rgba(90,70,50,.55)", 3);
    line(ctx, 412, 458 + i * 9, 444, 452 + i * 9, "rgba(90,70,50,.55)", 3);
  }
  // lamp
  line(ctx, 486, 478, 486, 410, "#c9a86a", 7);
  poly(ctx, [[452, 414], [520, 414], [500, 372], [472, 372]], twin ? "#2a9d8f" : "#e76f51");
  circle(ctx, 486, 424, 26, "rgba(255,209,102,.35)");

  // globe, teapot, owl and cat
  circle(ctx, 292, 452, 34, "#457b9d");
  ellipse(ctx, 278, 440, 17, 11, twin ? "#ffb703" : "#43aa8b", -0.5);
  ellipse(ctx, 306, 464, 15, 10, "#43aa8b", 0.4);
  poly(ctx, [[292, 486], [268, 516], [316, 516]], "#8a5a33");
  ellipse(ctx, 522, 462, 30, 22, twin ? "#f15bb5" : "#6ecbff");
  poly(ctx, [[496, 456], [472, 442], [478, 466]], twin ? "#f15bb5" : "#6ecbff");
  circle(ctx, 522, 438, 8, "#ffd166");
  const owl = (x, y, s) => {
    ellipse(ctx, x, y, 27 * s, 34 * s, "#8a5a33");
    ellipse(ctx, x, y + 12 * s, 17 * s, 20 * s, "#e9d8b4");
    circle(ctx, x - 11 * s, y - 14 * s, 10 * s, "#ffffff");
    circle(ctx, x + 11 * s, y - 14 * s, 10 * s, "#ffffff");
    circle(ctx, x - 11 * s, y - 14 * s, 4.5 * s, "#10233b");
    if (twin) line(ctx, x + 5 * s, y - 14 * s, x + 17 * s, y - 14 * s, "#10233b", 3.4 * s); else circle(ctx, x + 11 * s, y - 14 * s, 4.5 * s, "#10233b");
    poly(ctx, [[x - 6 * s, y - 4 * s], [x + 6 * s, y - 4 * s], [x, y + 5 * s]], "#ffb703");
    poly(ctx, [[x - 24 * s, y - 28 * s], [x - 14 * s, y - 44 * s], [x - 6 * s, y - 28 * s]], "#8a5a33");
    poly(ctx, [[x + 24 * s, y - 28 * s], [x + 14 * s, y - 44 * s], [x + 6 * s, y - 28 * s]], "#8a5a33");
  };
  owl(150, 160, 1);
  if (!twin) cat(ctx, 650, 540, 0.82, "#3d405b");
  lantern(ctx, 262, 250, 0.72, "#ffb703");
  lantern(ctx, 540, 250, 0.72, twin ? "#7bf1a8" : "#ff8c42");
  flower(ctx, 330, 548, 0.8, "#ff8fab");
  grassTuft(ctx, 468, 552, 0.9, "#43aa8b");
  void tree;
}
