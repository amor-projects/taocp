import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { preload } from "react-dom";
import { FloatingBitsy } from "@/components/floating-bitsy";
import { Providers } from "@/components/providers";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SITE, siteUrl } from "@/lib/site";
import { THEME_SCRIPT } from "@/lib/theme";
import "@/styles/fonts.css";
import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/utilities.css";
import "@/styles/prose.css";
import "@/styles/diagram.css";
import "@/styles/mathjax.css";

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: { default: `${SITE.name}: ${SITE.tagline}`, template: `%s | ${SITE.shortName}` },
  description: SITE.description,
  applicationName: SITE.shortName,
  alternates: { canonical: "/" },
  category: "education",
  keywords: [
    "The Art of Computer Programming",
    "TAOCP",
    "Donald Knuth",
    "algorithms",
    "Fundamental Algorithms",
    "MMIX",
  ],
  openGraph: {
    title: SITE.name,
    description: SITE.description,
    type: "website",
    siteName: SITE.shortName,
    locale: "en_US",
    url: "/",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: SITE.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.name,
    description: SITE.description,
    images: [{ url: "/twitter-image", alt: SITE.name }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4fafb" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1a22" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const font = { as: "font", type: "font/woff2", crossOrigin: "anonymous" } as const;
  preload("/fonts/fredoka-latin.woff2", font);
  preload("/fonts/comic-shanns-mono.woff2", font);

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Sets data-theme before first paint so there is never a flash of the wrong theme. */}
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: constant script from lib/theme.ts */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Providers>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
          <FloatingBitsy />
        </Providers>
      </body>
    </html>
  );
}
