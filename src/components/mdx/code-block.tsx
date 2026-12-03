import { Children, isValidElement, type ReactElement, type ReactNode } from "react";
import { LANG_LABELS, parseCodeMeta } from "@/lib/code-meta";
import { highlightCode } from "@/lib/highlight";
import { CopyButton } from "../copy-button";
import styles from "./code-block.module.css";

interface CodeElementProps {
  className?: string;
  children?: ReactNode;
  meta?: string;
}

/** Replaces <pre>. Receives the <code> element MDX generated for a fenced block. */
export async function CodeBlock({ children }: { children?: ReactNode }) {
  const codeElement = Children.toArray(children).find(
    (child): child is ReactElement<CodeElementProps> => isValidElement(child),
  );
  if (!codeElement) return null;

  const { className, children: raw, meta } = codeElement.props;
  const source = (typeof raw === "string" ? raw : String(raw ?? "")).replace(/\n$/, "");
  const requested = /language-([\w+#-]+)/.exec(className ?? "")?.[1];
  const options = parseCodeMeta(meta);
  const { lang, html } = await highlightCode(source, requested, options.highlight);
  const label = LANG_LABELS[lang] ?? lang;

  return (
    <figure
      className={styles.block}
      data-codeblock
      data-copyable
      data-lang={lang}
      data-lines={options.lineNumbers ? "on" : "off"}
      data-wrap={options.wrap ? "on" : "off"}
    >
      <figcaption className={styles.head}>
        <span className={styles.lang}>{label}</span>
        {options.title && <span className={styles.title}>{options.title}</span>}
        <span className={styles.spacer} />
        <CopyButton label="Copy" description={`the ${label} code`} />
      </figcaption>
      <section
        className={styles.scroll}
        aria-label={options.title ? `Code: ${options.title}` : `${label} code`}
        // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrollable code region must be reachable by keyboard
        tabIndex={0}
        // biome-ignore lint/security/noDangerouslySetInnerHtml: HTML produced by Shiki from author-written code at build time
        dangerouslySetInnerHTML={{ __html: html }}
      />
      {options.caption && <p className={styles.caption}>{options.caption}</p>}
    </figure>
  );
}
