import type { ReactNode } from "react";
import type { TocEntry } from "@/lib/mdx/rehype-toc";
import styles from "./doc-layout.module.css";
import { Toc } from "./toc";

interface DocLayoutProps {
  toc: TocEntry[];
  /** Everything above the prose (page header). */
  header: ReactNode;
  /** Everything after the prose (progress, navigation). */
  footer?: ReactNode;
  children: ReactNode;
}

/** Article column + sticky "On this page" column, shared by installments and the style guide. */
export function DocLayout({ toc, header, footer, children }: DocLayoutProps) {
  return (
    <div className={`container ${styles.layout}`}>
      <article className={styles.article}>
        {header}
        <div className="prose">{children}</div>
        {footer}
      </article>
      <aside className={styles.aside}>
        <Toc entries={toc} />
      </aside>
    </div>
  );
}
