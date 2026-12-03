"use client";

import { Icons } from "./icons";
import { useSound } from "./sound-provider";

export function SoundToggle() {
  const { enabled, setEnabled, play } = useSound();
  return (
    <button
      type="button"
      className="btn"
      data-variant="ghost"
      data-size="icon"
      data-sound="off"
      aria-pressed={!enabled}
      aria-label={enabled ? "Mute button sounds" : "Turn button sounds on"}
      title={enabled ? "Mute button sounds" : "Turn button sounds on"}
      onClick={() => {
        const next = !enabled;
        setEnabled(next);
        // play() reads the freshly updated preference on the next tick
        if (next) window.setTimeout(() => play("on"), 0);
      }}
    >
      {enabled ? <Icons.speakerOn /> : <Icons.speakerOff />}
    </button>
  );
}
