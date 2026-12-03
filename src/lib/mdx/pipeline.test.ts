import { evaluate } from "@mdx-js/mdx";
import { Fragment } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import { describe, expect, it } from "vitest";
import { rehypeCodeMeta } from "./rehype-code-meta";
import { rehypeToc, type TocEntry } from "./rehype-toc";
import { remarkTex } from "./remark-tex";

type Seen = Array<{ type: unknown; props: Record<string, unknown> }>;

const recorder = (type: string, seen: Seen) => (props: Record<string, unknown>) => {
  seen.push({ type, props });
  return null;
};

async function run(source: string) {
  const toc: TocEntry[] = [];
  const seen: Seen = [];
  const module = await evaluate(source, {
    Fragment,
    jsx,
    jsxs,
    remarkPlugins: [remarkGfm, remarkMath, remarkTex],
    rehypePlugins: [rehypeSlug, rehypeCodeMeta, [rehypeToc, { sink: toc }]],
  });
  const Content = module.default;
  // Walk the element tree by calling components that are plain functions.
  const tree = Content({
    components: { Tex: recorder("Tex", seen), code: recorder("code", seen) },
  });
  const visit = (node: unknown): void => {
    if (!node || typeof node !== "object") return;
    const element = node as {
      type?: unknown;
      props?: { children?: unknown } & Record<string, unknown>;
    };
    if (typeof element.type === "function") {
      try {
        const out = (element.type as (p: unknown) => unknown)(element.props);
        visit(out);
      } catch {
        /* ignore */
      }
    }
    const kids = element.props?.children;
    for (const child of Array.isArray(kids) ? kids : [kids]) visit(child);
  };
  visit(tree);
  return { toc, seen };
}

describe("MDX pipeline", () => {
  it("turns $…$ and $$…$$ into <Tex> elements, inline vs display", async () => {
    const { seen } = await run("Inline $a+b$ here.\n\n$$\n\\frac{1}{2}\n$$\n");
    const tex = seen.filter((s) => s.type === "Tex").map((s) => s.props);
    expect(tex).toContainEqual(expect.objectContaining({ tex: "a+b" }));
    const inline = tex.find((p) => p.tex === "a+b");
    const display = tex.find((p) => p.tex === "\\frac{1}{2}");
    expect(inline?.display).toBeUndefined();
    expect(display?.display).toBe(true);
  });

  it("collects h2/h3 headings with GitHub-style ids for the table of contents", async () => {
    const { toc } = await run(
      "## First part\n\n### Sub *part*\n\n#### Not in toc\n\n## First part\n",
    );
    expect(toc).toEqual([
      { depth: 2, id: "first-part", text: "First part" },
      { depth: 3, id: "sub-part", text: "Sub part" },
      { depth: 2, id: "first-part-1", text: "First part" },
    ]);
  });

  it("passes the text after the fence language to <code> as `meta`", async () => {
    const { seen } = await run('```cpp title="a.cpp" {2}\nint x;\n```\n');
    const code = seen.find((s) => s.type === "code");
    expect(code?.props.meta).toBe('title="a.cpp" {2}');
    expect(code?.props.className).toBe("language-cpp");
  });

  it("does not treat a lone escaped dollar as math", async () => {
    const { seen } = await run("It costs \\$5 and \\$6.\n");
    expect(seen.filter((s) => s.type === "Tex")).toHaveLength(0);
  });
});
