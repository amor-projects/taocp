"use client";

import { AnimatePresence, motion } from "motion/react";
import { type KeyboardEvent, type ReactNode, useEffect, useId, useState } from "react";
import { Icons } from "../icons";
import styles from "./stepper.module.css";

interface StepperClientProps {
  title: string;
  steps: Array<{ title: string; content: ReactNode }>;
}

const AUTOPLAY_MS = 2800;

export function StepperClient({ title, steps }: StepperClientProps) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const uid = useId();
  const last = steps.length - 1;
  const current = steps[index];

  useEffect(() => {
    if (!playing) return;
    if (index >= last) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(
      () => setIndex((value) => Math.min(value + 1, last)),
      AUTOPLAY_MS,
    );
    return () => window.clearTimeout(timer);
  }, [playing, index, last]);

  const go = (next: number) => {
    setPlaying(false);
    setIndex(Math.max(0, Math.min(last, next)));
  };

  const togglePlay = () => {
    if (playing) return setPlaying(false);
    if (index >= last) setIndex(0);
    setPlaying(true);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.target instanceof HTMLElement && event.target.closest("input, textarea")) return;
    if (event.key === "ArrowRight") go(index + 1);
    else if (event.key === "ArrowLeft") go(index - 1);
    else if (event.key === "Home") go(0);
    else if (event.key === "End") go(last);
    else return;
    event.preventDefault();
  };

  if (!current) return null;

  return (
    <section
      className={styles.stepper}
      aria-roledescription="step-through player"
      aria-label={title}
      onKeyDown={onKeyDown}
    >
      <header className={styles.header}>
        <h4 className={styles.title}>{title}</h4>
        <span className={styles.count} aria-hidden="true">
          Step {index + 1} of {steps.length}
        </span>
      </header>

      <div className={styles.stage} aria-live="polite" aria-atomic="true">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className={styles.step}
          >
            <p className={styles.stepTitle}>
              <span className={styles.stepNumber}>{index + 1}</span>
              {current.title}
            </p>
            <div className={styles.content}>{current.content}</div>
          </motion.div>
        </AnimatePresence>
      </div>

      <footer className={styles.controls}>
        <div className={styles.buttons}>
          <button
            type="button"
            className="btn"
            data-variant="ghost"
            data-size="icon"
            data-small
            aria-label="First step"
            disabled={index === 0}
            onClick={() => go(0)}
          >
            <Icons.skipPrev />
          </button>
          <button
            type="button"
            className="btn"
            data-variant="ghost"
            data-size="icon"
            data-small
            aria-label="Previous step"
            disabled={index === 0}
            onClick={() => go(index - 1)}
          >
            <Icons.prev />
          </button>
          <button
            type="button"
            className="btn"
            data-variant="sky"
            data-size="icon"
            data-small
            aria-label={playing ? "Pause autoplay" : "Autoplay"}
            aria-pressed={playing}
            onClick={togglePlay}
          >
            {playing ? <Icons.pause /> : <Icons.play />}
          </button>
          <button
            type="button"
            className="btn"
            data-size="icon"
            data-small
            aria-label="Next step"
            disabled={index === last}
            onClick={() => go(index + 1)}
          >
            <Icons.next />
          </button>
          <button
            type="button"
            className="btn"
            data-variant="ghost"
            data-size="icon"
            data-small
            aria-label="Last step"
            disabled={index === last}
            onClick={() => go(last)}
          >
            <Icons.skipNext />
          </button>
        </div>
        <fieldset className={styles.dots}>
          <legend className="sr-only">Jump to step</legend>
          {steps.map((step, dot) => (
            <button
              key={`${uid}-${step.title}`}
              type="button"
              className={styles.dot}
              data-active={dot === index}
              data-done={dot < index}
              aria-label={`Step ${dot + 1}: ${step.title}`}
              aria-current={dot === index ? "step" : undefined}
              data-sound="tab"
              onClick={() => go(dot)}
            />
          ))}
        </fieldset>
      </footer>
    </section>
  );
}
