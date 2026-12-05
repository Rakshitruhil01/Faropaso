import styles from "./Eyebrow.module.css";

/** Small-caps label above a heading. Real text, readable, never decorative-only. */
export function Eyebrow({ as: Tag = "p", className, children }: { as?: "p" | "span" | "div"; className?: string; children: React.ReactNode }) {
  return <Tag className={[styles.eyebrow, className].filter(Boolean).join(" ")}>{children}</Tag>;
}
