import type { MetadataRoute } from "next";
import { listInstallmentSlugs } from "@/lib/content";
import { siteUrl } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = siteUrl();
  const slugs = await listInstallmentSlugs();

  return [
    { url: new URL("/", baseUrl).toString(), changeFrequency: "monthly", priority: 1 },
    { url: new URL("/glossary", baseUrl).toString(), changeFrequency: "weekly", priority: 0.6 },
    ...slugs.map((slug) => ({
      url: new URL(`/learn/${slug}`, baseUrl).toString(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
