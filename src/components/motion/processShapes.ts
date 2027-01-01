/** One set of sixteen tiles, rearranged for each process step. 400 x 400 space. */
export interface TilePose {
  x: number;
  y: number;
  scaleX: number;
  scaleY: number;
  rotate: number;
}

export const TILE_COUNT = 16;
export const TILE_SIZE = 40;
export const STAGE_SIZE = 400;

/** The same four tiles stay lime in every step, so the eye can follow them. */
export const LIME_TILES = new Set([2, 7, 8, 13]);

type Centre = [x: number, y: number];

const SCATTER: Centre[] = [
  [58, 70], [150, 40], [236, 152], [338, 62],
  [40, 190], [122, 128], [300, 130], [196, 236],
  [262, 232], [366, 208], [70, 300], [160, 322],
  [348, 318], [226, 306], [284, 366], [110, 372],
];

/** Stops on a winding route, in order from start to finish. */
const ROUTE: Centre[] = [
  [40, 60], [115, 60], [190, 60], [265, 60], [340, 60],
  [340, 153], [265, 153], [190, 153], [115, 153],
  [115, 247], [190, 247], [265, 247], [340, 247],
  [340, 340], [265, 340], [190, 340],
];

export const ROUTE_PATH = ROUTE.map(
  ([x, y], index) => `${index === 0 ? 'M' : 'L'}${x} ${y}`
).join(' ');

const FIRST_BARS = [70, 96, 60, 120, 88, 132, 74, 112, 150, 98, 128, 84, 166, 120, 142, 108];
const TUNED_BARS = [90, 108, 118, 136, 144, 160, 170, 188, 200, 214, 226, 244, 258, 274, 290, 306];

function fromCentre([cx, cy]: Centre, width: number, height: number, rotate = 0): TilePose {
  return {
    x: cx - TILE_SIZE / 2,
    y: cy - TILE_SIZE / 2,
    scaleX: width / TILE_SIZE,
    scaleY: height / TILE_SIZE,
    rotate,
  };
}

const bars = (heights: number[]) =>
  heights.map((height, i) => fromCentre([20 + i * 24, 370 - height / 2], 15, height));

/** Discover, Strategize, Create & Execute, Analyze & Optimize (first and tuned). */
export const POSES: TilePose[][] = [
  // Square, because a stretched tile would skew once rotated.
  SCATTER.map((centre, i) => {
    const size = 20 + (i % 4) * 7;
    return fromCentre(centre, size, size, ((i * 47) % 90) - 45);
  }),
  ROUTE.map((centre) => fromCentre(centre, 22, 22)),
  Array.from({ length: TILE_COUNT }, (_, i) =>
    fromCentre([59 + (i % 4) * 94, 59 + Math.floor(i / 4) * 94], 82, 82)
  ),
  bars(FIRST_BARS),
  bars(TUNED_BARS),
];

/** Final pose shown for each step when nothing is animated. */
export const STEP_POSES = [POSES[0], POSES[1], POSES[2], POSES[4]];
