"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState, useSyncExternalStore } from "react";
import { emitMascot } from "@/lib/mascot-bus";
import {
  getProgressSnapshot,
  getServerProgressSnapshot,
  setInstallmentDone,
  subscribeProgress,
} from "@/lib/progress";
import { Bitsy } from "./bitsy";
import { Icons } from "./icons";
import styles from "./mark-done.module.css";
import { useSound } from "./sound-provider";

const CONFETTI = [
  "var(--sun)",
  "var(--coral)",
  "var(--sky)",
  "var(--mint)",
  "var(--peach)",
  "var(--leaf)",
];
const PIECES = 18;

export function MarkDone({ slug }: { slug: string }) {
  const done = useSyncExternalStore(
    subscribeProgress,
    getProgressSnapshot,
    getServerProgressSnapshot,
  ).includes(slug);
  const [burst, setBurst] = useState(0);
  const { play } = useSound();

  const toggle = () => {
    const next = !done;
    setInstallmentDone(slug, next);
    if (next) {
      play("success");
      setBurst((value) => value + 1);
      emitMascot({ mood: "happy", say: "Another installment mastered. Nicely done!", ms: 2600 });
    } else {
      play("off");
    }
  };

  return (
    <aside className={styles.wrap} aria-label="Progress">
      <Bitsy size={96} mood={done ? "happy" : "idle"} look />
      <div className={styles.text}>
        <p className={styles.line}>
          {done ? "Nice work! This installment is finished." : "Reached the end?"}
        </p>
        <div className={styles.action}>
          <button
            type="button"
            className="btn"
            data-variant={done ? "ghost" : "mint"}
            data-sound="off"
            aria-pressed={done}
            onClick={toggle}
          >
            {done ? <Icons.checkCircle /> : <Icons.check />}
            {done ? "Finished (undo)" : "Mark as finished"}
          </button>
          <AnimatePresence>
            {burst > 0 && done && (
              <span key={burst} className={styles.burst} aria-hidden="true">
                {Array.from({ length: PIECES }, (_, i) => {
                  const angle = (i / PIECES) * Math.PI * 2;
                  const distance = 70 + (i % 3) * 22;
                  return (
                    <motion.span
                      // biome-ignore lint/suspicious/noArrayIndexKey: fixed-size decorative list
                      key={i}
                      className={styles.piece}
                      style={{
                        background: CONFETTI[i % CONFETTI.length],
                        borderRadius: i % 2 ? "50%" : "2px",
                      }}
                      initial={{ x: 0, y: 0, opacity: 1, scale: 1, rotate: 0 }}
                      animate={{
                        x: Math.cos(angle) * distance,
                        y: Math.sin(angle) * distance - 18,
                        opacity: 0,
                        scale: 0.5,
                        rotate: 220,
                      }}
                      transition={{ duration: 0.9, ease: "easeOut" }}
                    />
                  );
                })}
              </span>
            )}
          </AnimatePresence>
        </div>
      </div>
    </aside>
  );
}
