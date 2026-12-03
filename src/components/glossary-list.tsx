"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import styles from "./glossary-list.module.css";

export interface GlossaryItem {
  id: string;
  term: string;
  definition: string;
  since: number;
  sinceTitle: string;
  sinceSlug: string | null;
  related: Array<{ id: string; term: string }>;
}

export function GlossaryList({ items }: { items: GlossaryItem[] }) {
  const [query, setQuery] = useState("");
  const inputId = useId();
  const needle = query.trim().toLowerCase();

  const shown = useMemo(
    () =>
      items.filter(
        (item) =>
          needle === "" ||
          item.term.toLowerCase().includes(needle) ||
          item.definition.toLowerCase().includes(needle),
      ),
    [items, needle],
  );

  return (
    <div>
      <search className={styles.search}>
        <label htmlFor={inputId} className={styles.label}>
          Filter terms
        </label>
        <input
          id={inputId}
          type="search"
          className={styles.input}
          placeholder="Try “induction” or “gcd”"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <p className={styles.count} aria-live="polite">
          {shown.length === items.length
            ? `${items.length} terms`
            : `${shown.length} of ${items.length} terms`}
        </p>
      </search>

      {shown.length === 0 ? (
        <p className={styles.empty}>
          Nothing matches “{query}”. The glossary grows with every installment.
        </p>
      ) : (
        <dl className={styles.list}>
          {shown.map((item) => (
            <div key={item.id} id={item.id} className={styles.entry}>
              <dt className={styles.term}>{item.term}</dt>
              <dd className={styles.def}>
                <p>{item.definition}</p>
                <p className={styles.meta}>
                  {item.sinceSlug ? (
                    <Link href={`/learn/${item.sinceSlug}`}>
                      First met in installment {item.since}: {item.sinceTitle}
                    </Link>
                  ) : (
                    <span>
                      First met in installment {item.since}: {item.sinceTitle} (coming soon)
                    </span>
                  )}
                </p>
                {item.related.length > 0 && (
                  <p className={styles.related}>
                    <span>See also:</span>
                    {item.related.map((rel) => (
                      <a
                        key={rel.id}
                        className="chip"
                        data-tone="sky"
                        href={`#${rel.id}`}
                        data-sound="off"
                      >
                        {rel.term}
                      </a>
                    ))}
                  </p>
                )}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
