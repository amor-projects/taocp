"use client";

import { motion } from "motion/react";
import { useCallback, useEffect, useSyncExternalStore } from "react";
import { parseThemePref, resolveTheme, THEME_STORAGE_KEY, type ThemePref } from "@/lib/theme";
import { Icons } from "./icons";
import { useSound } from "./sound-provider";
import styles from "./theme-toggle.module.css";

const EVENT = "taocp:theme-change";
const mediaQuery = () => window.matchMedia("(prefers-color-scheme: dark)");

function readPref(): ThemePref {
  return parseThemePref(document.documentElement.dataset.themePref);
}

function subscribe(listener: () => void): () => void {
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}

function applyPref(pref: ThemePref): void {
  const root = document.documentElement;
  root.dataset.themePref = pref;
  root.dataset.theme = resolveTheme(pref, mediaQuery().matches);
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, pref);
  } catch {
    // ignore: the choice then lasts for this visit only
  }
  window.dispatchEvent(new Event(EVENT));
}

const OPTIONS: Array<{ pref: ThemePref; label: string; Icon: (typeof Icons)["sun"] }> = [
  { pref: "system", label: "Match my device", Icon: Icons.auto },
  { pref: "light", label: "Light", Icon: Icons.sun },
  { pref: "dark", label: "Dark", Icon: Icons.moon },
];

export function ThemeToggle() {
  const pref = useSyncExternalStore(subscribe, readPref, () => "system" as ThemePref);
  const { play } = useSound();

  // While following the system, track OS-level changes live.
  useEffect(() => {
    if (pref !== "system") return;
    const query = mediaQuery();
    const onChange = () => {
      document.documentElement.dataset.theme = resolveTheme("system", query.matches);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [pref]);

  const choose = useCallback(
    (next: ThemePref) => {
      if (next === readPref()) return;
      applyPref(next);
      play(document.documentElement.dataset.theme === "dark" ? "off" : "on");
    },
    [play],
  );

  return (
    <fieldset className={styles.group}>
      <legend className="sr-only">Color theme</legend>
      {OPTIONS.map(({ pref: value, label, Icon }) => {
        const active = pref === value;
        return (
          <label
            key={value}
            className={styles.option}
            title={label}
            data-active={active}
            data-sound="off"
          >
            <input
              type="radio"
              name="theme"
              className={`sr-only ${styles.input}`}
              value={value}
              checked={active}
              aria-label={label}
              onChange={() => choose(value)}
            />
            {active && (
              <motion.span
                layoutId="theme-thumb"
                className={styles.thumb}
                transition={{ type: "spring", stiffness: 520, damping: 34 }}
              />
            )}
            <Icon className={styles.icon} />
          </label>
        );
      })}
    </fieldset>
  );
}
