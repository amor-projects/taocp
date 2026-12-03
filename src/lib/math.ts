import "server-only";
import { createRequire } from "node:module";
import path from "node:path";

/**
 * Server-side math: TeX → SVG (and MathML for screen readers) using MathJax 4 with the
 * "CMU Concrete + Euler Math" font, the look of Knuth's *Concrete Mathematics*.
 *
 * We load the CommonJS build on purpose: the vendored font package is CJS-only, and mixing an ESM
 * MathJax with a CJS font produces two copies of MathJax's classes.
 */

interface MathJaxApi {
  init(config: object): Promise<void>;
  tex2svgPromise(tex: string, options: { display: boolean }): Promise<unknown>;
  tex2mmlPromise(tex: string, options: { display: boolean }): Promise<string>;
  startup: { adaptor: { outerHTML(node: unknown): string } };
}

export interface RenderedTex {
  /** The <mjx-container><svg>…</svg></mjx-container> markup (draws with currentColor). */
  svg: string;
  /** <math> markup, visually hidden, so assistive technology can read the equation. */
  mathml: string;
}

export const TEX_MACROS: Record<string, string | [string, number]> = {
  lcm: "\\operatorname{lcm}",
  N: "\\mathbb{N}",
  Z: "\\mathbb{Z}",
  Q: "\\mathbb{Q}",
  R: "\\mathbb{R}",
  floor: ["\\left\\lfloor #1\\right\\rfloor", 1],
  ceil: ["\\left\\lceil #1\\right\\rceil", 1],
  abs: ["\\left\\lvert #1\\right\\rvert", 1],
  /** Knuth's falling factorial n^{\underline{k}} and rising factorial n^{\overline{k}}. */
  fall: ["{#1}^{\\underline{#2}}", 2],
  rise: ["{#1}^{\\overline{#2}}", 2],
};

const globalStore = globalThis as typeof globalThis & {
  __taocpMathJax?: Promise<MathJaxApi>;
  __taocpTexCache?: Map<string, Promise<RenderedTex>>;
};

function loadMathJax(): Promise<MathJaxApi> {
  globalStore.__taocpMathJax ??= (async () => {
    const require = createRequire(path.join(process.cwd(), "package.json"));
    const MathJax = require("@mathjax/src") as MathJaxApi;
    await MathJax.init({
      loader: {
        versionWarnings: false,
        load: [
          "input/tex",
          "output/svg",
          "adaptors/liteDOM",
          "[tex]/ams",
          "[tex]/boldsymbol",
          "[tex]/newcommand",
          "[tex]/mathtools",
          "[tex]/cancel",
          "[tex]/color",
          "[tex]/textmacros",
        ],
      },
      tex: {
        packages: {
          "[+]": ["ams", "boldsymbol", "newcommand", "mathtools", "cancel", "color", "textmacros"],
          // MathJax 4 loads `noundefined` by default, which paints unknown macros red instead of failing.
          "[-]": ["noundefined"],
        },
        macros: TEX_MACROS,
        tags: "none",
        inlineMath: [["$", "$"]],
        displayMath: [["$$", "$$"]],
      },
      svg: { fontCache: "none", linebreaks: { inline: false } },
      output: { font: "mathjax-concrete-euler" },
    });
    return MathJax;
  })();
  return globalStore.__taocpMathJax;
}

/** Throws (failing the build) when MathJax reports a TeX error, so typos never ship as red text. */
export function assertNoTexError(svg: string, tex: string): void {
  const match = /data-mjx-error="([^"]*)"/.exec(svg);
  if (match) {
    const reason = (match[1] ?? "unknown error").replace(/&quot;/g, '"');
    throw new Error(`Invalid TeX (${reason}):\n  ${tex}`);
  }
}

export function renderTex(tex: string, display: boolean): Promise<RenderedTex> {
  globalStore.__taocpTexCache ??= new Map();
  const cache = globalStore.__taocpTexCache;
  const key = `${display ? "d" : "i"}:${tex}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const pending = (async () => {
    const MathJax = await loadMathJax();
    const node = await MathJax.tex2svgPromise(tex, { display });
    const svg = MathJax.startup.adaptor.outerHTML(node);
    assertNoTexError(svg, tex);
    const mathml = await MathJax.tex2mmlPromise(tex, { display });
    return { svg, mathml };
  })();
  // Don't cache failures: a fixed typo should render on the next dev refresh.
  pending.catch(() => cache.delete(key));
  cache.set(key, pending);
  return pending;
}
