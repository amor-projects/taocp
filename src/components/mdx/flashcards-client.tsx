"use client";

import { motion } from "motion/react";
import { type KeyboardEvent, type ReactNode, useState } from "react";
import { emitMascot } from "@/lib/mascot-bus";
import { Icons } from "../icons";
import { useSound } from "../sound-provider";
import styles from "./flashcards.module.css";

interface FlashcardsClientProps {
  cards: Array<{ id: string; front: ReactNode; back: ReactNode }>;
}

type Verdict = "know" | "again";

function shuffled<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j] as T, copy[i] as T];
  }
  return copy;
}

export function FlashcardsClient({ cards }: FlashcardsClientProps) {
  const [order, setOrder] = useState(() => cards.map((_, i) => i));
  const [position, setPosition] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [verdicts, setVerdicts] = useState<Record<string, Verdict>>({});
  const { play } = useSound();

  const card = cards[order[position] ?? 0];
  const known = Object.values(verdicts).filter((v) => v === "know").length;
  const finished = Object.keys(verdicts).length === cards.length;

  const move = (delta: number) => {
    setFlipped(false);
    setPosition((value) => (value + delta + cards.length) % cards.length);
  };

  const flip = () => {
    play("flip");
    setFlipped((value) => !value);
  };

  const judge = (verdict: Verdict) => {
    if (!card) return;
    const nextVerdicts = { ...verdicts, [card.id]: verdict };
    setVerdicts(nextVerdicts);
    if (verdict === "know") play("success");
    if (
      Object.keys(nextVerdicts).length === cards.length &&
      Object.values(nextVerdicts).every((value) => value === "know")
    ) {
      emitMascot({
        mood: "happy",
        say: "Whole deck mastered. Your memory is getting stronger!",
        ms: 3200,
      });
    }
    if (position < cards.length - 1) move(1);
    else setFlipped(false);
  };

  const restart = () => {
    setVerdicts({});
    setPosition(0);
    setFlipped(false);
  };

  const shuffle = () => {
    setOrder(shuffled(cards.map((_, i) => i)));
    setPosition(0);
    setFlipped(false);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowRight") move(1);
    else if (event.key === "ArrowLeft") move(-1);
    else return;
    event.preventDefault();
  };

  if (!card) return null;

  return (
    <section
      className={styles.deck}
      aria-roledescription="flashcard deck"
      aria-label="Flashcards"
      onKeyDown={onKeyDown}
    >
      <header className={styles.top}>
        <span className={styles.counter}>
          Card {position + 1} of {cards.length}
        </span>
        <span className={styles.score}>
          <span className={styles.bar} aria-hidden="true">
            <span
              className={styles.barFill}
              style={{ width: `${(known / cards.length) * 100}%` }}
            />
          </span>
          {known}/{cards.length} known
        </span>
      </header>

      <button
        type="button"
        className={styles.cardButton}
        onClick={flip}
        aria-pressed={flipped}
        data-sound="off"
        aria-label={
          flipped
            ? "Showing the answer. Press to see the question."
            : "Showing the question. Press to see the answer."
        }
      >
        <motion.div
          className={styles.card}
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
        >
          <div className={styles.face} data-side="front" aria-hidden={flipped}>
            <span className={styles.faceLabel}>Question</span>
            <div className={styles.faceBody}>{card.front}</div>
            <span className={styles.hint}>
              <Icons.flip /> tap to flip
            </span>
          </div>
          <div className={styles.face} data-side="back" aria-hidden={!flipped}>
            <span className={styles.faceLabel}>Answer</span>
            <div className={styles.faceBody}>{card.back}</div>
          </div>
        </motion.div>
      </button>

      <footer className={styles.controls}>
        <div className={styles.group}>
          <button
            type="button"
            className="btn"
            data-variant="ghost"
            data-size="icon"
            data-small
            aria-label="Previous card"
            onClick={() => move(-1)}
          >
            <Icons.prev />
          </button>
          <button
            type="button"
            className="btn"
            data-variant="ghost"
            data-size="icon"
            data-small
            aria-label="Next card"
            onClick={() => move(1)}
          >
            <Icons.next />
          </button>
          <button
            type="button"
            className="btn"
            data-variant="ghost"
            data-size="sm"
            onClick={shuffle}
          >
            <Icons.shuffle /> Shuffle
          </button>
        </div>
        <div className={styles.group}>
          {finished ? (
            <button
              type="button"
              className="btn"
              data-variant="mint"
              data-size="sm"
              onClick={restart}
            >
              <Icons.replay /> Start over
            </button>
          ) : (
            <>
              <button
                type="button"
                className="btn"
                data-variant="coral"
                data-size="sm"
                onClick={() => judge("again")}
                data-sound="off"
                disabled={!flipped}
              >
                Again
              </button>
              <button
                type="button"
                className="btn"
                data-variant="mint"
                data-size="sm"
                onClick={() => judge("know")}
                data-sound="off"
                disabled={!flipped}
              >
                <Icons.check /> Got it
              </button>
            </>
          )}
        </div>
      </footer>
    </section>
  );
}
