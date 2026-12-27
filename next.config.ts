import type { NextConfig } from "next";

const immutable = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];

const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  reactStrictMode: true,
  async headers() {
    return [
      // Content-hashed CSS/JS bundles, fonts and mirrored WordPress assets never change.
      { source: "/assets/:path*", headers: immutable },
      { source: "/wp-content/:path*", headers: immutable },
      { source: "/wp-includes/:path*", headers: immutable },
      {
        source: "/search-index.json",
        headers: [{ key: "Cache-Control", value: "public, max-age=3600, stale-while-revalidate=86400" }],
      },
    ];
  },
};

export default nextConfig;
