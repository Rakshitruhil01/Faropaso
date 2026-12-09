import type { Metadata, Viewport } from "next";
import { baseMetadata } from "@/lib/seo";
import { OndaStyles } from "@/components/onda/OndaStyles";
import { gabarito, onest } from "@/components/onda/fonts";

/**
 * Third root layout: the contact route. It shares Onda's tokens and atoms with the home page but none of its
 * scroll scenes or script, so it loads only the CSS parts below and no JavaScript beyond the form itself.
 * Moving between it and the home page is a full page load.
 */
export const metadata: Metadata = baseMetadata();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0d0c11",
};

const PARTS = ["layers", "tokens", "base", "chrome", "system", "page:talk"] as const;

export default function TalkLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${gabarito.variable} ${onest.variable}`}>
      <head>
        <OndaStyles include={PARTS} />
      </head>
      <body className="m-text">{children}</body>
    </html>
  );
}
