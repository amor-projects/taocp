import type { Element, Root } from "hast";
import { toString as hastToString } from "hast-util-to-string";
import type { Plugin } from "unified";
import { visit } from "unist-util-visit";

export interface TocEntry {
  depth: 2 | 3;
  id: string;
  text: string;
}

/** Collects h2/h3 headings (after rehype-slug has given them ids) into `sink`. */
export const rehypeToc: Plugin<[{ sink: TocEntry[] }], Root> =
  ({ sink }) =>
  (tree) => {
    visit(tree, "element", (node: Element) => {
      if (node.tagName !== "h2" && node.tagName !== "h3") return;
      const id = node.properties?.id;
      if (typeof id !== "string") return;
      const text = hastToString(node).trim();
      if (!text) return;
      sink.push({ depth: node.tagName === "h2" ? 2 : 3, id, text });
    });
  };
