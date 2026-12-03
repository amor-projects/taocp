import { describe, expect, it } from "vitest";
import { assertNoTexError, renderTex } from "./math";

describe("server-side math", () => {
  it("renders display math to SVG using the Concrete+Euler font", async () => {
    const { svg, mathml } = await renderTex("\\sum_{k=0}^{n}\\binom{n}{k}x^k=(1+x)^n", true);
    expect(svg).toContain("<mjx-container");
    expect(svg).toContain('display="true"');
    expect(svg).toContain("<svg");
    expect(svg).toContain("currentColor"); // so it follows the theme
    expect(mathml).toContain("<math");
  });

  it("keeps inline math in a single SVG (no automatic line-break pieces)", async () => {
    const { svg } = await renderTex("\\gcd(m,n)=\\gcd(n,\\,m \\bmod n)", false);
    expect(svg.match(/<svg/g)).toHaveLength(1);
    expect(svg).not.toContain("<mjx-break");
    expect(svg).not.toContain('display="true"');
  });

  it("supports the project's macros", async () => {
    for (const tex of [
      "\\floor{x}",
      "\\ceil{x}",
      "\\abs{x}",
      "\\fall{n}{k}",
      "\\rise{n}{k}",
      "\\lcm(a,b)",
      "\\N,\\Z,\\Q,\\R",
    ]) {
      await expect(renderTex(tex, false)).resolves.toBeDefined();
    }
  });

  it("supports aligned environments", async () => {
    const { svg } = await renderTex("\\begin{aligned} a &= b \\\\ c &= d \\end{aligned}", true);
    expect(svg).toContain("<svg");
  });

  it("fails loudly on invalid TeX so typos never ship", async () => {
    await expect(renderTex("\\notacommand{x}", false)).rejects.toThrow(/Invalid TeX/); // unknown macro
    await expect(renderTex("x^", false)).rejects.toThrow(/Invalid TeX/);
    await expect(renderTex("\\frac{1}", true)).rejects.toThrow(/Invalid TeX/);
  });

  it("caches repeated renders", async () => {
    const a = renderTex("x^2+y^2", false);
    const b = renderTex("x^2+y^2", false);
    expect(a).toBe(b);
  });

  it("assertNoTexError only fires on MathJax error markup", () => {
    expect(() => assertNoTexError('<svg data-mml-node="math"></svg>', "x")).not.toThrow();
    expect(() =>
      assertNoTexError('<g data-mjx-error="Undefined control sequence \\foo">', "\\foo"),
    ).toThrow(/Undefined control sequence/);
  });
});
