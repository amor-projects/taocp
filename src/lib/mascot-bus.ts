export type MascotMood = "idle" | "happy" | "think" | "wave" | "oops" | "sleepy";

export interface MascotEvent {
  mood: MascotMood;
  say?: string;
  ms?: number;
}

type Listener = (event: MascotEvent) => void;
const listeners = new Set<Listener>();

export function emitMascot(event: MascotEvent): void {
  for (const listener of listeners) listener(event);
}

export function onMascot(listener: Listener): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
