import type { SoundName } from "button-sounds";

/** Where the self-hosted MP3s live (see /public/sounds). */
export const SOUND_BASE_PATH = "/sounds/";
export const SOUND_STORAGE_KEY = "taocp:sound";
/** Josh Comeau's advice: quiet by default (25–50%), and always mutable. */
export const SOUND_VOLUME = 0.3;

/** Semantic roles → the Button Sounds recordings we ship. */
export const SOUNDS = {
  click: "hi75-soft",
  tab: "uhk-soft",
  on: "tonal-on",
  off: "tonal-off",
  open: "lock-open",
  close: "lock-closed",
  success: "synth-on",
  flip: "carson-microflip",
} as const satisfies Record<string, SoundName>;

export type SoundKey = keyof typeof SOUNDS;

export function isSoundKey(value: string | undefined): value is SoundKey {
  return value !== undefined && Object.hasOwn(SOUNDS, value);
}

const INTERACTIVE =
  'button, a[href], summary, [role="tab"], [role="button"], input[type="checkbox"], input[type="radio"]';

/**
 * Decides which sound (if any) a pointer/keyboard target should make.
 *  - data-sound="off"  → silent (also silences everything inside)
 *  - data-sound="<key>" → that sound
 *  - any other button / link / tab → the default click
 */
export function soundKeyForTarget(target: EventTarget | null): SoundKey | null {
  if (!(target instanceof Element)) return null;
  const tagged = target.closest<HTMLElement>("[data-sound]");
  if (tagged) {
    const value = tagged.dataset.sound;
    if (value === "off") return null;
    if (isSoundKey(value)) return value;
  }
  const interactive = target.closest<HTMLElement>(INTERACTIVE);
  if (!interactive) return null;
  if (interactive.matches(":disabled") || interactive.getAttribute("aria-disabled") === "true") {
    return null;
  }
  return "click";
}
