import type { Metadata, Viewport } from "next";
import { Fraunces } from "next/font/google";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { PageViewTracker } from "@/components/analytics/PageViewTracker";
import "./globals.css";
// KaTeX styles for the exam player's LaTeX rendering — imported once, app-wide.
import "katex/dist/katex.min.css";

/**
 * The display face — an editorial variable serif with real character, used only
 * for the dashboard hero number and section titles (via --font-display). Body /
 * UI stays on the system stack, so the rest of the app is untouched.
 */
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz"],
});

export const metadata: Metadata = {
  title: "Register | dMAT Mock",
  description:
    "Register for the dMAT mock examination, the Digital Master Test for students applying to Master's programmes in Germany.",
  /* The app stays out of search results: the marketing pages on
   * www.admitverse.com (/dmat-mock-test) are the ones that should rank, and
   * the app's pages (sign-in, dashboards, shared results) are not for search.
   * Every page inherits this. Links stay followable (follow: true) so the
   * app's links back to www.admitverse.com still count. NOT a robots.txt Disallow: a
   * blocked page can't be crawled, so Google never sees the noindex and can
   * keep an old listing. The same rule is also sent as an X-Robots-Tag header
   * in next.config.ts. */
  robots: {
    index: false,
    follow: true,
    googleBot: { index: false, follow: true },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Matches --surface in each scheme, so the mobile browser chrome blends in.
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fraunces.variable}>
      <body className="antialiased">
        {children}
        <GoogleAnalytics />
        <PageViewTracker />
      </body>
    </html>
  );
}
