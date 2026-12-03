import type { NextConfig } from "next";

const ONE_YEAR = "public, max-age=31536000, immutable";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // MathJax and Shiki run on the server at build time (math → SVG, code → highlighted HTML).
  // They load their own data files from disk, so keep them out of the bundler.
  serverExternalPackages: ["@mathjax/src", "@mathjax/mathjax-concrete-euler-font", "shiki"],
  experimental: { optimizePackageImports: ["motion"] },
  async headers() {
    return [
      { source: "/fonts/:path*", headers: [{ key: "Cache-Control", value: ONE_YEAR }] },
      { source: "/sounds/:path*", headers: [{ key: "Cache-Control", value: ONE_YEAR }] },
    ];
  },
};

export default nextConfig;
