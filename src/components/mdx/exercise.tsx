import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import { parseRating } from "@/lib/rating";
import styles from "./exercise.module.css";
import { Reveal } from "./reveal";

interface ExerciseProps {
  /** Label such as "3" or "A2"; shown as "Exercise 3". */
  n: string;
  /** Difficulty on the book's 00–50 scale, optionally prefixed M or HM. */
  rating?: string;
  /** What the exercise is checking, in a few words. */
  tests?: string;
  children?: ReactNode;
}

export function Exercise({ n, rating, tests, children }: ExerciseProps) {
  const parsed = rating ? parseRating(rating) : null;
  if (rating && !parsed) throw new Error(`<Exercise n="${n}">: cannot parse rating "${rating}"`);
  return (
    <section className={styles.exercise} aria-label={`Exercise ${n}`}>
      <header className={styles.header}>
        <span className={styles.badge}>
          <span className={styles.badgeWord}>Exercise</span>
          <span className={styles.badgeNum}>{n}</span>
        </span>
        {parsed && (
          <span className="chip" data-tone={parsed.tone} title={`${parsed.label} (${rating})`}>
            {parsed.label} ({parsed.prefix}
            {String(parsed.level).padStart(2, "0")})
          </span>
        )}
        {tests && <span className={styles.tests}>tests: {tests}</span>}
      </header>
      <div className={cx(styles.body)}>{children}</div>
    </section>
  );
}

/** A nudge, hidden until asked for. */
export function Hint({ children }: { children?: ReactNode }) {
  return (
    <Reveal kind="hint" label="Need a hint?">
      {children}
    </Reveal>
  );
}

/** A full worked solution, hidden until asked for. */
export function Solution({ children }: { children?: ReactNode }) {
  return (
    <Reveal kind="solution" label="Show the solution">
      {children}
    </Reveal>
  );
}
