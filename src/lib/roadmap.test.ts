import { describe, expect, it } from "vitest";
import {
  chapterOf,
  getInstallment,
  getNeighbours,
  groupByWave,
  INSTALLMENTS,
  WAVES,
} from "./roadmap";

describe("roadmap data", () => {
  it("is numbered 1..N without gaps, in order", () => {
    INSTALLMENTS.forEach((item, index) => {
      expect(item.n).toBe(index + 1);
    });
    expect(INSTALLMENTS).toHaveLength(31);
  });

  it("has unique slugs that start with the zero-padded number", () => {
    const slugs = new Set(INSTALLMENTS.map((i) => i.slug));
    expect(slugs.size).toBe(INSTALLMENTS.length);
    for (const item of INSTALLMENTS) {
      expect(item.slug.startsWith(`${String(item.n).padStart(2, "0")}-`)).toBe(true);
      expect(item.slug).toMatch(/^[a-z0-9-]+$/);
    }
  });

  it("covers printed pages 1–465 (chapters 1 and 2) with no gaps or overlaps", () => {
    expect(INSTALLMENTS[0]?.pages[0]).toBe(1);
    expect(INSTALLMENTS.at(-1)?.pages[1]).toBe(465);
    for (let i = 1; i < INSTALLMENTS.length; i++) {
      const prev = INSTALLMENTS[i - 1];
      const cur = INSTALLMENTS[i];
      if (!prev || !cur) throw new Error("unreachable");
      const continuesSplit =
        prev.sections === cur.sections && Boolean(prev.part) && Boolean(cur.part);
      if (continuesSplit) {
        expect(cur.pages).toEqual(prev.pages);
      } else {
        expect(cur.pages[0], `${cur.slug} should start right after ${prev.slug}`).toBe(
          prev.pages[1] + 1,
        );
      }
      expect(cur.pages[1]).toBeGreaterThanOrEqual(cur.pages[0]);
    }
  });

  it("marks exactly the starred sections as optional", () => {
    const optional = INSTALLMENTS.filter((i) => i.optional).map((i) => i.sections);
    expect(optional).toEqual(["§1.2.11", "§2.3.4.3–2.3.4.6"]);
  });

  it("flags only the MIX→MMIX installments (§1.3.x)", () => {
    expect(INSTALLMENTS.filter((i) => i.mmix).map((i) => i.sections)).toEqual([
      "§1.3.1",
      "§1.3.2",
      "§1.3.3",
    ]);
  });

  it("puts every installment in a known wave, and every wave is used", () => {
    const ids = new Set<string>(WAVES.map((w) => w.id));
    for (const item of INSTALLMENTS) expect(ids.has(item.wave)).toBe(true);
    for (const group of groupByWave()) expect(group.items.length).toBeGreaterThan(0);
    expect(groupByWave().flatMap((g) => g.items)).toHaveLength(INSTALLMENTS.length);
  });

  it("derives the chapter from the section number", () => {
    expect(chapterOf(getInstallment("05-binomial-coefficients-1") ?? INSTALLMENTS[0]!)).toBe(1);
    expect(chapterOf(getInstallment("19-linked-allocation-1") ?? INSTALLMENTS[0]!)).toBe(2);
  });

  it("finds neighbours", () => {
    expect(getNeighbours("01-algorithms").prev).toBeUndefined();
    expect(getNeighbours("01-algorithms").next?.n).toBe(2);
    expect(getNeighbours("31-dynamic-storage-allocation").next).toBeUndefined();
    expect(getNeighbours("nope")).toEqual({});
  });
});
