import "server-only";
import { createHighlighter, type Highlighter } from "shiki";
import { normalizeLang } from "./code-meta";
import { mmixalLanguage } from "./mmixal";
import { makeTheme } from "./shiki-theme";

const LANGS = ["cpp", "c", "bash", "json", "typescript", "javascript", "tsx"] as const;
const KNOWN = new Set<string>([...LANGS, "mmixal", "text"]);

const globalStore = globalThis as typeof globalThis & { __taocpShiki?: Promise<Highlighter> };

function getHighlighter(): Promise<Highlighter> {
  globalStore.__taocpShiki ??= createHighlighter({
    themes: [makeTheme("light"), makeTheme("dark")],
    langs: [...LANGS, mmixalLanguage],
  });
  return globalStore.__taocpShiki;
}

export interface HighlightedCode {
  /** The language actually used (unknown languages fall back to "text"). */
  lang: string;
  /** <pre class="shiki"><code>…</code></pre>, colored with --shiki-light / --shiki-dark variables. */
  html: string;
}

export async function highlightCode(
  code: string,
  requestedLang: string | undefined,
  highlight: readonly number[] = [],
): Promise<HighlightedCode> {
  const wanted = normalizeLang(requestedLang);
  const lang = KNOWN.has(wanted) ? wanted : "text";
  const highlighter = await getHighlighter();
  const marked = new Set(highlight);
  const html = highlighter.codeToHtml(code, {
    lang,
    themes: { light: "taocp-light", dark: "taocp-dark" },
    defaultColor: false,
    transformers: [
      {
        pre(node) {
          node.properties.style = undefined;
          node.properties.tabindex = undefined;
        },
        line(node, line) {
          node.properties["data-line"] = line;
          if (marked.has(line)) node.properties["data-highlighted"] = "";
        },
      },
    ],
  });
  return { lang, html };
}
