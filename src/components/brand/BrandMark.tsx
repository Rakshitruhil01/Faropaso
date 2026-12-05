import styles from "./BrandMark.module.css";

/**
 * PROPOSED brand mark (original artwork): a lighthouse (faro) whose beam falls on
 * three rising steps (paso). Pending owner approval; see docs/THEME.md.
 * Decorative by default because the text wordmark always sits next to it.
 */
export function BrandMark({ size = 32, title }: { size?: number; title?: string }) {
  return (
    <svg
      className={styles.mark}
      width={size}
      height={size}
      viewBox="0 0 32 32"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {/* beam */}
      <path className={styles.beam} d="M19.5 7.2 2 3v8.5Z" />
      {/* steps */}
      <path className={styles.steps} d="M2 30v-3.5h5V23h5v-3.5h5V30Z" />
      {/* tower */}
      <path className={styles.tower} d="M18.6 30 19.8 13h4.4l1.2 17Z" />
      <rect className={styles.tower} x="17.8" y="11" width="8.4" height="2" rx="0.6" />
      {/* lantern and roof */}
      <rect className={styles.lantern} x="19.8" y="6" width="4.4" height="5" rx="0.5" />
      <path className={styles.tower} d="M19.2 6 22 3.2 24.8 6Z" />
    </svg>
  );
}
