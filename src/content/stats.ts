/**
 * Headline numbers for the home page (the band between "In their words" and the FAQ).
 *
 * Brief rule: never invent metrics. The values below are SAMPLES so the design and the odometer animation can
 * be reviewed. While `verified` is false the band shows in development only and is left out of the production
 * build. When these are real, checkable numbers, replace the values and set `verified: true`.
 * Keep the sources somewhere you can find them (ASSET_MANIFEST or a task note), not on the page.
 */
export interface Stat {
  id: string;
  /** Whole, non-negative number shown by the digit roll. */
  value: number;
  /** Shown before the digits, e.g. "$". */
  prefix?: string;
  /** Shown after the digits, e.g. "+", "%", or a unit like "days". */
  suffix?: string;
  label: string;
}

export const statsData: { verified: boolean; items: Stat[] } = {
  verified: false,
  items: [
    { id: "pages", value: 120, suffix: "+", label: "Pages launched" },
    { id: "teams", value: 40, suffix: "+", label: "Teams served" },
    { id: "build", value: 5, suffix: "days", label: "Typical build time" },
    { id: "ontime", value: 98, suffix: "%", label: "Delivered on time" },
  ],
};

/** Unverified numbers must stay out of production pages. */
export function getVisibleStats(isProduction: boolean): Stat[] {
  return isProduction && !statsData.verified ? [] : statsData.items;
}
