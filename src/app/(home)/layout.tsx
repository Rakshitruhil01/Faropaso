import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Gabarito, Instrument_Serif, Onest } from "next/font/google";
import { baseMetadata } from "@/lib/seo";
import { OndaStyles } from "@/components/onda/OndaStyles";
import { motionGate } from "@/components/onda/motion-gate";

/**
 * Second root layout: the home page is its own document (the rest of the site is in the (site) group), so
 * Onda's layered CSS and scroll script never meet the old global styles. Moving between the two is a full page load.
 */
const gabarito = Gabarito({ subsets: ["latin", "latin-ext"], variable: "--font-gabarito", display: "swap" });
const onest = Onest({ subsets: ["latin", "latin-ext"], variable: "--font-onest", display: "swap" });
/**
 * Quotes only (the testimonials section): a serif against the grotesque headings reads as a person speaking.
 * One weight. preload is off so pages without that section (production, until real quotes exist) never fetch it.
 */
const serif = Instrument_Serif({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-serif", display: "swap", preload: false });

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
        <Script src="/onda/onda.js?v=1" strategy="afterInteractive" />
      </body>
    </html>
  );
}
