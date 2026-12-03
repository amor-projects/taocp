import type { Element, Root } from "hast";
import type { Plugin } from "unified";
import { visit } from "unist-util-visit";

/**
 * MDX drops the text after the language in a code fence (```cpp title="x.cpp"). This copies it onto
 * the <code> element as a `meta` prop so our <pre> component can read it.
 */
export const rehypeCodeMeta: Plugin<[], Root> = () => (tree) => {
  visit(tree, "element", (node: Element) => {
    if (node.tagName !== "code") return;
    const meta = (node.data as { meta?: string } | undefined)?.meta;
    if (meta) node.properties = { ...node.properties, meta };
  });
};
