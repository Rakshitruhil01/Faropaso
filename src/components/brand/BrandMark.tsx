import styles from "./BrandMark.module.css";

/**
 * Faropaso mark: the stepped "F" (public/brand/logo-f.png, black on transparent).
 * Painted with a CSS mask, so it takes the surrounding text colour in light and dark themes.
 * Decorative by default because the text wordmark always sits next to it.
 */
export function BrandMark({ size = 32, title }: { size?: number; title?: string }) {
  return (
    <span
      className={styles.mark}
      style={{ height: size, width: Math.round(size * 0.8) }}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    />
  );
}