import type { Metadata } from "next";
import { type GlossaryItem, GlossaryList } from "@/components/glossary-list";
import { GLOSSARY, getTerm } from "@/content/glossary";
import { listInstallmentSlugs } from "@/lib/content";
import { INSTALLMENTS } from "@/lib/roadmap";

export const metadata: Metadata = {
  title: "Glossary",
  description: "Every term introduced so far, with where it first appears.",
  alternates: { canonical: "/glossary" },
  openGraph: {
    title: "Glossary",
    description: "Every term introduced so far, with where it first appears.",
    type: "website",
    url: "/glossary",
    images: [
      { url: "/opengraph-image", width: 1200, height: 630, alt: "TAOCP Companion glossary" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Glossary",
    description: "Every term introduced so far, with where it first appears.",
    images: [{ url: "/twitter-image", alt: "TAOCP Companion glossary" }],
  },
};

export default async function GlossaryPage() {
  const ready = new Set(await listInstallmentSlugs());
  const items: GlossaryItem[] = [...GLOSSARY]
    .sort((a, b) => a.term.localeCompare(b.term, "en", { sensitivity: "base" }))
    .map((entry) => {
      const installment = INSTALLMENTS.find((item) => item.n === entry.since);
      return {
        id: entry.id,
        term: entry.term,
        definition: entry.definition,
        since: entry.since,
        sinceTitle: installment?.title ?? "",
        sinceSlug: installment && ready.has(installment.slug) ? installment.slug : null,
        related: (entry.related ?? []).flatMap((id) => {
          const rel = getTerm(id);
          return rel ? [{ id: rel.id, term: rel.term }] : [];
        }),
      };
    });

  return (
    <div
      className="container"
      style={{ paddingTop: "3rem", maxWidth: "52rem", marginInline: "auto" }}
    >
      <h1
        style={{
          fontSize: "clamp(2.2rem, 1.6rem + 2.6vw, 3.4rem)",
          fontWeight: 700,
          lineHeight: 1.08,
        }}
      >
        Glossary
      </h1>
      <p
        style={{
          margin: "0.6rem 0 2rem",
          fontSize: "1.2rem",
          color: "var(--ink-2)",
          maxWidth: "46ch",
        }}
      >
        Every term introduced so far, with where it first appears. It grows with each installment.
      </p>
      <GlossaryList items={items} />
    </div>
  );
}
