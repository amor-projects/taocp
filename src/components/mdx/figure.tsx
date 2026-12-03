import type { ReactNode } from "react";
import styles from "./figure.module.css";

interface FigureProps {
  caption?: ReactNode;
  children?: ReactNode;
}

/** A framed figure for hand-drawn SVG diagrams (use the .dg-* classes from diagram.css). */
export function Figure({ caption, children }: FigureProps) {
  return (
    <figure className={styles.figure}>
      <div className={styles.canvas}>{children}</div>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}
