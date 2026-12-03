import type { ComponentPropsWithoutRef, ElementType } from "react";
import { Icons } from "../icons";
import styles from "./headings.module.css";

function heading(Tag: "h2" | "h3" | "h4") {
  return function Heading({ id, children, ...rest }: ComponentPropsWithoutRef<"h2">) {
    const Element = Tag as ElementType;
    return (
      <Element id={id} className={styles.heading} {...rest}>
        {children}
        {id && (
          <a
            className={styles.anchor}
            href={`#${id}`}
            aria-label="Link to this heading"
            data-sound="off"
          >
            <Icons.hash />
          </a>
        )}
      </Element>
    );
  };
}

export const H2 = heading("h2");
export const H3 = heading("h3");
export const H4 = heading("h4");
