/**
 * Page numbers in this site are always the book's *printed* page numbers.
 * In the PDF we studied, the main body (chapters, answers, appendices, index) sits 22 pages later:
 * printed p. 1 = PDF p. 23, printed p. 232 = PDF p. 254, printed p. 466 = PDF p. 488.
 */
export const PDF_PAGE_OFFSET = 22;

export type PageRange = readonly [start: number, end: number];

export const printedToPdf = (printed: number): number => printed + PDF_PAGE_OFFSET;
export const pdfToPrinted = (pdf: number): number => pdf - PDF_PAGE_OFFSET;

/** "11" for a single page, "11–20" for a range (en dash). */
export function formatPageRange([start, end]: PageRange): string {
  return start === end ? `${start}` : `${start}–${end}`;
}

/** Parses "11", "11-20" or "11–20" into a range. Returns null if malformed. */
export function parsePageRange(input: string): PageRange | null {
  const match = /^\s*(\d+)\s*(?:[-–]\s*(\d+))?\s*$/.exec(input);
  if (!match) return null;
  const start = Number(match[1]);
  const end = match[2] === undefined ? start : Number(match[2]);
  return end >= start ? [start, end] : null;
}
