import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { preload } from "react-dom";
import { FloatingBitsy } from "@/components/floating-bitsy";
import { Providers } from "@/components/providers";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SITE } from "@/lib/site";
import { THEME_SCRIPT } from "@/lib/theme";
import "@/styles/fonts.css";
import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/utilities.css";
import "@/styles/prose.css";
import "@/styles/diagram.css";
import "@/styles/mathjax.css";

function siteUrl(): URL {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return new URL(explicit ?? (vercel ? `https://${vercel}` : "http://localhost:3000"));
}

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: { default: `${SITE.name}: ${SITE.tagline}`, template: `%s | ${SITE.shortName}` },
  description: SITE.description,
  applicationName: SITE.shortName,
  openGraph: { title: SITE.name, description: SITE.description, type: "website" },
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
