import type { Metadata } from "next";
import { appUrl } from "@/lib/site";

/**
 * The share page itself is a client component (it reads the token with `use`),
 * so its metadata lives here. A share link is one student's private snapshot:
 * canonical to its own public URL, but kept out of the index.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ token: string }>;
}): Promise<Metadata> {
  const { token } = await params;
  return {
    title: "Shared dMAT Mock Report | AdmitVerse",
    alternates: { canonical: appUrl(`/share/${encodeURIComponent(token)}`) },
    robots: { index: false, follow: true },
  };
}

export default function ShareLayout({ children }: { children: React.ReactNode }) {
  return children;
}
