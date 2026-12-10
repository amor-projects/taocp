import type { MDXComponents } from "mdx/types";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocLayout } from "@/components/doc-layout";
import { mdxComponents } from "@/components/mdx";
import { loadPage } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const doc = await loadPage("style-guide");
  return doc
    ? {
        title: doc.frontmatter.title,
        description: doc.frontmatter.summary,
        alternates: { canonical: "/style-guide" },
        robots: { index: false, follow: false },
      }
    : {};
}

export default async function StyleGuidePage() {
  const doc = await loadPage("style-guide");
  if (!doc) notFound();
  const { Content, frontmatter, toc } = doc;
  return (
    <DocLayout
      toc={toc}
      header={
        <header
          style={{
            marginBottom: "2.5rem",
            paddingBottom: "1.5rem",
            borderBottom: "3px dotted var(--line)",
          }}
        >
          <h1
            style={{
              fontSize: "clamp(2.1rem, 1.5rem + 2.6vw, 3.2rem)",
              fontWeight: 700,
              lineHeight: 1.08,
            }}
          >
            {frontmatter.title}
          </h1>
          <p
            style={{
              marginTop: "0.8rem",
              fontSize: "1.2rem",
              color: "var(--ink-2)",
              maxWidth: "var(--prose-w)",
            }}
          >
            {frontmatter.summary}
          </p>
        </header>
      }
    >
      <Content components={mdxComponents as MDXComponents} />
    </DocLayout>
  );
}
