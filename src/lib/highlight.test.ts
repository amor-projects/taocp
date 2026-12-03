import { describe, expect, it } from "vitest";
import { highlightCode } from "./highlight";

const colorsIn = (html: string, variable: "light" | "dark") =>
  new Set(
    [...html.matchAll(new RegExp(`--shiki-${variable}:(#[0-9A-Fa-f]{6})`, "g"))].map((m) =>
      m[1]?.toLowerCase(),
    ),
  );

describe("highlightCode", () => {
  const cpp = "constexpr int f(int n) {\n  while (n != 0) { return 42; } // done\n}";

  it("colors C++ with both a light and a dark variant per token", async () => {
    const { html, lang } = await highlightCode(cpp, "cpp");
    expect(lang).toBe("cpp");
    expect(colorsIn(html, "light").size).toBeGreaterThanOrEqual(5);
    expect(colorsIn(html, "dark").size).toBeGreaterThanOrEqual(5);
    expect(html).not.toContain("--shiki-light-bg"); // we paint the background ourselves
  });

  it("highlights MMIXAL: labels, opcodes, pseudo-ops, registers and comments get distinct colors", async () => {
    const source = "m       IS    $0\nLoop    BZ    n,Done      % finished\n        TRAP  0,Halt,0";
    const { html, lang } = await highlightCode(source, "mmix");
    expect(lang).toBe("mmixal");
    expect(colorsIn(html, "light").size).toBeGreaterThanOrEqual(5);
    expect(html).toContain("% finished");
  });

  it("marks highlighted lines and numbers every line", async () => {
    const { html } = await highlightCode("a\nb\nc\nd", "text", [2, 3]);
    expect(html.match(/data-highlighted/g)).toHaveLength(2);
    expect(html.match(/data-line="/g)).toHaveLength(4);
  });

  it("falls back to plain text for unknown languages instead of throwing", async () => {
    const { lang, html } = await highlightCode("whatever", "klingon");
    expect(lang).toBe("text");
    expect(html).toContain("whatever");
  });

  it("escapes HTML in code", async () => {
    const { html } = await highlightCode("#include <cstdint>", "cpp");
    expect(html).not.toContain("<cstdint>");
    expect(html).toContain("&#x3C;cstdint>");
  });

  it("uses no bold or italic (the code font has a single weight)", async () => {
    const { html } = await highlightCode(cpp, "cpp");
    expect(html).not.toMatch(/font-style|font-weight/);
  });
});
