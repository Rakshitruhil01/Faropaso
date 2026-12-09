import { getPublishedWork, media, isPublishable } from "@/content";
import type { MediaItem } from "@/content";
import type { WorkCase } from "@/content/work";

export const isProduction = process.env.NODE_ENV === "production";

export function getVisibleWork(): WorkCase[] {
  return getPublishedWork(isProduction);
}

/** True when at least one case is visible in this environment. Links to #work depend on it. */
export function hasVisibleWork(): boolean {
  return getVisibleWork().length > 0;
}

/** Production: only approved, real media. Development: labeled placeholders also allowed. */
export function resolveMedia(key?: string): MediaItem | undefined {
  if (!key) return undefined;
  const m = media[key];
  if (!m) return undefined;
  if (isPublishable(m)) return m;
  return isProduction ? undefined : m;
}

export function caseHref(slug: string): string {
  return `/work-we-do/${slug}`;
}

/** Lands directly on the artifact (the guided preview) on the case page. */
export function previewHref(slug: string): string {
  return `${caseHref(slug)}#preview`;
}

/** Label shown beside a case; placeholders are dev-only because production excludes them. */
export function caseLabel(c: WorkCase): string | null {
  if (c.selfInitiated) return "Self-initiated demo";
  if (c.status !== "published" || !c.publicationApproved) return "Placeholder, not for publication";
  return null;
}

