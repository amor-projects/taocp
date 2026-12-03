import vm from "node:vm";
import { describe, expect, it } from "vitest";
import { parseThemePref, resolveTheme, THEME_SCRIPT, THEME_STORAGE_KEY } from "./theme";

describe("theme helpers", () => {
  it("parses stored values, defaulting to system", () => {
    expect(parseThemePref("light")).toBe("light");
    expect(parseThemePref("dark")).toBe("dark");
    expect(parseThemePref("system")).toBe("system");
    expect(parseThemePref("purple")).toBe("system");
    expect(parseThemePref(null)).toBe("system");
    expect(parseThemePref(undefined)).toBe("system");
  });

  it("resolves system against the OS preference", () => {
    expect(resolveTheme("system", true)).toBe("dark");
    expect(resolveTheme("system", false)).toBe("light");
    expect(resolveTheme("light", true)).toBe("light");
    expect(resolveTheme("dark", false)).toBe("dark");
  });
});

describe("blocking <head> script", () => {
  function run(stored: string | null, systemDark: boolean) {
    const dataset: Record<string, string> = {};
    const sandbox = {
      localStorage: { getItem: (key: string) => (key === THEME_STORAGE_KEY ? stored : null) },
      window: { matchMedia: () => ({ matches: systemDark }) },
      document: { documentElement: { dataset } },
    };
    vm.runInNewContext(THEME_SCRIPT, sandbox);
    return dataset;
  }

  it("agrees with parseThemePref + resolveTheme for every combination", () => {
    for (const stored of [null, "system", "light", "dark", "garbage"]) {
      for (const systemDark of [true, false]) {
        const pref = parseThemePref(stored);
        expect(run(stored, systemDark)).toEqual({
          theme: resolveTheme(pref, systemDark),
          themePref: pref,
        });
      }
    }
  });

  it("never throws when storage is blocked", () => {
    const sandbox = {
      localStorage: {
        getItem: () => {
          throw new Error("denied");
        },
      },
      window: { matchMedia: () => ({ matches: false }) },
      document: { documentElement: { dataset: {} } },
    };
    expect(() => vm.runInNewContext(THEME_SCRIPT, sandbox)).not.toThrow();
  });
});
