/**
 * Where this app lives publicly. It is served at www.admitverse.com/mock/* via a
 * rewrite on the marketing site, so every canonical, robots and analytics URL is
 * built from these — never from the request host (which is the Vercel origin
 * behind the rewrite, or the old mock.admitverse.com subdomain).
 */

/** Must match `basePath` in next.config.ts — both read this constant. */
export const BASE_PATH = "/mock";

export const SITE_ORIGIN = "https://www.admitverse.com";

/**
 * The public URL of a path inside this app, e.g. appUrl("/share/x"). The root is
 * ".../mock" with no trailing slash: that is the URL Next serves (it 308s "/mock/"
 * to "/mock"), and a canonical must never point at a redirect.
 */
export function appUrl(path = "/"): string {
  const suffix = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `${SITE_ORIGIN}${BASE_PATH}${suffix}`;
}

/** The marketing page this app ranks behind — the breadcrumb's parent. */
export const MARKETING_MOCK_URL = `${SITE_ORIGIN}/dmat-mock-test`;
