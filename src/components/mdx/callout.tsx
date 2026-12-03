import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import type { Accent } from "@/lib/roadmap";
import { Icons } from "../icons";
import { BookRef } from "./book-ref";
import styles from "./callout.module.css";

export const CALLOUT_KINDS = {
  definition: { title: "Definition", Icon: Icons.book, tone: "sky" },
  theorem: { title: "Theorem", Icon: Icons.trophy, tone: "sun" },
  intuition: { title: "Intuition", Icon: Icons.bulb, tone: "mint" },
  example: { title: "Worked example", Icon: Icons.pencil, tone: "peach" },
  warning: { title: "Common trap", Icon: Icons.warning, tone: "coral" },
  insight: { title: "Deeper insight", Icon: Icons.star, tone: "leaf" },
  prereq: { title: "Prerequisite", Icon: Icons.compass, tone: "leaf" },
  beyond: { title: "Beyond the book", Icon: Icons.sparkles, tone: "sun" },
  note: { title: "Note", Icon: Icons.note, tone: "sky" },
} as const satisfies Record<string, { title: string; Icon: unknown; tone: Accent }>;

export type CalloutKind = keyof typeof CALLOUT_KINDS;

interface CalloutProps {
  type?: CalloutKind;
  /** Overrides the default heading, e.g. "Euclid's algorithm". */
  title?: string;
  /** Printed page in the book where this comes from (shows a page chip). */
  p?: string;
  children?: ReactNode;
}

export function Callout({ type = "note", title, p, children }: CalloutProps) {
  const kind = CALLOUT_KINDS[type] ?? CALLOUT_KINDS.note;
  const heading = title ? `${kind.title}: ${title}` : kind.title;
  return (
    <aside className={cx(styles.callout, styles[type])} data-kind={type} data-tone={kind.tone}>
      <header className={styles.header}>
        <kind.Icon className={styles.icon} />
        <span className={styles.title}>{heading}</span>
        {p && <BookRef p={p} className={styles.ref} />}
      </header>
      <div className={styles.body}>{children}</div>
    </aside>
  );
}
