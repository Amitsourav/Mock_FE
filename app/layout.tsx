import type { Metadata, Viewport } from "next";
import { Fraunces } from "next/font/google";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { PageViewTracker } from "@/components/analytics/PageViewTracker";
import { appUrl } from "@/lib/site";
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

/**
 * Canonicals point at www.admitverse.com/mock/..., never the Vercel origin or the
 * old mock.admitverse.com subdomain. Built from lib/site rather than
 * metadataBase-relative paths, which do not carry the basePath.
 */
export const metadata: Metadata = {
  title: "dMAT Mock Test — Timed Practice | AdmitVerse",
  description:
    "Full-length, timed dMAT mock tests — the Digital Master Test for students applying to Master's programmes in Germany — with a scored report after every attempt.",
  alternates: { canonical: appUrl("/") },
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
