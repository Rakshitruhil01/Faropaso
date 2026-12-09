import { Gabarito, Onest } from "next/font/google";

/** Shared by both Onda root layouts (home and talk), so the fonts are declared once. */
export const gabarito = Gabarito({ subsets: ["latin", "latin-ext"], variable: "--font-gabarito", display: "swap" });
export const onest = Onest({ subsets: ["latin", "latin-ext"], variable: "--font-onest", display: "swap" });
