import { Eyebrow } from "@/components/ui";
import styles from "./pages.module.css";

/** Shared header for the extra pages. Renders the page's one h1. */
export function PageHeader({
  eyebrow,
  title,
  lead,
  badge,
  children,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  badge?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className={styles.header}>
      <div className="container">
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <h1 className={styles.h1}>{title}</h1>
        {badge ? <p className={styles.badge}>{badge}</p> : null}
        {lead ? <p className={styles.lead}>{lead}</p> : null}
        {children}
      </div>
    </header>
  );
}
