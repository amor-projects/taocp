import type { MDXComponents } from "mdx/types";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocLayout } from "@/components/doc-layout";
import { InstallmentHeader } from "@/components/installment-header";
import { MarkDone } from "@/components/mark-done";
import { mdxComponents } from "@/components/mdx";
import { PrevNext } from "@/components/prev-next";
import { ReadingProgress } from "@/components/reading-progress";
import { listInstallmentSlugs, loadInstallment } from "@/lib/content";
import { getInstallment, getNeighbours } from "@/lib/roadmap";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await listInstallmentSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = await loadInstallment(slug);
  if (!doc) return {};
  const image = `/learn/${slug}/opengraph-image`;
  const twitterImage = `/learn/${slug}/twitter-image`;
  return {
    title: doc.frontmatter.title,
    description: doc.frontmatter.summary,
    alternates: { canonical: `/learn/${slug}` },
    openGraph: {
      title: doc.frontmatter.title,
      description: doc.frontmatter.summary,
      type: "article",
      url: `/learn/${slug}`,
      images: [{ url: image, width: 1200, height: 630, alt: doc.frontmatter.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: doc.frontmatter.title,
      description: doc.frontmatter.summary,
      images: [{ url: twitterImage, alt: doc.frontmatter.title }],
    },
  };
}

export default async function InstallmentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [doc, installment, ready] = await Promise.all([
    loadInstallment(slug),
    Promise.resolve(getInstallment(slug)),
    listInstallmentSlugs(),
  ]);
  if (!doc || !installment) notFound();
  const { prev, next } = getNeighbours(slug);
  const { Content, frontmatter, toc, readingMinutes } = doc;

  return (
    <>
      <ReadingProgress />
      <DocLayout
        toc={toc}
        header={
          <InstallmentHeader
            installment={installment}
            title={frontmatter.title}
            summary={frontmatter.summary}
            readingMinutes={readingMinutes}
            updated={frontmatter.updated}
          />
        }
        footer={
          <>
            <MarkDone slug={slug} />
            <PrevNext prev={prev} next={next} ready={new Set(ready)} />
          </>
        }
      >
        <Content components={mdxComponents as MDXComponents} />
      </DocLayout>
    </>
  );
}
