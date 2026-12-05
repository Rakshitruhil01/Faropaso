import styles from "./loading.module.css";

export default function Loading() {
  return (
    <div className={`container ${styles.wrap}`} role="status" aria-label="Loading page">
      <div className={`${styles.bar} ${styles.eyebrow}`} />
      <div className={`${styles.bar} ${styles.title}`} />
      <div className={`${styles.bar} ${styles.lead}`} />
      <div className={styles.grid}>
        <div className={styles.card} />
        <div className={styles.card} />
      </div>
    </div>
  );
}
