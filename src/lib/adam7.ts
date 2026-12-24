// Adam7 is the interlacing scheme from the PNG spec. Each 8×8 tile arrives in
// seven passes, and after every pass the known pixels stretch over a smaller block.

export const ADAM7_ORDER = [
  [1, 6, 4, 6, 2, 6, 4, 6],
  [7, 7, 7, 7, 7, 7, 7, 7],
  [5, 6, 5, 6, 5, 6, 5, 6],
  [7, 7, 7, 7, 7, 7, 7, 7],
  [3, 6, 4, 6, 3, 6, 4, 6],
  [7, 7, 7, 7, 7, 7, 7, 7],
  [5, 6, 5, 6, 5, 6, 5, 6],
  [7, 7, 7, 7, 7, 7, 7, 7],
] as const;

export const ADAM7_BLOCKS = [
  { w: 8, h: 8 },
  { w: 4, h: 8 },
  { w: 4, h: 4 },
  { w: 2, h: 4 },
  { w: 2, h: 2 },
  { w: 1, h: 2 },
  { w: 1, h: 1 },
] as const;

const TILE = 8;
const TILE_CSS_PX = 16;
const PASS_MS = 60;
const RIPPLE_MS_PER_TILE = 18;
const WAKE_RADIUS = 3;
const FULL = ADAM7_BLOCKS.length + 1;
const DONE = -1;

export interface Decoder {
  /** Re-decode the tiles around a point. Coordinates are fractions of the image. */
  wake(x: number, y: number): void;
  /** Re-decode the whole image, spreading out from a point. */
  ripple(x: number, y: number): void;
  destroy(): void;
}

/** Replays Adam7 on a square image by drawing over it with a canvas. */
export function createDecoder(
  img: HTMLImageElement,
  canvas: HTMLCanvasElement,
  onChange: (pass: number | null) => void,
): Decoder {
  let width = 0;
  let tiles = 0;
  let cell = 0;
  let frame = 0;
  // layers[1..7] are the image as it looks after each pass, layers[8] is the original.
  let layers: HTMLCanvasElement[] = [];
  let starts = new Float64Array(0);
  let drawn = new Uint8Array(0);

  function prepare() {
    const nextWidth = img.clientWidth;
    if (!nextWidth || !img.complete || !img.naturalWidth) return false;
    if (nextWidth === width) return true;

    cancelAnimationFrame(frame);
    frame = 0;
    width = nextWidth;
    tiles = Math.round(width / TILE_CSS_PX);
    cell = Math.round((width / tiles) * Math.min(window.devicePixelRatio, 3));
    canvas.width = canvas.height = tiles * cell;
    starts = new Float64Array(tiles * tiles).fill(DONE);
    drawn = new Uint8Array(tiles * tiles);

    const size = tiles * TILE;
    const sample = scaled(img, size).getImageData(0, 0, size, size);
    layers = [];
    ADAM7_BLOCKS.forEach((block, index) => {
      layers[index + 1] = stretch(sample, size, block.w, block.h);
    });
    layers[FULL] = scaled(img, canvas.width).canvas;
    return true;
  }

  function paint(tile: number, pass: number) {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const tx = tile % tiles;
    const ty = Math.floor(tile / tiles);
    const source = pass === FULL ? cell : TILE;
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(tx * cell, ty * cell, cell, cell);
    ctx.drawImage(
      layers[pass],
      tx * source, ty * source, source, source,
      tx * cell, ty * cell, cell, cell,
    );
    drawn[tile] = pass;
  }

  function tick(now: number) {
    let coarsest = FULL;
    let active = false;
    for (let i = 0; i < starts.length; i++) {
      if (starts[i] === DONE) continue;
      const elapsed = now - starts[i];
      const pass = elapsed < 0 ? FULL : Math.min(FULL, Math.floor(elapsed / PASS_MS) + 1);
      if (pass !== drawn[i]) paint(i, pass);
      if (elapsed >= 0 && pass === FULL) {
        starts[i] = DONE;
      } else {
        active = true;
        coarsest = Math.min(coarsest, pass);
      }
    }
    if (active) {
      onChange(Math.min(coarsest, ADAM7_BLOCKS.length));
      frame = requestAnimationFrame(tick);
    } else {
      frame = 0;
      onChange(null);
    }
  }

  function begin() {
    if (frame) return;
    for (let i = 0; i < starts.length; i++) paint(i, FULL);
    onChange(1);
    frame = requestAnimationFrame(tick);
  }

  function eachTile(x: number, y: number, visit: (tile: number, distance: number) => void) {
    for (let i = 0; i < starts.length; i++) {
      const dx = (i % tiles) + 0.5 - x * tiles;
      const dy = Math.floor(i / tiles) + 0.5 - y * tiles;
      visit(i, Math.hypot(dx, dy));
    }
  }

  return {
    wake(x, y) {
      if (!prepare()) return;
      begin();
      const now = performance.now();
      eachTile(x, y, (tile, distance) => {
        if (distance > WAKE_RADIUS) return;
        // Tiles under the pointer restart from the coarsest pass, the edge from a finer one.
        const start = now - Math.floor(distance * 1.4) * PASS_MS;
        if (starts[tile] < start) starts[tile] = start;
      });
    },
    ripple(x, y) {
      if (!prepare()) return;
      begin();
      const now = performance.now();
      eachTile(x, y, (tile, distance) => {
        starts[tile] = now + distance * RIPPLE_MS_PER_TILE;
      });
    },
    destroy() {
      cancelAnimationFrame(frame);
      frame = 0;
      onChange(null);
    },
  };
}

function context(size: number) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("2D canvas is unavailable");
  return ctx;
}

function scaled(img: HTMLImageElement, size: number) {
  const ctx = context(size);
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, 0, 0, size, size);
  return ctx;
}

function stretch(source: ImageData, size: number, blockWidth: number, blockHeight: number) {
  const ctx = context(size);
  const output = ctx.createImageData(size, size);
  const from = new Uint32Array(source.data.buffer);
  const to = new Uint32Array(output.data.buffer);
  for (let y = 0; y < size; y++) {
    const originY = y - (y % blockHeight);
    for (let x = 0; x < size; x++) {
      to[y * size + x] = from[originY * size + (x - (x % blockWidth))];
    }
  }
  ctx.putImageData(output, 0, 0);
  return ctx.canvas;
}
