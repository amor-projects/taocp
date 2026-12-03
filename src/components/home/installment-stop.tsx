"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { formatPageRange } from "@/lib/pages";
import { getProgressSnapshot, getServerProgressSnapshot, subscribeProgress } from "@/lib/progress";
import type { Installment } from "@/lib/roadmap";
import { Icons } from "../icons";
import styles from "./installment-stop.module.css";

export function InstallmentStop({ item, ready }: { item: Installment; ready: boolean }) {
  const done = useSyncExternalStore(
    subscribeProgress,
    getProgressSnapshot,
    getServerProgressSnapshot,
  ).includes(item.slug);

  const body = (
    <>
      <span className={styles.marker} data-done={done} data-ready={ready}>
        {done ? <Icons.check /> : item.n}
      </span>
      <span className={styles.body}>
        <span className={styles.title}>{item.title}</span>
        <span className={styles.summary}>{item.summary}</span>
        <span className={styles.chips}>
          <span className="chip" data-tone="sky">
            {item.sections}
          </span>
          <span className="chip">pp. {formatPageRange(item.pages)}</span>
          {item.part && <span className="chip">part {item.part}</span>}
          {item.optional && (
            <span className="chip" data-tone="peach">
              optional
            </span>
          )}
          {item.mmix && (
            <span className="chip" data-tone="mint">
              MMIX edition
            </span>
          )}
          {!ready && <span className="chip">coming soon</span>}
        </span>
      </span>
    </>
  );

  return ready ? (
    <Link href={`/learn/${item.slug}`} className={styles.stop}>
      {body}
    </Link>
  ) : (
    <div className={styles.stop} data-disabled="true">
      {body}
    </div>
  );
}
