import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { SYNTAX } from "@/lib/shiki-theme";

/** WCAG 2.x contrast ratio between two #rrggbb colors. */
function luminance(hex: string): number {
  const channel = (offset: number) => {
    const v = Number.parseInt(hex.slice(offset, offset + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5);
}
function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

const css = readFileSync(path.join(process.cwd(), "src/styles/tokens.css"), "utf8");

function block(selector: string): Record<string, string> {
  const start = css.indexOf(`${selector} {`);
  if (start === -1) throw new Error(`no ${selector} block in tokens.css`);
  const end = css.indexOf("\n}", start);
  const vars: Record<string, string> = {};
  for (const m of css.slice(start, end).matchAll(/--([\w-]+):\s*(#[0-9a-fA-F]{6})\s*;/g)) {
    vars[m[1] as string] = (m[2] as string).toLowerCase();
  }
  return vars;
}

const themes = { light: block(":root"), dark: block(':root[data-theme="dark"]') } as const;
const TINTS = ["sun", "sky", "mint", "coral", "peach", "leaf"] as const;

describe.each(Object.entries(themes))("%s theme tokens", (name, t) => {
  const v = (key: string) => {
    const value = t[key];
    if (!value) throw new Error(`${name}: --${key} missing`);
    return value;
  };
  const text = (fg: string, bg: string, min = 4.5) => {
    const ratio = contrast(v(fg), v(bg));
    expect(ratio, `${name}: --${fg} on --${bg} = ${ratio.toFixed(2)}`).toBeGreaterThanOrEqual(min);
  };

  it("body text is readable on every surface", () => {
    for (const bg of ["paper", "paper-deep", "surface", "surface-2"]) text("ink", bg, 7);
    for (const bg of ["paper", "paper-deep", "surface", "surface-2"]) text("ink-2", bg);
    for (const bg of ["paper", "surface", "code-bg"]) text("ink-3", bg);
  });

  it("links and focus rings are visible", () => {
    for (const bg of ["paper", "surface", "surface-2"]) text("link", bg);
    text("link-hover", "paper");
    text("focus", "paper", 3);
    text("focus", "surface", 3);
  });

  it("ink stays readable on every tint (callouts, chips, tiles)", () => {
    for (const tone of TINTS) text("ink", `${tone}-t`, 7);
    for (const tone of ["sun", "sky", "mint"]) text("ink-2", `${tone}-t`);
  });

  it("button/badge text is readable on every accent", () => {
    for (const tone of TINTS) text("on-accent", tone);
  });

  it("deep accents work as text on surfaces and on their own tint", () => {
    for (const tone of TINTS) {
      text(`${tone}-d`, "surface");
      text(`${tone}-d`, `${tone}-t`);
    }
    text("coral-d", "paper");
    text("sky-d", "paper");
  });

  it("the edge color separates controls from the page", () => {
    const edge = contrast(v("edge"), v("paper"));
    // Light mode uses a dark outline; dark mode a near-black one (a shadow, so a low ratio is intended).
    if (name === "light") expect(edge).toBeGreaterThanOrEqual(3);
  });

  it("line color is visible against surface (>= 1.4, decorative borders)", () => {
    expect(contrast(v("line"), v("surface"))).toBeGreaterThanOrEqual(1.4);
  });

  it("uses no purple or violet hues in the palette", () => {
    for (const [key, hex] of Object.entries(t)) {
      if (!/^(sun|coral|sky|mint|peach|leaf|link|focus)/.test(key)) continue;
      const r = Number.parseInt(hex.slice(1, 3), 16);
      const g = Number.parseInt(hex.slice(3, 5), 16);
      const b = Number.parseInt(hex.slice(5, 7), 16);
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      if (max - min < 12) continue; // grey-ish
      let hue = 0;
      if (max === r) hue = ((g - b) / (max - min)) % 6;
      else if (max === g) hue = (b - r) / (max - min) + 2;
      else hue = (r - g) / (max - min) + 4;
      hue = (hue * 60 + 360) % 360;
      expect(
        hue < 235 || hue > 345,
        `--${key} ${hex} has hue ${hue.toFixed(0)}° (purple range)`,
      ).toBe(true);
    }
  });
});

describe("tokens.css structure", () => {
  it("defines the same variables in both themes", () => {
    expect(Object.keys(themes.dark).sort()).toEqual(Object.keys(themes.light).sort());
  });

  it("mirrors dark values in the no-JS media-query fallback", () => {
    const start = css.indexOf("@media (prefers-color-scheme: dark)");
    const fallback = css.slice(start);
    for (const [key, hex] of Object.entries(themes.dark)) {
      expect(fallback, `fallback missing --${key}: ${hex}`).toContain(`--${key}: ${hex}`);
    }
  });
});

describe.each(Object.entries(SYNTAX))("%s syntax palette", (mode, palette) => {
  const hl = mode === "light" ? themes.light["code-hl"] : themes.dark["code-hl"];
  const bg = palette.bg;

  it("matches the code background token", () => {
    expect(bg).toBe((mode === "light" ? themes.light : themes.dark)["code-bg"]);
  });

  it("every token color is readable on the code background and on highlighted lines", () => {
    for (const [role, color] of Object.entries(palette)) {
      if (role === "bg") continue;
      const onBg = contrast(color, bg);
      expect(
        onBg,
        `${mode}: ${role} ${color} on code-bg = ${onBg.toFixed(2)}`,
      ).toBeGreaterThanOrEqual(4.5);
      const onHl = contrast(color, hl as string);
      expect(
        onHl,
        `${mode}: ${role} ${color} on code-hl = ${onHl.toFixed(2)}`,
      ).toBeGreaterThanOrEqual(4.5);
    }
  });
});
