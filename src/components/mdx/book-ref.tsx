import { cx } from "@/lib/cx";
import { formatPageRange, parsePageRange, printedToPdf } from "@/lib/pages";
import { Icons } from "../icons";

interface BookRefProps {
  /** Section, e.g. "1.2.6" (shown as §1.2.6). */
  sec?: string;
  /** Printed page or range, e.g. "11" or "11-20". */
  p?: string;
  className?: string;
}

/** Chips pointing back to the original book. Page numbers are always *printed* pages. */
export function BookRef({ sec, p, className }: BookRefProps) {
  const range = p ? parsePageRange(p) : null;
  if (p && !range) throw new Error(`BookRef: cannot parse page "${p}"`);
  const [start, end] = range ?? [0, 0];
  const pdf = range ? formatPageRange([printedToPdf(start), printedToPdf(end)]) : "";
  return (
    <span className={cx("bookref", className)}>
      {sec && (
        <span className="chip" data-tone="sky" title="Section in the book">
          <Icons.book />§{sec}
        </span>
      )}
      {range && (
        <span className="chip" data-tone="sun" title={`PDF page${start === end ? "" : "s"} ${pdf}`}>
          {start === end ? "p." : "pp."} {formatPageRange(range)}
        </span>
      )}
    </span>
  );
}
