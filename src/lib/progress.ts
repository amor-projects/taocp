export const PROGRESS_KEY = "taocp:progress:v1";
const INITIAL_PROGRESS_KEY = "taocp:progress:initial-v1";
const FIRST_INSTALLMENT = "01-algorithms";
const INITIAL_PROGRESS: readonly string[] = Object.freeze([FIRST_INSTALLMENT]);

/** Safely parse the stored list of completed installment slugs. */
export function parseProgress(raw: string | null): string[] {
  if (!raw) return [];
  try {
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) return [];
    return [...new Set(value.filter((v): v is string => typeof v === "string"))];
  } catch {
    return [];
  }
}

export function withDone(list: readonly string[], slug: string, done: boolean): string[] {
  const without = list.filter((s) => s !== slug);
  return done ? [...without, slug] : without;
}

// ── A tiny external store, consumed with useSyncExternalStore ────────────────
let snapshot: readonly string[] = INITIAL_PROGRESS;
let loaded = false;
const listeners = new Set<() => void>();

function load(): void {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const stored = window.localStorage.getItem(PROGRESS_KEY);
    snapshot = stored === null ? INITIAL_PROGRESS : parseProgress(stored);
    if (window.localStorage.getItem(INITIAL_PROGRESS_KEY) !== "true") {
      snapshot = withDone(snapshot, FIRST_INSTALLMENT, true);
      window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(snapshot));
      window.localStorage.setItem(INITIAL_PROGRESS_KEY, "true");
    }
  } catch {
    // Keep the in-memory default if storage is unavailable.
  }
  window.addEventListener("storage", (event) => {
    if (event.key !== PROGRESS_KEY) return;
    snapshot = parseProgress(event.newValue);
    emit();
  });
}

function emit(): void {
  for (const listener of listeners) listener();
}

export function getProgressSnapshot(): readonly string[] {
  load();
  return snapshot;
}

export function getServerProgressSnapshot(): readonly string[] {
  return INITIAL_PROGRESS;
}

export function subscribeProgress(listener: () => void): () => void {
  load();
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setInstallmentDone(slug: string, done: boolean): void {
  load();
  snapshot = withDone(snapshot, slug, done);
  try {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(snapshot));
  } catch {
    // Storage can be unavailable (private mode, quota). Progress then lasts for this visit only.
  }
  emit();
}
