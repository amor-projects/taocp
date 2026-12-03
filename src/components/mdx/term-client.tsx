"use client";

import Link from "next/link";
import { type ReactNode, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import styles from "./term.module.css";

interface TermClientProps {
  id: string;
  term: string;
  short: string;
  children: ReactNode;
}

export function TermClient({ id, term, short, children }: TermClientProps) {
  const [open, setOpen] = useState(false);
  const [shift, setShift] = useState(0);
  const cardRef = useRef<HTMLSpanElement>(null);
  const rootRef = useRef<HTMLSpanElement>(null);
  const cardId = useId();

  // Keep the card inside the viewport horizontally.
  useLayoutEffect(() => {
    if (!open || !cardRef.current) return;
    const box = cardRef.current.getBoundingClientRect();
    const margin = 12;
    const base = box.left - shift;
    const right = base + box.width;
    let next = 0;
    if (base < margin) next = margin - base;
    else if (right > window.innerWidth - margin) next = window.innerWidth - margin - right;
    if (next !== shift) setShift(next);
  }, [open, shift]);

  // Escape or a press outside closes it (needed for touch, where there's no hover).
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: hover is a mouse-only enhancement; the button inside is the accessible control
    <span
      ref={rootRef}
      className={styles.root}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className={styles.trigger}
        aria-expanded={open}
        aria-describedby={open ? cardId : undefined}
        data-sound="off"
        onClick={() => setOpen((value) => !value)}
        onFocus={() => setOpen(true)}
        onBlur={(event) => {
          if (!rootRef.current?.contains(event.relatedTarget as Node | null)) setOpen(false);
        }}
      >
        {children}
      </button>
      <span
        ref={cardRef}
        id={cardId}
        role="tooltip"
        className={styles.card}
        data-open={open}
        style={{ "--shift": `${shift}px` } as React.CSSProperties}
      >
        <strong className={styles.term}>{term}</strong>
        <span className={styles.short}>{short}</span>
        <Link className={styles.more} href={`/glossary#${id}`} data-sound="off">
          Open in glossary
        </Link>
      </span>
    </span>
  );
}
