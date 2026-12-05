import styles from "./Section.module.css";

export type SectionVariant = "canvas" | "raised" | "sunk" | "band" | "accent";

interface SectionProps {
  variant?: SectionVariant;
  id?: string;
  /** id of the heading inside; sets aria-labelledby. */
  labelledBy?: string;
  /** Wrap children in the standard container. Default true. */
  contained?: boolean;
  className?: string;
  children: React.ReactNode;
}

/**
 * Page section with a surface variant. `band` (deep ink) and `accent` rebind the colour tokens
 * for their children, so text, links, buttons and focus rings stay AA inside them.
 */
export function Section({ variant = "canvas", id, labelledBy, contained = true, className, children }: SectionProps) {
  return (
    <section
      id={id}
      data-tone={variant === "band" || variant === "accent" ? "inverse" : "base"}
      aria-labelledby={labelledBy}
      className={[styles.section, styles[variant], className].filter(Boolean).join(" ")}
    >
      {contained ? <div className="container">{children}</div> : children}
    </section>
  );
}
