// Scenes 1-3: Dawn Harbor, the Glasshouse, and the Night Market.
// Each painter receives side 0 (original) or 1 (twin); the twin
// changes exactly the details listed for that level in levels.js.
import {
  W, H, skyGradient, circle, ellipse, roundRect, poly, line, sun, moon,
  cloud, bird, star, tree, house, windowLit, boat, lantern, flower,
  butterfly, cat, waves, grassTuft,
} from "./art.js";

export function paintDawnHarbor(ctx, side) {
  const twin = side === 1;
  skyGradient(ctx, [[0, "#8fd0f2"], [0.45, "#cdeffd"], [0.72, "#ffe8c7"], [1, "#ffd9a8"]]);
  sun(ctx, 652, 108, twin ? 40 : 48);
  cloud(ctx, 250, 92, 1);
  cloud(ctx, 470, 66, 0.72, "rgba(255,255,255,.82)");
  cloud(ctx, 96, 150, 0.6, "rgba(255,255,255,.75)");
  bird(ctx, 408, 128, 1);
  bird(ctx, 462, 104, 0.8);
  if (!twin) bird(ctx, 522, 140, 0.9);
  bird(ctx, 356, 164, 0.65);

  // distant headland and town
  poly(ctx, [[0, 348], [150, 292], [330, 348], [520, 306], [800, 352], [800, 430], [0, 430]], "#7fb069");
  poly(ctx, [[0, 378], [220, 336], [470, 380], [800, 344], [800, 440], [0, 440]], "#5da271");
  house(ctx, 548, 300, 86, 72, "#fff3d6", "#c75146");
  windowLit(ctx, 566, 322, 20, 24, true);
  windowLit(ctx, 598, 322, 20, 24, !twin);
  house(ctx, 648, 318, 74, 60, "#ffe0ec", "#7c4d9e");
  windowLit(ctx, 674, 338, 20, 22, true);
  tree(ctx, 520, 386, 0.72);
  tree(ctx, 742, 392, 0.62, "#2f9e6e");

  // lighthouse on its rock
  poly(ctx, [[42, 430], [196, 430], [168, 372], [74, 372]], "#8d99ae");
  poly(ctx, [[82, 378], [158, 378], [148, 218], [92, 218]], "#ffffff");
  poly(ctx, [[88, 330], [152, 330], [149, 288], [91, 288]], twin ? "#2a9d8f" : "#e63946");
  poly(ctx, [[93, 252], [147, 252], [148, 218], [92, 218]], twin ? "#2a9d8f" : "#e63946");
  roundRect(ctx, 84, 196, 72, 24, 6, "#274156");
  roundRect(ctx, 102, 162, 36, 38, 5, "#ffd166");
  line(ctx, 120, 162, 120, 200, "#274156", 4);
  poly(ctx, [[96, 164], [144, 164], [120, 132]], "#274156");
  {
    const beam = ctx.createLinearGradient(138, 180, 360, 150);
    beam.addColorStop(0, "rgba(255,230,150,.5)");
    beam.addColorStop(1, "rgba(255,230,150,0)");
    ctx.fillStyle = beam;
    poly(ctx, [[138, 166], [372, 128], [372, 196], [138, 196]], "rgba(255,230,150,.28)");
  }
  roundRect(ctx, 108, 338, 24, 40, 10, "#274156");

  // sea
  const sea = ctx.createLinearGradient(0, 420, 0, H);
  sea.addColorStop(0, "#37b6c9");
  sea.addColorStop(1, "#147d9e");
  ctx.fillStyle = sea;
  ctx.fillRect(0, 420, W, H - 420);
  ellipse(ctx, 652, 452, 120, 13, "rgba(255,209,102,.4)");
  waves(ctx, 452, "rgba(255,255,255,.55)");
  waves(ctx, 520, "rgba(255,255,255,.38)", 8);

  boat(ctx, 330, 452, 1.05, "#c75146", twin ? "#ffd166" : "#ffffff");
  poly(ctx, [[330, 338], [330, 316], [358, 327]], twin ? "#2a9d8f" : "#e63946");
  boat(ctx, 560, 492, 0.72, "#2a6f97", "#ffffff");
  poly(ctx, [[560, 414], [560, 398], [580, 406]], "#ffd166");

  // dock, crates, buoy and the harbor cat
  roundRect(ctx, 0, 520, 300, 18, 6, "#8a5a33");
  for (let i = 0; i < 6; i++) roundRect(ctx, 18 + i * 48, 536, 12, 52, 4, "#6b4226");
  roundRect(ctx, 36, 478, 52, 44, 5, "#c98a4b");
  line(ctx, 36, 478, 88, 522, "#8a5a33", 4);
  line(ctx, 88, 478, 36, 522, "#8a5a33", 4);
  roundRect(ctx, 96, 492, 42, 30, 5, "#a9713d");
  if (!twin) cat(ctx, 205, 492, 0.82, "#f4a261");
  circle(ctx, 700, 512, 24, twin ? "#7c4d9e" : "#e63946");
  roundRect(ctx, 678, 502, 44, 12, 6, "#ffffff");
  roundRect(ctx, 692, 476, 16, 16, 4, "#274156");
  ellipse(ctx, 700, 540, 34, 8, "rgba(255,255,255,.35)");
}

export function paintGlasshouse(ctx, side) {
  const twin = side === 1;
  skyGradient(ctx, [[0, "#dff5e9"], [0.55, "#f4fbef"], [1, "#e7f3d8"]]);
  sun(ctx, 716, 84, 38, "#ffe29a");
  cloud(ctx, 150, 76, 0.8, "rgba(255,255,255,.85)");

  // glass dome ribs
  ctx.strokeStyle = "rgba(70,140,150,.45)";
  ctx.lineWidth = 6;
  for (const x of [70, 210, 400, 590, 730]) {
    ctx.beginPath();
    ctx.moveTo(x, 600);
    ctx.quadraticCurveTo(400 + (x - 400) * 0.35, 40, 400, 26);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(400, 600, 560, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(400, 600, 430, Math.PI * 1.1, Math.PI * 1.9);
  ctx.stroke();
  if (!twin) star(ctx, 612, 168, 17, "#ffffff");
  circle(ctx, 612, 168, 5, "rgba(255,255,255,.9)");

  // back planting beds
  ellipse(ctx, 400, 612, 470, 120, "#8fce7a");
  ellipse(ctx, 130, 580, 220, 80, "#6fbf63");
  ellipse(ctx, 680, 584, 230, 84, "#79c96d");
  tree(ctx, 112, 452, 1.05, "#2e9e62");
  tree(ctx, 694, 446, 0.95, "#35a86b");
  tree(ctx, 402, 410, 0.78, "#43b581");

  // hanging planters
  for (const [x, y] of [[238, 150], [400, 112], [548, 150]]) {
    line(ctx, x, 30, x, y - 18, "rgba(90,70,50,.65)", 3);
    poly(ctx, [[x - 34, y - 18], [x + 34, y - 18], [x + 22, y + 22], [x - 22, y + 22]], "#c96f4a");
    circle(ctx, x - 22, y - 28, 20, "#37a86b");
    circle(ctx, x + 20, y - 30, 22, "#2e9e62");
    circle(ctx, x, y - 44, 24, "#43b581");
  }
  if (!twin) {
    for (let i = 0; i < 5; i++) circle(ctx, 382 + i * 10, 150 + (i % 2) * 18, 7, "#ff8fab");
  }

  // potting bench
  roundRect(ctx, 238, 438, 330, 20, 8, "#9a6a42");
  roundRect(ctx, 262, 458, 18, 96, 6, "#7a4a2b");
  roundRect(ctx, 526, 458, 18, 96, 6, "#7a4a2b");
  roundRect(ctx, 262, 512, 282, 14, 6, "#8a5a33");

  // pots on the bench
  const pot = (x, y, s, color, stripe) => {
    poly(ctx, [[x - 34 * s, y], [x + 34 * s, y], [x + 25 * s, y + 52 * s], [x - 25 * s, y + 52 * s]], color);
    roundRect(ctx, x - 38 * s, y - 12 * s, 76 * s, 16 * s, 6 * s, color);
    if (stripe) roundRect(ctx, x - 29 * s, y + 20 * s, 58 * s, 9 * s, 4 * s, "#ffffff");
  };
  pot(318, 386, 1, "#c96f4a", !twin);
  flower(ctx, 300, 386, 1.05, "#ff6b9d");
  flower(ctx, 338, 388, 0.9, "#ffd166");
  pot(430, 392, 0.9, "#4a90a4", false);
  grassTuft(ctx, 430, 384, 1.5, "#2e9e62");
  circle(ctx, 414, 338, 18, "#37a86b");
  circle(ctx, 448, 330, 20, "#43b581");
  pot(516, 398, 0.78, "#e9c46a", false);
  if (!twin) flower(ctx, 516, 398, 0.95, "#9b5de5");

  // watering can
  const can = twin ? "#e76f51" : "#2a9d8f";
  roundRect(ctx, 150, 486, 86, 62, 14, can);
  poly(ctx, [[152, 500], [104, 462], [92, 478], [146, 528]], can);
  circle(ctx, 98, 470, 13, can);
  ctx.strokeStyle = can;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(238, 512, 26, -1.2, 1.2);
  ctx.stroke();
  for (let i = 0; i < 5; i++) circle(ctx, 82 - i * 7, 492 + i * 13, 4, "rgba(80,180,220,.8)");

  // foreground flowers, mushrooms, snail and butterflies
  flower(ctx, 92, 574, 1.1, "#ff8fab");
  flower(ctx, 150, 588, 0.9, "#ffd166");
  flower(ctx, 650, 580, 1.05, "#f15bb5");
  flower(ctx, 716, 592, 0.9, "#fee440");
  grassTuft(ctx, 250, 584, 1.1);
  grassTuft(ctx, 580, 588, 1.1);
  const mushroom = (x, y, s, cap) => {
    roundRect(ctx, x - 9 * s, y - 30 * s, 18 * s, 32 * s, 7 * s, "#fff3d6");
    ctx.fillStyle = cap;
    ctx.beginPath();
    ctx.arc(x, y - 28 * s, 30 * s, Math.PI, 0);
    ctx.fill();
    circle(ctx, x - 13 * s, y - 42 * s, 5 * s, "#ffffff");
    circle(ctx, x + 11 * s, y - 50 * s, 4 * s, "#ffffff");
  };
  mushroom(626, 540, 1, twin ? "#9b5de5" : "#e63946");
  mushroom(668, 552, 0.7, "#e76f51");
  butterfly(ctx, 250, 258, 1, twin ? "#00bbf9" : "#f15bb5");
  butterfly(ctx, 574, 282, 0.82, twin ? "#ff8c42" : "#fee440");
  // snail on a leaf
  ellipse(ctx, 348, 566, 58, 18, "#37a86b", -0.18);
  circle(ctx, 338, 540, 24, "#f4a261");
  ctx.strokeStyle = "#c96f4a";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(338, 540, 14, 0, Math.PI * 1.7);
  ctx.stroke();
  ellipse(ctx, 372, 552, 26, 12, "#ffe0b5");
  circle(ctx, 394, 538, 9, "#ffe0b5");
  line(ctx, 398, 532, 406, 516, "#c96f4a", 3);
  circle(ctx, 407, 514, 4, "#10233b");
}

export function paintNightMarket(ctx, side) {
  const twin = side === 1;
  skyGradient(ctx, [[0, "#141c3a"], [0.55, "#26355e"], [1, "#4a3a63"]]);
  moon(ctx, 688, 92, 42);
  const stars = [[70, 70], [150, 130], [250, 60], [340, 110], [455, 66], [545, 128], [620, 52], [760, 170], [110, 205], [720, 230]];
  stars.forEach(([x, y], i) => {
    if (twin && i === 4) return;
    star(ctx, x, y, i % 3 === 0 ? 9 : 6, "rgba(255,243,196,.92)");
  });
  poly(ctx, [[0, 330], [180, 262], [360, 330], [560, 272], [800, 338], [800, 600], [0, 600]], "#1d2748");
  roundRect(ctx, 0, 492, W, 108, 0, "#2c2440");
  for (let i = 0; i < 10; i++) ellipse(ctx, 48 + i * 80, 548 + (i % 2) * 26, 34, 9, "rgba(255,255,255,.07)");

  // string lights
  const stringLights = (y, sag) => {
    ctx.strokeStyle = "rgba(255,255,255,.35)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-10, y);
    ctx.quadraticCurveTo(400, y + sag, 810, y - 8);
    ctx.stroke();
    const colors = ["#ffd166", "#ff8fab", "#7bf1a8", "#6ecbff", "#ffb703"];
    for (let i = 0; i < 13; i++) {
      if (twin && y === 150 && i === 7) continue;
      const t = i / 12;
      const x = -10 + t * 820;
      const yy = y + 2 * sag * t * (1 - t) - 8 * t;
      circle(ctx, x, yy + 9, 7, colors[i % colors.length]);
      circle(ctx, x - 2, yy + 6, 2.4, "rgba(255,255,255,.85)");
    }
  };
  stringLights(150, 74);
  stringLights(218, 58);

  const stall = (x, awningA, awningB, sign) => {
    roundRect(ctx, x, 392, 208, 104, 8, "#6d4c41");
    roundRect(ctx, x - 8, 382, 224, 18, 8, "#8a5a33");
    for (let i = 0; i < 6; i++) {
      poly(ctx, [
        [x - 18 + i * 40, 330], [x + 22 + i * 40, 330],
        [x + 14 + i * 40, 384], [x - 26 + i * 40, 384],
      ], i % 2 ? awningB : awningA);
    }
    roundRect(ctx, x + 8, 330, 10, 166, 4, "#4e342e");
    roundRect(ctx, x + 190, 330, 10, 166, 4, "#4e342e");
    if (sign === "round") {
      circle(ctx, x + 104, 300, 27, "#ffd166");
      star(ctx, x + 104, 300, 15, "#c75146");
    } else {
      roundRect(ctx, x + 72, 276, 64, 46, 10, "#ffd166");
      star(ctx, x + 104, 299, 15, "#c75146");
    }
  };
  stall(64, "#e63946", "#fff3d6", twin ? "square" : "round");
  stall(528, twin ? "#7c4d9e" : "#2a9d8f", "#fff3d6", "round");

  // fruit piles on the left stall
  const fruitPile = (x, y, color) => {
    for (const [dx, dy] of [[0, 0], [30, 0], [60, 0], [15, -22], [45, -22], [30, -42]]) {
      circle(ctx, x + dx, y + dy, 16, color);
      circle(ctx, x + dx - 5, y + dy - 6, 4.5, "rgba(255,255,255,.5)");
    }
  };
  fruitPile(96, 372, "#ff9f1c");
  fruitPile(188, 372, twin ? "#9b5de5" : "#e63946");
  // jars and bowls on the right stall
  for (let i = 0; i < 4; i++) {
    roundRect(ctx, 556 + i * 44, 330, 32, 52, 8, ["#ffd166", "#ff8fab", "#7bf1a8", "#6ecbff"][i]);
    roundRect(ctx, 562 + i * 44, 320, 20, 12, 4, "#8a5a33");
  }

  lantern(ctx, 330, 330, 1.05, "#ff8c42");
  lantern(ctx, 402, 306, 0.9, twin ? "#00bbf9" : "#ff5d8f");
  lantern(ctx, 472, 334, 1.05, "#ffd166");

  // center drum and umbrella
  ellipse(ctx, 402, 470, 58, 20, "#e9c46a");
  roundRect(ctx, 344, 470, 116, 52, 8, twin ? "#2a6f97" : "#c75146");
  ellipse(ctx, 402, 522, 58, 16, "#a63d40");
  line(ctx, 362, 448, 392, 468, "#f4e1c1", 7);
  line(ctx, 444, 448, 414, 468, "#f4e1c1", 7);
  if (!twin) {
    poly(ctx, [[612, 470], [716, 470], [664, 402]], "#7c4d9e");
    line(ctx, 664, 402, 664, 522, "#4e342e", 6);
    for (let i = 0; i < 5; i++) circle(ctx, 626 + i * 19, 462, 5, "#ffd166");
  }
  cat(ctx, 150, 528, 0.9, "#5b6b82");
  if (!twin) cat(ctx, 664, 540, 0.72, "#f4a261");
  roundRect(ctx, 250, 516, 54, 40, 6, "#8a5a33");
  circle(ctx, 264, 510, 13, "#ff9f1c");
  circle(ctx, 290, 510, 13, "#e63946");
}
