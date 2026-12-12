import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { baseMetadata } from "@/lib/seo";
import { OndaStyles } from "@/components/onda/OndaStyles";
import { motionGate } from "@/components/onda/motion-gate";
import { gabarito, onest, serif } from "@/components/onda/fonts";

/**
 * Second root layout: the home page is its own document (the rest of the site is in the (site) group), so
 * Onda's layered CSS and scroll script never meet the old global styles. Moving between the two is a full page load.
 */
export const metadata: Metadata = baseMetadata();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-8b-live is set by the gate script before hydration, only when scroll-driven animation is supported.
    <html lang="en" className={`${gabarito.variable} ${onest.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionGate }} />
        <OndaStyles />
      </head>
      <body className="m-text">
        {children}
        {/* Runs after hydration so it never races React; the v= suffix busts the cache when the file changes. */}
        <Script src="/onda/onda.js?v=4" strategy="afterInteractive" />
      </body>
    </html>
  );
}
