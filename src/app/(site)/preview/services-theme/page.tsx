import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { heroContent } from "@/content/hero";
import { Services } from "@/components/services";
import { SelectedWork, hasVisibleWork } from "@/components/work";
import heroStyles from "@/components/hero/Hero.module.css";
import { ThemeCompare } from "./ThemeCompare";
import styles from "./preview.module.css";

/** Temporary design preview. Not linked anywhere, not indexed, and a 404 in production unless ALLOW_PREVIEWS=1. */
export const metadata: Metadata = { title: "Preview: services theme", robots: { index: false, follow: false } };

/** The end of the home hero: the proof band, rendered from the same copy and styles as Hero.tsx. */
function HeroEnd() {
  const { standards } = heroContent;
  return (
    <div className={styles.slice}>
      <section className={heroStyles.proofBand} data-tone="inverse" aria-label={standards.eyebrow}>
        <div className="container">
          <div className={heroStyles.proofGrid}>
            <div className={heroStyles.proofTiming}>
              <p className={heroStyles.proofLabel}>{standards.timing.label}</p>
              <p className={heroStyles.metricValue}>{standards.timing.value}</p>
              <p className={heroStyles.metricLabel}>{standards.timing.text}</p>
            </div>
            <div className={heroStyles.proofStandards}>
              <p className={heroStyles.proofLabel}>{standards.build.label}</p>
              <ul className={heroStyles.proofList}>
                {standards.build.items.map((it) => <li key={it}>{it}</li>)}
              </ul>
            </div>
            <div className={heroStyles.proofRevisions}>
              <p className={heroStyles.proofLabel}>{standards.revisions.label}</p>
              <p className={heroStyles.proofText}>{standards.revisions.text}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/** The top of the projects section, cut off a little way down so the hand-off between sections is visible. */
function WorkStart() {
  if (!hasVisibleWork()) return null;
  return (
    <div className={styles.workClip}>
      <SelectedWork />
    </div>
  );
}

function Stack() {
  return (
    <>
      <HeroEnd />
      <Services />
      <WorkStart />
    </>
  );
}

export default function ServicesThemePreview() {
  if (process.env.NODE_ENV === "production" && process.env.ALLOW_PREVIEWS !== "1") notFound();
  return <ThemeCompare a={<Stack />} b={<Stack />} />;
}