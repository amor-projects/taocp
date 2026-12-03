"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { copyText, textToCopy } from "@/lib/clipboard";
import styles from "./copy-button.module.css";
import { Icons } from "./icons";
import { useSound } from "./sound-provider";

interface CopyButtonProps {
  /** Visible label, e.g. "Copy" or "Copy LaTeX". */
  label: string;
  /** Screen-reader description of what gets copied. */
  description: string;
}

/** Copies the text of the nearest [data-copyable] ancestor (see lib/clipboard.ts → textToCopy). */
export function CopyButton({ label, description }: CopyButtonProps) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<number | undefined>(undefined);
  const { play } = useSound();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onClick = async (event: React.MouseEvent<HTMLButtonElement>) => {
    const text = textToCopy(event.currentTarget);
    const ok = text !== null && (await copyText(text));
    setState(ok ? "copied" : "failed");
    if (ok) play("success");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 1800);
  };

  return (
    <button
      type="button"
      className={styles.button}
      data-state={state}
      data-sound="off"
      onClick={onClick}
      aria-label={`${label}: ${description}`}
    >
      <span className={styles.icon} aria-hidden="true">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={state === "copied" ? "check" : "copy"}
            initial={{ scale: 0.4, rotate: -30, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            exit={{ scale: 0.4, opacity: 0 }}
            transition={{ type: "spring", stiffness: 600, damping: 24 }}
            className={styles.iconInner}
          >
            {state === "copied" ? <Icons.check /> : <Icons.copy />}
          </motion.span>
        </AnimatePresence>
      </span>
      <span className={styles.label} aria-hidden="true">
        {state === "copied" ? "Copied!" : state === "failed" ? "Press Ctrl+C" : label}
      </span>
      <span className="sr-only" role="status">
        {state === "copied" ? "Copied to clipboard" : state === "failed" ? "Copy failed" : ""}
      </span>
    </button>
  );
}
