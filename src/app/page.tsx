import { Hero } from "@/components/home/hero";
import { HowToRead } from "@/components/home/how-to-read";
import { RoadmapTimeline } from "@/components/home/roadmap-timeline";
import { listInstallmentSlugs } from "@/lib/content";
import { INSTALLMENTS } from "@/lib/roadmap";
import { SITE, siteUrl } from "@/lib/site";

export default async function HomePage() {
  const ready = new Set(await listInstallmentSlugs());
  const firstReady = INSTALLMENTS.find((item) => ready.has(item.slug))?.slug;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    alternateName: SITE.shortName,
    description: SITE.description,
    url: siteUrl().toString(),
    about: {
      "@type": "Book",
      name: SITE.book.title,
      author: { "@type": "Person", name: SITE.book.author },
      bookEdition: SITE.book.edition,
    },
  };
  const structuredDataJson = JSON.stringify(structuredData).replace(/</g, "\\u003c");

  return (
    <>
      {/* biome-ignore lint/security/noDangerouslySetInnerHtml: structured data is serialized from trusted constants */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredDataJson }} />
      <Hero firstReady={firstReady} />
      <RoadmapTimeline />
      <HowToRead />
    </>
  );
}
