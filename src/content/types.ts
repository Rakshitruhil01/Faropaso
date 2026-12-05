/** "temporary-stock": free stock photo used as atmosphere until owner media arrives. Never a project screen. */
export type Permission = "approved" | "pending" | "not-granted" | "temporary-stock";

export interface MediaItem {
  key: string;
  /** Path under /public, e.g. /media/work/example-desktop.webp. Empty while pending. */
  src: string;
  width: number;
  height: number;
  alt: string;
  credit?: string;
  /** Original page or file for the credit (stock media). */
  sourceUrl?: string;
  permission: Permission;
  /** True when this is a labeled stand-in, never shown in production. */
  placeholder: boolean;
}
