import { describe, expect, it } from "vitest";
import {
  formatPageRange,
  PDF_PAGE_OFFSET,
  parsePageRange,
  pdfToPrinted,
  printedToPdf,
} from "./pages";

describe("page numbers", () => {
  it("uses the offset verified against the PDF (printed 1 = PDF 23)", () => {
    expect(PDF_PAGE_OFFSET).toBe(22);
    expect(printedToPdf(1)).toBe(23);
    expect(printedToPdf(232)).toBe(254); // chapter 2
    expect(printedToPdf(466)).toBe(488); // answers
    expect(printedToPdf(619)).toBe(641); // appendix A
  });

  it("round-trips", () => {
    for (const p of [1, 11, 124, 465, 652]) expect(pdfToPrinted(printedToPdf(p))).toBe(p);
  });

  it("formats single pages and ranges with an en dash", () => {
    expect(formatPageRange([11, 11])).toBe("11");
    expect(formatPageRange([11, 20])).toBe("11–20");
  });

  it("parses hyphen and en-dash ranges, rejecting nonsense", () => {
    expect(parsePageRange("11")).toEqual([11, 11]);
    expect(parsePageRange("11-20")).toEqual([11, 20]);
    expect(parsePageRange(" 11 – 20 ")).toEqual([11, 20]);
    expect(parsePageRange("20-11")).toBeNull();
    expect(parsePageRange("xi")).toBeNull();
    expect(parsePageRange("")).toBeNull();
  });
});
