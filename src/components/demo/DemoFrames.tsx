import styles from "./demo.module.css";

/** Browser-style frame. The body is a scaling container for the drawn page. */
export function BrowserFrame({ title, label, children, className }: { title: string; label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={[styles.browser, className].filter(Boolean).join(" ")}>
      <div className={styles.browserBar} aria-hidden="true">
        <span className={styles.lights}>
          <i /><i /><i />
        </span>
        <span className={styles.address}>{title}</span>
      </div>
      <div className={styles.browserBody} role="img" aria-label={label}>
        {children}
      </div>
    </div>
  );
}

/** Tablet frame (landscape) with a thin bezel and camera dot. */
export function TabletFrame({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={[styles.tabletFrame, className].filter(Boolean).join(" ")}>
      <div className={styles.tabletBody} role="img" aria-label={label}>
        <span className={styles.camera} aria-hidden="true" />
        {children}
      </div>
    </div>
  );
}

/** Phone frame with a notch. */
export function PhoneFrame({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={[styles.phone, className].filter(Boolean).join(" ")}>
      <div className={styles.phoneBody} role="img" aria-label={label}>
        <span className={styles.notch} aria-hidden="true" />
        {children}
      </div>
    </div>
  );
}
