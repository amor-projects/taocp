import { afterEach, describe, expect, it, vi } from "vitest";
import { getServerProgressSnapshot, PROGRESS_KEY, parseProgress, withDone } from "./progress";

afterEach(() => {
  vi.unstubAllGlobals();
});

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

  it("starts with the first installment completed", () => {
    expect(getServerProgressSnapshot()).toEqual(["01-algorithms"]);
  });

  it("adds the initial completion to saved progress only once", async () => {
    const values = new Map([[PROGRESS_KEY, "[]"]]);
    const localStorage = {
      getItem: vi.fn((key: string) => values.get(key) ?? null),
      setItem: vi.fn((key: string, value: string) => values.set(key, value)),
    };
    vi.stubGlobal("window", {
      localStorage,
      addEventListener: vi.fn(),
    });
    vi.resetModules();

    const progress = await import("./progress");
    expect(progress.getProgressSnapshot()).toEqual(["01-algorithms"]);

    progress.setInstallmentDone("01-algorithms", false);
    expect(values.get(PROGRESS_KEY)).toBe("[]");

    vi.resetModules();
    const reloadedProgress = await import("./progress");
    expect(reloadedProgress.getProgressSnapshot()).toEqual([]);
  });

  it("never mutates its input", () => {
    const input = Object.freeze(["a"]) as readonly string[];
    expect(() => withDone(input, "b", true)).not.toThrow();
  });
});
