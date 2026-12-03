import { describe, expect, it } from "vitest";
import { parseProgress, withDone } from "./progress";

describe("progress storage", () => {
  it("parses a stored list and ignores junk", () => {
    expect(parseProgress(null)).toEqual([]);
    expect(parseProgress("")).toEqual([]);
    expect(parseProgress("not json")).toEqual([]);
    expect(parseProgress('{"a":1}')).toEqual([]);
    expect(parseProgress('["01-a","02-b",3,null,"01-a"]')).toEqual(["01-a", "02-b"]);
  });

  it("adds and removes without duplicating", () => {
    expect(withDone([], "a", true)).toEqual(["a"]);
    expect(withDone(["a"], "a", true)).toEqual(["a"]);
    expect(withDone(["a", "b"], "a", false)).toEqual(["b"]);
    expect(withDone(["a"], "z", false)).toEqual(["a"]);
  });

  it("never mutates its input", () => {
    const input = Object.freeze(["a"]) as readonly string[];
    expect(() => withDone(input, "b", true)).not.toThrow();
  });
});
