export interface CodeMeta {
  title?: string;
  caption?: string;
  /** 1-based line numbers to highlight. */
  highlight: number[];
  lineNumbers: boolean;
  wrap: boolean;
}

/**
 * Parses the text after the language in a code fence:
 *   ```cpp title="gcd.cpp" caption="Euclid, in C++" {2,5-7} nolines wrap
 */
export function parseCodeMeta(meta: string | undefined | null): CodeMeta {
  const result: CodeMeta = { highlight: [], lineNumbers: true, wrap: false };
  if (!meta) return result;
  let rest = meta;

  const quoted = /\b(title|caption)=(?:"([^"]*)"|'([^']*)')/g;
  for (const match of meta.matchAll(quoted)) {
    const key = match[1] as "title" | "caption";
    result[key] = match[2] ?? match[3] ?? "";
  }
  rest = rest.replace(quoted, " ");

  const braces = /\{([\d,\s-]+)\}/g;
  const lines = new Set<number>();
  for (const match of rest.matchAll(braces)) {
    for (const part of (match[1] ?? "").split(",")) {
      const range = /^\s*(\d+)\s*(?:-\s*(\d+))?\s*$/.exec(part);
      if (!range) continue;
      const start = Number(range[1]);
      const end = range[2] === undefined ? start : Number(range[2]);
      for (let line = start; line <= end && line - start < 10_000; line++) lines.add(line);
    }
  }
  result.highlight = [...lines].sort((a, b) => a - b);
  rest = rest.replace(braces, " ");

  const flags = new Set(rest.split(/\s+/).filter(Boolean));
  if (flags.has("nolines")) result.lineNumbers = false;
  if (flags.has("wrap")) result.wrap = true;
  return result;
}

/** Normalises fence languages to the ones our highlighter knows. */
export function normalizeLang(lang: string | undefined | null): string {
  const key = (lang ?? "").toLowerCase().trim();
  const aliases: Record<string, string> = {
    mmix: "mmixal",
    mms: "mmixal",
    mmixal: "mmixal",
    "c++": "cpp",
    cc: "cpp",
    cxx: "cpp",
    hpp: "cpp",
    h: "c",
    sh: "bash",
    shell: "bash",
    zsh: "bash",
    ts: "typescript",
    js: "javascript",
    plain: "text",
    plaintext: "text",
    txt: "text",
  };
  return aliases[key] ?? (key || "text");
}

export const LANG_LABELS: Record<string, string> = {
  cpp: "C++",
  c: "C",
  mmixal: "MMIX",
  bash: "Shell",
  json: "JSON",
  typescript: "TypeScript",
  javascript: "JavaScript",
  tsx: "TSX",
  text: "Text",
};
