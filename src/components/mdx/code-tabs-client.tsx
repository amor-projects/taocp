"use client";

import { motion } from "motion/react";
import { type KeyboardEvent, type ReactNode, useId, useRef, useState } from "react";
import styles from "./code-tabs.module.css";

interface CodeTabsClientProps {
  tabs: Array<{ label: string; content: ReactNode }>;
}

export function CodeTabsClient({ tabs }: CodeTabsClientProps) {
  const [active, setActive] = useState(0);
  const uid = useId();
  const listRef = useRef<HTMLDivElement>(null);

  const select = (index: number, focus = false) => {
    setActive(index);
    if (focus) listRef.current?.querySelectorAll<HTMLElement>('[role="tab"]')[index]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const last = tabs.length - 1;
    const keys: Record<string, number> = {
      ArrowRight: active === last ? 0 : active + 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    };
    const next = keys[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next, true);
  };

  return (
    <div className={styles.tabs}>
      <div ref={listRef} className={styles.list} role="tablist" aria-label="Code alternatives">
        {tabs.map((tab, index) => {
          const selected = index === active;
          return (
            <button
              key={tab.label}
              type="button"
              role="tab"
              id={`${uid}-tab-${index}`}
              aria-selected={selected}
              aria-controls={`${uid}-panel-${index}`}
              tabIndex={selected ? 0 : -1}
              data-sound="tab"
              className={styles.tab}
              onClick={() => select(index)}
              onKeyDown={onKeyDown}
            >
              {selected && (
                <motion.span
                  layoutId={`${uid}-pill`}
                  className={styles.pill}
                  transition={{ type: "spring", stiffness: 520, damping: 36 }}
                />
              )}
              <span className={styles.tabLabel}>{tab.label}</span>
            </button>
          );
        })}
      </div>
      {tabs.map((tab, index) => (
        <div
          key={tab.label}
          role="tabpanel"
          id={`${uid}-panel-${index}`}
          aria-labelledby={`${uid}-tab-${index}`}
          hidden={index !== active}
          className={styles.panel}
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
