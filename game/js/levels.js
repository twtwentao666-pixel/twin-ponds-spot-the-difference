// The six scenes, their timers, and every difference the twin hides.
// Coordinates live in the 800x600 painting space of each canvas.
import { paintDawnHarbor, paintGlasshouse, paintNightMarket } from "./scenes.js";
import { paintAlpineCabin, paintCoralReef, paintClockworkLibrary } from "./scenes2.js";

const d = (x, y, r, label) => ({ x, y, r, label });

export const LEVELS = [
  {
    id: "harbor",
    name: "Dawn Harbor",
    tagline: "First light over the water",
    seconds: 150,
    paint: paintDawnHarbor,
    diffs: [
      d(652, 108, 62, "The sun shrank"),
      d(522, 140, 42, "A bird vanished"),
      d(608, 334, 36, "A window went dark"),
      d(120, 309, 54, "The lighthouse changed its stripes"),
      d(355, 405, 50, "The sail turned gold"),
      d(344, 327, 38, "The flag changed color"),
      d(205, 480, 58, "The harbor cat slipped away"),
      d(700, 505, 46, "The buoy changed color"),
    ],
  },
  {
    id: "glasshouse",
    name: "The Glasshouse",
    tagline: "Warm glass, quiet leaves",
    seconds: 145,
    paint: paintGlasshouse,
    diffs: [
      d(612, 168, 38, "A sparkle on the glass is gone"),
      d(400, 150, 48, "Pink blooms left the hanging pot"),
      d(318, 406, 46, "The clay pot lost its stripe"),
      d(516, 365, 44, "A purple flower vanished"),
      d(170, 515, 64, "The watering can changed color"),
      d(626, 515, 50, "The mushroom cap turned violet"),
      d(250, 258, 50, "A butterfly turned blue"),
      d(574, 282, 46, "A butterfly turned orange"),
    ],
  },
  {
    id: "market",
    name: "Night Market",
    tagline: "Lanterns, fruit and string lights",
    seconds: 140,
    paint: paintNightMarket,
    diffs: [
      d(455, 66, 36, "A star went out"),
      d(468, 191, 36, "A string bulb is missing"),
      d(168, 300, 50, "The stall sign changed shape"),
      d(218, 350, 60, "The fruit turned purple"),
      d(402, 306, 52, "A lantern turned blue"),
      d(632, 357, 72, "The awning changed color"),
      d(402, 496, 64, "The drum changed color"),
      d(664, 455, 72, "The umbrella vanished"),
      d(664, 528, 54, "The market cat slipped away"),
    ],
  },
  {
    id: "alpine",
    name: "Alpine Cabin",
    tagline: "Snow, smoke and a warm window",
    seconds: 135,
    paint: paintAlpineCabin,
    diffs: [
      d(528, 116, 40, "A bird vanished"),
      d(492, 232, 54, "The chimney smoke is gone"),
      d(461, 427, 42, "A window went dark"),
      d(401, 428, 38, "The door wreath vanished"),
      d(458, 382, 44, "A lantern turned blue"),
      d(196, 492, 48, "The snowman changed its scarf"),
      d(607, 552, 64, "The sled turned violet"),
      d(248, 430, 54, "A pine tree vanished"),
      d(616, 466, 54, "The cabin cat slipped away"),
    ],
  },
  {
    id: "reef",
    name: "Coral Reef",
    tagline: "Slow water, bright coral",
    seconds: 130,
    paint: paintCoralReef,
    diffs: [
      d(650, 520, 56, "A kelp frond vanished"),
      d(168, 500, 68, "The coral turned blue"),
      d(292, 540, 60, "The anemone turned green"),
      d(356, 560, 46, "The starfish changed color"),
      d(452, 570, 44, "A shell vanished"),
      d(592, 482, 50, "The gold coins are gone"),
      d(330, 128, 56, "A fish turned pink"),
      d(560, 392, 52, "A green fish vanished"),
      d(716, 320, 40, "A bubble popped"),
      d(96, 240, 64, "The jellyfish turned blue"),
    ],
  },
  {
    id: "library",
    name: "Clockwork Library",
    tagline: "Gears, books and one wise owl",
    seconds: 125,
    paint: paintClockworkLibrary,
    diffs: [
      d(366, 262, 38, "A gold star went out"),
      d(400, 356, 60, "The clock tells another time"),
      d(196, 76, 46, "A gear turned green"),
      d(207, 360, 44, "The gold book vanished"),
      d(486, 400, 54, "The lamp shade changed color"),
      d(292, 452, 50, "A continent turned gold"),
      d(522, 458, 52, "The teapot turned pink"),
      d(650, 528, 58, "The library cat slipped away"),
      d(150, 150, 54, "The owl is winking"),
      d(540, 250, 50, "A lantern turned green"),
    ],
  },
];

export const TOTAL_DIFFS = LEVELS.reduce((sum, level) => sum + level.diffs.length, 0);
