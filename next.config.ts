import type { NextConfig } from "next";
import { BASE_PATH, SITE_ORIGIN } from "./lib/site";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Served at www.admitverse.com/mock/* (rewrite on the marketing site), so every
  // internal link and /_next/* asset must carry the prefix.
  basePath: BASE_PATH,

  async redirects() {
    return [
      {
        // The old subdomain moves permanently. The host condition is load-bearing:
        // without it this also matches requests www proxies in and loops forever.
        // `basePath: false` so the source matches the subdomain's unprefixed
        // paths ("/", "/share/x") rather than only "/mock/*".
        source: "/:path*",
        has: [{ type: "host", value: "mock.admitverse.com" }],
        destination: `${SITE_ORIGIN}${BASE_PATH}/:path*`,
        basePath: false,
        // Explicit 301 — `permanent: true` would send a 308.
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
