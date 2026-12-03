// @vitest-environment jsdom
import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { SOUND_NAMES } from "button-sounds";
import { describe, expect, it } from "vitest";
import { isSoundKey, SOUND_BASE_PATH, SOUNDS, soundKeyForTarget } from "./sounds";

describe("sound assets", () => {
  it("only uses recordings that exist in the Button Sounds library", () => {
    for (const name of Object.values(SOUNDS)) expect(SOUND_NAMES).toContain(name);
  });

  it("ships every MP3 it references, self-hosted under /public/sounds", () => {
    expect(SOUND_BASE_PATH).toBe("/sounds/");
    for (const name of new Set(Object.values(SOUNDS))) {
      const file = path.join(process.cwd(), "public", "sounds", `${name}.mp3`);
      expect(existsSync(file), `${name}.mp3 missing`).toBe(true);
      expect(statSync(file).size).toBeGreaterThan(10_000);
    }
  });

  it("validates sound keys", () => {
    expect(isSoundKey("click")).toBe(true);
    expect(isSoundKey("toString")).toBe(false);
    expect(isSoundKey(undefined)).toBe(false);
  });
});

describe("soundKeyForTarget", () => {
  const mount = (html: string) => {
    document.body.innerHTML = html;
    return document.body;
  };

  it("gives plain buttons and links the default click", () => {
    const root = mount('<button id="b">x</button><a id="a" href="/x">y</a><span id="s">z</span>');
    expect(soundKeyForTarget(root.querySelector("#b"))).toBe("click");
    expect(soundKeyForTarget(root.querySelector("#a"))).toBe("click");
    expect(soundKeyForTarget(root.querySelector("#s"))).toBeNull();
  });

  it("honours data-sound, including on ancestors of the pressed element", () => {
    const root = mount(
      '<button data-sound="flip"><svg id="icon"></svg></button><button data-sound="off" id="quiet">q</button>',
    );
    expect(soundKeyForTarget(root.querySelector("#icon"))).toBe("flip");
    expect(soundKeyForTarget(root.querySelector("#quiet"))).toBeNull();
  });

  it("stays silent for disabled controls and non-elements", () => {
    const root = mount(
      '<button disabled id="d">d</button><div role="button" aria-disabled="true" id="r">r</div>',
    );
    expect(soundKeyForTarget(root.querySelector("#d"))).toBeNull();
    expect(soundKeyForTarget(root.querySelector("#r"))).toBeNull();
    expect(soundKeyForTarget(null)).toBeNull();
  });

  it("ignores unknown data-sound values and falls back to click on buttons", () => {
    const root = mount('<button data-sound="bogus" id="b">b</button>');
    expect(soundKeyForTarget(root.querySelector("#b"))).toBe("click");
  });
});
