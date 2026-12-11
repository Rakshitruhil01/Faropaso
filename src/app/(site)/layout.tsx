import type { Metadata, Viewport } from "next";
import { Gabarito, IBM_Plex_Mono, Onest } from "next/font/google";
import { baseMetadata } from "@/lib/seo";
import { Header } from "@/components/Header";
import { SiteFooter } from "@/components/footer/SiteFooter";
import { ConsentNotice } from "@/components/consent";
import { ScrollProgress } from "@/components/motion";
import { THEME_COLORS, themeInitScript } from "@/lib/theme";
import "@/styles/globals.css";
import "@/styles/onda-local/section-footer.css";

/** Same families as the Onda home page, so both root layouts feel like one site. */
const gabarito = Gabarito({ subsets: ["latin"], variable: "--font-gabarito", display: "swap" });
const onest = Onest({ subsets: ["latin"], variable: "--font-onest", display: "swap" });
/** Technical labels only; not needed for the first paint, so it is not preloaded. */
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = baseMetadata();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: THEME_COLORS.light },
    { media: "(prefers-color-scheme: dark)", color: THEME_COLORS.dark },
  ],
};

/** Ensures progressive-enhancement blocks stay readable when JS is disabled, without causing hydration CLS. */
const noJsStyles = `[data-nojs-show="block"]{display:block!important}[data-nojs-show="grid"]{display:grid!important}[data-nojs-hide]{display:none!important}[data-nojs-only]{display:inline!important}[data-faq-panel]{grid-template-rows:1fr!important;visibility:visible!important}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${gabarito.variable} ${onest.variable} ${plexMono.variable}`}
      data-theme="light"
      data-motion={process.env.NEXT_PUBLIC_MOTION === "off" ? "off" : undefined}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <noscript><style>{noJsStyles}</style></noscript>
      </head>
      <body id="top">
        <a className="skip-link" href="#main">Skip to content</a>
        <ScrollProgress />
        <Header />
        <main id="main">{children}</main>
        <SiteFooter />
        <ConsentNotice />
      </body>
    </html>
  );
}
