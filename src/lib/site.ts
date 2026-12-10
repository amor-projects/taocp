export const SITE = {
  name: "The Art of Computer Programming",
  tagline: "A playful companion to Volume 1",
  shortName: "TAOCP Companion",
  mascot: "Bitsy",
  description:
    "Slow, careful explanations of Knuth's Fundamental Algorithms: every idea built from intuition to proof, with MMIX and modern C++ side by side.",
  book: {
    title: "The Art of Computer Programming, Volume 1: Fundamental Algorithms",
    author: "Donald E. Knuth",
    edition: "Third Edition (1997)",
  },
} as const;

export function siteUrl(): URL {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const fallback =
    process.env.NODE_ENV === "production"
      ? "https://taocp-companion.vercel.app"
      : "http://localhost:3000";
  const url = new URL(explicit ?? (vercel ? `https://${vercel}` : fallback));

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("NEXT_PUBLIC_SITE_URL must use http or https.");
  }

  return url;
}
