"use client";

import { useEffect, useState } from "react";
import type { TocEntry } from "@/lib/mdx/rehype-toc";
import styles from "./toc.module.css";

export function Toc({ entries }: { entries: TocEntry[] }) {
  const [active, setActive] = useState<string | null>(entries[0]?.id ?? null);

  useEffect(() => {
    const headings = entries
      .map((entry) => document.getElementById(entry.id))
      .filter((el): el is HTMLElement => el !== null);
    if (headings.length === 0) return;
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (records) => {
        for (const record of records) {
          if (record.isIntersecting) visible.add(record.target.id);
          else visible.delete(record.target.id);
        }
        const first = headings.find((h) => visible.has(h.id));
        if (first) setActive(first.id);
      },
      { rootMargin: "-80px 0px -65% 0px", threshold: 0 },
    );
    for (const heading of headings) observer.observe(heading);
    return () => observer.disconnect();
  }, [entries]);

  if (entries.length === 0) return null;

  const list = (
    <ol className={styles.list}>
      {entries.map((entry) => (
        <li key={entry.id} data-depth={entry.depth}>
          <a
            href={`#${entry.id}`}
            className={styles.link}
            aria-current={active === entry.id ? "location" : undefined}
            data-sound="off"
          >
            {entry.text}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <details className={styles.mobile}>
        <summary className={styles.summary}>On this page</summary>
        <nav aria-label="On this page">{list}</nav>
      </details>
      <nav className={styles.desktop} aria-label="On this page">
        <p className={styles.heading}>On this page</p>
        {list}
      </nav>
    </>
  );
}
