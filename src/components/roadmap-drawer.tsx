"use client";

import Link from "next/link";
import { useCallback, useRef, useState, useSyncExternalStore } from "react";
import { getProgressSnapshot, getServerProgressSnapshot, subscribeProgress } from "@/lib/progress";
import type { Accent } from "@/lib/roadmap";
import { Icons } from "./icons";
import styles from "./roadmap-drawer.module.css";

export interface DrawerItem {
  slug: string;
  n: number;
  title: string;
  sections: string;
  ready: boolean;
  optional: boolean;
}

export interface DrawerWave {
  id: string;
  title: string;
  accent: Accent;
  items: DrawerItem[];
}

export function RoadmapDrawer({ waves }: { waves: DrawerWave[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [closing, setClosing] = useState(false);
  const done = useSyncExternalStore(
    subscribeProgress,
    getProgressSnapshot,
    getServerProgressSnapshot,
  );

  const open = useCallback(() => {
    setClosing(false);
    dialog.current?.showModal();
  }, []);

  const close = useCallback(() => {
    const element = dialog.current;
    if (!element?.open) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      element.close();
      return;
    }
    setClosing(true);
  }, []);

  return (
    <>
      <button
        type="button"
        className="btn"
        data-variant="ghost"
        data-size="sm"
        onClick={open}
        aria-haspopup="dialog"
      >
        <Icons.map /> Roadmap
      </button>
      <dialog
        ref={dialog}
        className={styles.dialog}
        data-closing={closing}
        aria-label="Roadmap of installments"
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
        onClick={(event) => {
          if (event.target === dialog.current) close();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            close();
          }
        }}
        onAnimationEnd={(event) => {
          if (closing && event.target === event.currentTarget) {
            dialog.current?.close();
            setClosing(false);
          }
        }}
      >
        <div className={styles.panel}>
          <header className={styles.head}>
            <h2 className={styles.heading}>Roadmap</h2>
            <button
              type="button"
              className="btn"
              data-variant="ghost"
              data-size="icon"
              data-small
              aria-label="Close roadmap"
              onClick={close}
            >
              <Icons.close />
            </button>
          </header>
          <p className={styles.lede}>
            {done.length} of {waves.reduce((total, wave) => total + wave.items.length, 0)}{" "}
            installments finished.
          </p>
          <nav aria-label="Installments" className={styles.nav}>
            {waves.map((wave) => (
              <section key={wave.id} className={styles.wave} data-accent={wave.accent}>
                <h3 className={styles.waveTitle}>{wave.title}</h3>
                <ol className={styles.list}>
                  {wave.items.map((item) => {
                    const finished = done.includes(item.slug);
                    const content = (
                      <>
                        <span className={styles.num} data-done={finished}>
                          {finished ? <Icons.check /> : item.n}
                        </span>
                        <span className={styles.text}>
                          <span className={styles.title}>{item.title}</span>
                          <span className={styles.meta}>
                            {item.sections}
                            {item.optional && " (optional)"}
                            {!item.ready && " (coming soon)"}
                          </span>
                        </span>
                      </>
                    );
                    return (
                      <li key={item.slug}>
                        {item.ready ? (
                          <Link
                            href={`/learn/${item.slug}`}
                            className={styles.item}
                            onClick={close}
                          >
                            {content}
                          </Link>
                        ) : (
                          <span className={styles.item} data-disabled="true">
                            {content}
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </section>
            ))}
          </nav>
          <p className={styles.foot}>
            <Link
              href="/glossary"
              onClick={close}
              className="btn"
              data-variant="ghost"
              data-size="sm"
            >
              Open the glossary
            </Link>
          </p>
        </div>
      </dialog>
    </>
  );
}
