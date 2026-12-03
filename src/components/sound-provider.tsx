"use client";

import type { SoundName } from "button-sounds";
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useSyncExternalStore,
} from "react";
import {
  SOUND_BASE_PATH,
  SOUND_STORAGE_KEY,
  SOUND_VOLUME,
  SOUNDS,
  type SoundKey,
  soundKeyForTarget,
} from "@/lib/sounds";

// ── Persisted on/off preference, as a tiny external store ───────────────────
const listeners = new Set<() => void>();
let enabledCache: boolean | null = null;

function readEnabled(): boolean {
  if (enabledCache !== null) return enabledCache;
  try {
    enabledCache = window.localStorage.getItem(SOUND_STORAGE_KEY) !== "off";
  } catch {
    enabledCache = true;
  }
  return enabledCache;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function writeEnabled(next: boolean): void {
  enabledCache = next;
  try {
    window.localStorage.setItem(SOUND_STORAGE_KEY, next ? "on" : "off");
  } catch {
    // ignore: preference then lasts for this visit only
  }
  for (const listener of listeners) listener();
}

// ── Context ──────────────────────────────────────────────────────────────────
interface SoundApi {
  enabled: boolean;
  setEnabled: (next: boolean) => void;
  play: (key: SoundKey) => void;
}

const SoundContext = createContext<SoundApi>({
  enabled: false,
  setEnabled: () => {},
  play: () => {},
});

export function useSound(): SoundApi {
  return useContext(SoundContext);
}

type ButtonSounds = typeof import("button-sounds");

const jitter = () => 0.96 + Math.random() * 0.08;

export function SoundProvider({ children }: { children: ReactNode }) {
  const enabled = useSyncExternalStore(subscribe, readEnabled, () => true);
  const enabledRef = useRef(enabled);
  enabledRef.current = enabled;
  const libRef = useRef<Promise<ButtonSounds> | null>(null);

  const getLib = useCallback((): Promise<ButtonSounds> => {
    libRef.current ??= import("button-sounds").then((lib) => {
      lib.setPath(SOUND_BASE_PATH);
      return lib;
    });
    return libRef.current;
  }, []);

  const trigger = useCallback(
    (name: SoundName, phase: "press" | "release") => {
      void getLib()
        .then((lib) => {
          const options = { volume: SOUND_VOLUME, playbackRate: jitter() };
          if (phase === "press") lib.press(name, options);
          else lib.release(name, options);
        })
        .catch(() => {});
    },
    [getLib],
  );

  const play = useCallback(
    (key: SoundKey) => {
      if (!enabledRef.current) return;
      const name = SOUNDS[key];
      trigger(name, "press");
      window.setTimeout(() => trigger(name, "release"), 70);
    },
    [trigger],
  );

  // Delegated press/release for every button, link and tab on the page.
  useEffect(() => {
    let held: SoundName | null = null;

    const press = (target: EventTarget | null) => {
      if (!enabledRef.current) return;
      const key = soundKeyForTarget(target);
      if (!key) return;
      held = SOUNDS[key];
      trigger(held, "press");
    };
    const release = () => {
      if (!held) return;
      trigger(held, "release");
      held = null;
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      press(event.target);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || (event.key !== "Enter" && event.key !== " ")) return;
      if (!(event.target instanceof Element) || event.target.matches("input, textarea, select"))
        return;
      press(event.target);
    };
    const onKeyUp = (event: KeyboardEvent) => {
      if (event.key === "Enter" || event.key === " ") release();
    };

    window.addEventListener("pointerdown", onPointerDown, true);
    window.addEventListener("pointerup", release, true);
    window.addEventListener("pointercancel", release, true);
    window.addEventListener("keydown", onKeyDown, true);
    window.addEventListener("keyup", onKeyUp, true);

    // Warm up the library and the default click once the browser is idle.
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1500));
    idle(() => {
      if (enabledRef.current)
        void getLib()
          .then((lib) => lib.load(SOUNDS.click))
          .catch(() => {});
    });

    return () => {
      window.removeEventListener("pointerdown", onPointerDown, true);
      window.removeEventListener("pointerup", release, true);
      window.removeEventListener("pointercancel", release, true);
      window.removeEventListener("keydown", onKeyDown, true);
      window.removeEventListener("keyup", onKeyUp, true);
    };
  }, [getLib, trigger]);

  const api = useMemo<SoundApi>(
    () => ({ enabled, setEnabled: writeEnabled, play }),
    [enabled, play],
  );
  return <SoundContext.Provider value={api}>{children}</SoundContext.Provider>;
}
