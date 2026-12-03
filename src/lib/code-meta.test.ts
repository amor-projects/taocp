import { describe, expect, it } from "vitest";
import { normalizeLang, parseCodeMeta } from "./code-meta";

describe("parseCodeMeta", () => {
  it("has sensible defaults", () => {
    expect(parseCodeMeta(undefined)).toEqual({ highlight: [], lineNumbers: true, wrap: false });
    expect(parseCodeMeta("")).toEqual({ highlight: [], lineNumbers: true, wrap: false });
  });

  it("reads title and caption in either quote style", () => {
    const meta = parseCodeMeta(`title="gcd.cpp" caption='Euclid, in C++'`);
    expect(meta.title).toBe("gcd.cpp");
    expect(meta.caption).toBe("Euclid, in C++");
  });

  it("expands highlight ranges and de-duplicates", () => {
    expect(parseCodeMeta("{2,4-6,5}").highlight).toEqual([2, 4, 5, 6]);
    expect(parseCodeMeta("{ 1 , 3 - 4 }").highlight).toEqual([1, 3, 4]);
  });

  it("does not mistake braces inside quoted titles for highlights", () => {
    expect(parseCodeMeta(`title="a {1-3} b"`).highlight).toEqual([]);
  });

  it("reads flags", () => {
    expect(parseCodeMeta("nolines wrap")).toMatchObject({ lineNumbers: false, wrap: true });
  });
});

describe("normalizeLang", () => {
  it("maps aliases", () => {
    expect(normalizeLang("mmix")).toBe("mmixal");
    expect(normalizeLang("MMS")).toBe("mmixal");
    expect(normalizeLang("c++")).toBe("cpp");
    expect(normalizeLang("sh")).toBe("bash");
    expect(normalizeLang(undefined)).toBe("text");
    expect(normalizeLang("")).toBe("text");
    expect(normalizeLang("cpp")).toBe("cpp");
  });
});
