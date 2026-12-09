import styles from "./BrandMark.module.css";

/**
 * Faropaso mark: a white ring with a violet disk (public/brand/faropaso-mark.png) on a dark rounded tile.
 * The tile keeps it readable in light and dark themes.
 * Decorative by default because the text wordmark always sits next to it.
 */
export function BrandMark({ size = 32, title }: { size?: number; title?: string }) {
  return (
    <span
      className={styles.mark}
      style={{ height: size, width: size }}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    />
  );
}