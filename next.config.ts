import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  /* Keep every response out of search results, including non-HTML ones that
   * can't carry a <meta name="robots"> tag. Pairs with `robots` in
   * app/layout.tsx; see the note there for why this is not a robots.txt rule. */
  async headers() {
    return [
      {
        source: "/:path*",
        // noindex only: links back to www.admitverse.com may still be followed.
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
};

export default nextConfig;
