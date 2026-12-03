import { describe, expect, it } from "vitest";
import { euclidSteps, euclidTiles, gcd } from "./euclid";

describe("euclidSteps", () => {
  it("reproduces the hero example (544, 119)", () => {
    expect(euclidSteps(544, 119)).toEqual([
      { m: 544, n: 119, q: 4, r: 68 },
      { m: 119, n: 68, q: 1, r: 51 },
      { m: 68, n: 51, q: 1, r: 17 },
      { m: 51, n: 17, q: 3, r: 0 },
    ]);
    expect(gcd(544, 119)).toBe(17);
  });

  it("handles m < n by swapping on the first step", () => {
    expect(euclidSteps(119, 544)[0]).toEqual({ m: 119, n: 544, q: 0, r: 119 });
    expect(gcd(119, 544)).toBe(17);
  });

  it("matches the style guide exercise (1071, 462) → 21 in three divisions", () => {
    expect(euclidSteps(1071, 462)).toHaveLength(3);
    expect(gcd(1071, 462)).toBe(21);
  });

  it("rejects non-positive or non-integer input", () => {
    expect(() => euclidSteps(0, 5)).toThrow(RangeError);
    expect(() => euclidSteps(5, -1)).toThrow(RangeError);
    expect(() => euclidSteps(2.5, 1)).toThrow(RangeError);
  });

  it("agrees with a brute-force gcd on many pairs", () => {
    const brute = (a: number, b: number) => {
      for (let d = Math.min(a, b); d >= 1; d--) if (a % d === 0 && b % d === 0) return d;
      return 1;
    };
    for (let a = 1; a <= 60; a++) for (let b = 1; b <= 60; b++) expect(gcd(a, b)).toBe(brute(a, b));
  });
});

describe("euclidTiles", () => {
  const pairs: Array<[number, number]> = [
    [544, 119],
    [1071, 462],
    [13, 8],
    [10, 10],
    [7, 1],
    [999, 998],
  ];

  it("tiles the rectangle exactly: total area, in bounds, no overlaps", () => {
    for (const [w, h] of pairs) {
      const tiles = euclidTiles(w, h);
      expect(tiles.reduce((sum, t) => sum + t.size * t.size, 0)).toBe(w * h);
      const grid = new Set<string>();
      if (w * h <= 60_000) {
        for (const t of tiles) {
          expect(t.x >= 0 && t.y >= 0 && t.x + t.size <= w && t.y + t.size <= h).toBe(true);
          for (let x = t.x; x < t.x + t.size; x++)
            for (let y = t.y; y < t.y + t.size; y++) {
              const key = `${x},${y}`;
              expect(grid.has(key)).toBe(false);
              grid.add(key);
            }
        }
      }
    }
  });

  it("ends with squares whose side is the gcd", () => {
    for (const [w, h] of pairs) {
      const tiles = euclidTiles(w, h);
      expect(tiles.at(-1)?.size).toBe(gcd(w, h));
    }
  });

  it("labels tiles with the same step numbering as the division steps", () => {
    const tiles = euclidTiles(544, 119);
    expect(Math.max(...tiles.map((t) => t.step)) + 1).toBe(euclidSteps(544, 119).length);
    expect(tiles.filter((t) => t.step === 0)).toHaveLength(4);
  });
});
