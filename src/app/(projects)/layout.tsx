import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { baseMetadata } from "@/lib/seo";
import { OndaStyles } from "@/components/onda/OndaStyles";
import { motionGate } from "@/components/onda/motion-gate";
import { gabarito, onest, serif } from "@/components/onda/fonts";

/**
 * Fourth root layout: the projects pages. Same Onda tokens, navigation, closing section and footer as the
 * home page, and the same motion script, but none of the home page's scroll scenes: it loads only the CSS parts
 * below. Moving between this group and the others is a full page load, so use plain links inside it.
 */
export const metadata: Metadata = baseMetadata();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0d0c11",
};

const PARTS = [
  "layers", "tokens", "base", "chrome", "system",
  "section:navigation", "section:contact", "scene:contact", "section:footer",
  "motion", "page:projects",
] as const;

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-8b-live is set by the gate script before hydration, only when scroll-driven animation is supported.
    <html lang="en" className={`${gabarito.variable} ${onest.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionGate }} />
        <OndaStyles include={PARTS} />
      </head>
      <body className="m-text">
        {children}
        <Script src="/onda/onda.js?v=3" strategy="afterInteractive" />
      </body>
    </html>
  );
}
