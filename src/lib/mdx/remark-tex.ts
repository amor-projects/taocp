import type { Root } from "mdast";
import type { Plugin } from "unified";
import { visit } from "unist-util-visit";

interface MathNode {
  type: "math" | "inlineMath";
  value: string;
}

/**
 * Turns remark-math's `$…$` / `$$…$$` nodes into <Tex tex="…" display /> JSX elements, so math is
 * rendered by a React server component (MathJax → SVG at build time) instead of in the browser.
 * Must run after remark-math.
 */
export const remarkTex: Plugin<[], Root> = () => (tree) => {
  visit(tree, (node, index, parent) => {
    if (!parent || index === undefined) return;
    const candidate = node as unknown as MathNode;
    if (candidate.type !== "math" && candidate.type !== "inlineMath") return;
    const display = candidate.type === "math";
    const element = {
      type: display ? "mdxJsxFlowElement" : "mdxJsxTextElement",
      name: "Tex",
      attributes: [
        { type: "mdxJsxAttribute", name: "tex", value: candidate.value },
        ...(display ? [{ type: "mdxJsxAttribute", name: "display", value: null }] : []),
      ],
      children: [],
    };
    (parent.children as unknown[])[index] = element;
  });
};
