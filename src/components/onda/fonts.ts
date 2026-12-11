import { Gabarito, Instrument_Serif, Onest } from "next/font/google";

/** Shared by the Onda root layouts (home, talk, projects), so the fonts are declared once. */
export const gabarito = Gabarito({ subsets: ["latin", "latin-ext"], variable: "--font-gabarito", display: "swap" });
export const onest = Onest({ subsets: ["latin", "latin-ext"], variable: "--font-onest", display: "swap" });

/**
 * Accent serif: testimonial quotes on the home page, phase titles and big numerals on project pages.
 * One weight. preload is off so pages that never use it do not fetch it.
 */
export const serif = Instrument_Serif({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
  preload: false,
});
