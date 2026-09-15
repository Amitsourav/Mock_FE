import type { MetadataRoute } from "next";
import { SITE_ORIGIN } from "@/lib/site";

/**
 * Served at /mock/robots.txt. Crawlers only honour the host-root robots.txt
 * (www.admitverse.com/robots.txt, owned by the marketing repo), so this file is
 * for completeness and for anyone hitting the Vercel origin directly.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_ORIGIN}/sitemap.xml`,
  };
}
