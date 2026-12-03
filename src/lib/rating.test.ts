import { describe, expect, it } from "vitest";
import { parseRating } from "./rating";

describe("parseRating", () => {
  it("parses plain, M and HM ratings", () => {
    expect(parseRating("10")).toMatchObject({ prefix: "", level: 10, tier: "simple" });
    expect(parseRating("M20")).toMatchObject({ prefix: "M", level: 20, tier: "medium" });
    expect(parseRating("hm35")).toMatchObject({ prefix: "HM", level: 35, tier: "hard" });
    expect(parseRating("00")).toMatchObject({ tier: "immediate", tone: "mint" });
    expect(parseRating("50")).toMatchObject({ tier: "research", tone: "coral" });
  });

  it("puts in-between values in the tier below", () => {
    expect(parseRating("15")?.tier).toBe("simple");
    expect(parseRating("25")?.tier).toBe("medium");
    expect(parseRating("49")?.tier).toBe("project");
  });

  it("rejects bad input", () => {
    for (const bad of ["", "abc", "51", "M", "1000", "X20"]) expect(parseRating(bad)).toBeNull();
  });
});
