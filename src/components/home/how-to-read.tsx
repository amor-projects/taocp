import { PDF_PAGE_OFFSET } from "@/lib/pages";
import styles from "./how-to-read.module.css";

export function HowToRead() {
  return (
    <section id="how" className={`container ${styles.section}`} aria-labelledby="how-title">
      <h2 className={styles.heading} id="how-title">
        How to read this companion
      </h2>
      <dl className={styles.list}>
        <div className={styles.item}>
          <dt>Book page numbers</dt>
          <dd>
            Page references are the book's <em>printed</em> page numbers. If you're using the PDF,
            add {PDF_PAGE_OFFSET}: printed page 1 is PDF page {1 + PDF_PAGE_OFFSET}. Hover a page
            chip to see the PDF page.
          </dd>
        </div>
        <div className={styles.item}>
          <dt>Optional sections</dt>
          <dd>
            Knuth marks some sections with a star as skippable on a first reading. They're flagged
            as optional here too, and nothing later depends on them in a way that would stop you.
          </dd>
        </div>
        <div className={styles.item}>
          <dt>MMIX instead of MIX</dt>
          <dd>
            The Third Edition's programs are written for MIX. This companion teaches the same ideas
            with MMIX and modern C++, and says clearly where it departs from the book's text.
          </dd>
        </div>
        <div className={styles.item}>
          <dt>What's the book, and what's added</dt>
          <dd>
            Explanations, examples and exercises are original. Look for the sticky-note{" "}
            <em>Beyond the book</em> boxes: they mark anything that isn't Knuth's own content.
          </dd>
        </div>
      </dl>
    </section>
  );
}
