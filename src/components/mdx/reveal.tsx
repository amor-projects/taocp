"use client";

import { AnimatePresence, motion } from "motion/react";
import { type ReactNode, useId, useState } from "react";
import { cx } from "@/lib/cx";
import { Icons } from "../icons";
import styles from "./reveal.module.css";

interface RevealProps {
  kind: "hint" | "solution";
  label: string;
  children?: ReactNode;
}

export function Reveal({ kind, label, children }: RevealProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const Icon = open ? Icons.unlock : Icons.lock;
  return (
    <div className={cx(styles.reveal, styles[kind])} data-open={open}>
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls={panelId}
        data-sound={open ? "close" : "open"}
        onClick={() => setOpen((value) => !value)}
      >
        <Icon className={styles.icon} />
        <span>{open ? (kind === "hint" ? "Hide the hint" : "Hide the solution") : label}</span>
        <Icons.chevronDown className={styles.chevron} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            key="panel"
            className={styles.panel}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 38 }}
          >
            <div className={styles.content}>{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
