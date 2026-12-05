"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { euclidSteps, euclidTiles } from "@/lib/euclid";
import { nextMascotPrompt } from "@/lib/mascot-prompts";
import { Bitsy } from "../bitsy";
import { Icons } from "../icons";
import styles from "./euclid-playground.module.css";

const STEP_MS = 1150;
const MAX = 999;
const FILLS = ["sky", "mint", "sun", "peach", "coral"] as const;

function parseInput(value: string): number | null {
  if (!/^\d{1,3}$/.test(value.trim())) return null;
  const n = Number(value);
  return n >= 1 && n <= MAX ? n : null;
}

export function EuclidPlayground() {
  const [mText, setMText] = useState("544");
  const [nText, setNText] = useState("119");
  const [run, setRun] = useState(0);
  const [shown, setShown] = useState(0);
  const [mascotMessage, setMascotMessage] = useState("Tap Bitsy for an algorithmic insight.");
  const previousMascotPrompt = useRef<string | undefined>(undefined);
  const reduce = useReducedMotion();
  const idM = useId();
  const idN = useId();

  const m = parseInput(mText);
  const n = parseInput(nText);
  const valid = m !== null && n !== null;
  const big = valid ? Math.max(m, n) : 544;
  const small = valid ? Math.min(m, n) : 119;

  const steps = useMemo(() => euclidSteps(big, small), [big, small]);
  const tiles = useMemo(() => euclidTiles(big, small), [big, small]);
  const answer = steps[steps.length - 1]?.n ?? 0;
  const done = shown >= steps.length;
  const thin = big / small > 12;

  // Reveal one division step at a time.
  // biome-ignore lint/correctness/useExhaustiveDependencies: `run` restarts the animation on demand
  useEffect(() => {
    if (reduce) {
      setShown(steps.length);
      return;
    }
    setShown(0);
    const timers = steps.map((_, index) =>
      window.setTimeout(() => setShown(index + 1), 350 + index * STEP_MS),
    );
    return () => {
      for (const timer of timers) window.clearTimeout(timer);
    };
  }, [steps, run, reduce]);

  const surprise = () => {
    // Pick a gcd g and two different multipliers, so the answer is interesting and the rectangle isn't too thin.
    for (let attempt = 0; attempt < 20; attempt++) {
      const g = 1 + Math.floor(Math.random() * 12);
      const q = 2 + Math.floor(Math.random() * 14);
      const p = q + 1 + Math.floor(Math.random() * q * 3);
      if (g * p > MAX || p / q > 8) continue;
      setMText(String(g * p));
      setNText(String(g * q));
      setRun((value) => value + 1);
      return;
    }
  };

  const labelEvery = (size: number) => size * (460 / big) >= 24;

  return (
    <section className={styles.card} aria-labelledby={`${idM}-title`}>
      <div className={styles.mascot}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={mascotMessage}
            className={styles.mascotBubble}
            role="status"
            initial={{ opacity: 0, y: 6, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
          >
            {mascotMessage}
          </motion.p>
        </AnimatePresence>
        <Bitsy
          size={104}
          mood={done ? "happy" : "think"}
          look
          interactive
          interactionLabel="Ask Bitsy for an algorithmic insight or a laugh"
          onInteract={() => {
            const prompt = nextMascotPrompt(previousMascotPrompt.current);
            previousMascotPrompt.current = prompt.text;
            setMascotMessage(prompt.text);
          }}
        />
      </div>
      <h2 className={styles.title} id={`${idM}-title`}>
        Euclid's algorithm, drawn
      </h2>
      <p className={styles.blurb}>
        Cut the biggest possible squares off a rectangle, then repeat on what's left. The last
        square's side is the greatest common divisor.
      </p>

      <div className={styles.inputs}>
        <label className={styles.field} htmlFor={idM}>
          <span>m</span>
          <input
            id={idM}
            className={styles.input}
            inputMode="numeric"
            value={mText}
            aria-invalid={m === null}
            onChange={(event) => setMText(event.target.value)}
          />
        </label>
        <label className={styles.field} htmlFor={idN}>
          <span>n</span>
          <input
            id={idN}
            className={styles.input}
            inputMode="numeric"
            value={nText}
            aria-invalid={n === null}
            onChange={(event) => setNText(event.target.value)}
          />
        </label>
        <button
          type="button"
          className="btn"
          data-size="sm"
          onClick={() => setRun((value) => value + 1)}
        >
          <Icons.replay /> Replay
        </button>
        <button
          type="button"
          className="btn"
          data-variant="ghost"
          data-size="sm"
          onClick={surprise}
        >
          <Icons.shuffle /> Surprise me
        </button>
      </div>
      {!valid && <p className={styles.warn}>Enter whole numbers from 1 to {MAX}.</p>}
      {valid && thin && (
        <p className={styles.warn}>
          That rectangle is very thin. Try numbers within about 12× of each other to see the tiles.
        </p>
      )}

      <div className={styles.stage}>
        <svg
          key={`${big}-${small}-${run}`}
          className={styles.svg}
          viewBox={`0 0 ${big} ${small}`}
          style={{ aspectRatio: `${big} / ${small}` }}
          role="img"
          aria-label={`A ${big} by ${small} rectangle cut into squares by Euclid's algorithm. The smallest squares have side ${answer}.`}
        >
          {tiles.map((tile) => {
            const visible = shown > tile.step;
            const final = tile.step === steps.length - 1;
            const fill = final ? "final" : FILLS[tile.step % FILLS.length];
            return (
              <motion.g
                key={`${tile.x}-${tile.y}-${tile.size}`}
                initial={false}
                animate={visible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.55 }}
                transition={{
                  type: "spring",
                  stiffness: 420,
                  damping: 22,
                  delay: visible ? (tile.x + tile.y) / (big * 14) : 0,
                }}
                style={{ transformBox: "fill-box", transformOrigin: "center" }}
              >
                <rect
                  className={styles.tile}
                  data-fill={fill}
                  x={tile.x}
                  y={tile.y}
                  width={tile.size}
                  height={tile.size}
                  rx={Math.min(tile.size * 0.08, 6)}
                />
                {labelEvery(tile.size) && (
                  <text
                    className={styles.tileLabel}
                    x={tile.x + tile.size / 2}
                    y={tile.y + tile.size / 2}
                    style={{ fontSize: Math.min(tile.size * 0.4, big / 20) }}
                  >
                    {tile.size}
                  </text>
                )}
              </motion.g>
            );
          })}
        </svg>
      </div>

      <ol className={styles.steps} aria-live="polite">
        {steps.slice(0, shown).map((step) => (
          <li key={`${step.m}-${step.n}`} className={styles.step}>
            <code>
              {step.m} = {step.q} × {step.n} + {step.r}
            </code>
          </li>
        ))}
        {done && valid && (
          <li className={styles.result}>
            Remainder 0, so gcd({big}, {small}) = <strong>{answer}</strong>
          </li>
        )}
      </ol>
    </section>
  );
}
