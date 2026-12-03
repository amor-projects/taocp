/** One line of Euclid's algorithm: m = q·n + r. */
export interface EuclidStep {
  m: number;
  n: number;
  q: number;
  r: number;
}

/** All division steps of Euclid's algorithm for positive integers, in order. */
export function euclidSteps(m: number, n: number): EuclidStep[] {
  if (!Number.isInteger(m) || !Number.isInteger(n) || m < 1 || n < 1) {
    throw new RangeError("euclidSteps needs positive integers");
  }
  const steps: EuclidStep[] = [];
  let a = m;
  let b = n;
  while (b !== 0) {
    const q = Math.floor(a / b);
    const r = a - q * b;
    steps.push({ m: a, n: b, q, r });
    a = b;
    b = r;
  }
  return steps;
}

export function gcd(m: number, n: number): number {
  const steps = euclidSteps(m, n);
  return steps[steps.length - 1]?.n ?? 0;
}

/** A square of the tiling that Euclid's algorithm carves out of an m × n rectangle. */
export interface Tile {
  x: number;
  y: number;
  size: number;
  /** Index of the division step that cut this square (0-based). */
  step: number;
}

/**
 * Tiles a `width × height` rectangle with squares the way Euclid's algorithm does: cut off as many
 * squares as fit along the longer side, then repeat on the leftover strip. The last squares have
 * side gcd(width, height).
 */
export function euclidTiles(width: number, height: number): Tile[] {
  const tiles: Tile[] = [];
  let x = 0;
  let y = 0;
  let w = width;
  let h = height;
  let step = 0;
  while (w > 0 && h > 0) {
    if (w >= h) {
      const count = Math.floor(w / h);
      for (let i = 0; i < count; i++) tiles.push({ x: x + i * h, y, size: h, step });
      x += count * h;
      w -= count * h;
    } else {
      const count = Math.floor(h / w);
      for (let i = 0; i < count; i++) tiles.push({ x, y: y + i * w, size: w, step });
      y += count * w;
      h -= count * w;
    }
    step += 1;
  }
  return tiles;
}
