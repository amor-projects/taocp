import Link from "next/link";
import { SITE } from "@/lib/site";
import styles from "./site-footer.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.note}>
          An independent study companion to <em>{SITE.book.title}</em> by {SITE.book.author},{" "}
          {SITE.book.edition}. Explanations and exercises here are original; the book is the primary
          source. Not affiliated with the author or publisher.
        </p>
        <p className={styles.links}>
          <Link href="/style-guide">Style guide</Link>
          <Link href="/glossary">Glossary</Link>
          <span>
            Type: Fredoka and Comic Shanns Mono. Math: MathJax with CMU Concrete + Euler. Sounds:
            Button Sounds by Josh Comeau.
          </span>
        </p>
      </div>
    </footer>
  );
}
