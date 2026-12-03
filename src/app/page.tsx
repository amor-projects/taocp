import { Hero } from "@/components/home/hero";
import { HowToRead } from "@/components/home/how-to-read";
import { RoadmapTimeline } from "@/components/home/roadmap-timeline";
import { listInstallmentSlugs } from "@/lib/content";
import { INSTALLMENTS } from "@/lib/roadmap";

export default async function HomePage() {
  const ready = new Set(await listInstallmentSlugs());
  const firstReady = INSTALLMENTS.find((item) => ready.has(item.slug))?.slug;
  return (
    <>
      <Hero firstReady={firstReady} />
      <RoadmapTimeline />
      <HowToRead />
    </>
  );
}
