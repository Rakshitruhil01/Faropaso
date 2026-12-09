"use client";

import { useState } from "react";
import styles from "./preview.module.css";

/**
 * A is the live section under the visitor's own theme. B forces the warm-white tokens (colours only).
 * "Show A in dark" pins A to the dark tokens so both themes can be compared whatever your system is set to.
 */
export function ThemeCompare({ a, b }: { a: React.ReactNode; b: React.ReactNode }) {
  const [which, setWhich] = useState<"a" | "b">("a");
  const [aDark, setADark] = useState(false);

  return (
    <div className={styles.page}>
      <div className={styles.bar}>
        <p className={styles.barTitle}>Services theme preview</p>
        <div className={styles.toggle} role="group" aria-label="Version shown on small screens">
          <button type="button" aria-pressed={which === "a"} onClick={() => setWhich("a")}>A · Current</button>
          <button type="button" aria-pressed={which === "b"} onClick={() => setWhich("b")}>B · Warm white</button>
        </div>
        <label className={styles.check}>
          <input type="checkbox" checked={aDark} onChange={(e) => setADark(e.target.checked)} />
          Show A in dark
        </label>
      </div>

      <div className={styles.cols}>
        <section className={styles.col} data-hidden={which !== "a"} aria-label="Version A, current">
          <p className={styles.tag}>A · Current{aDark ? " (dark)" : " (follows your theme)"}</p>
          <div className={aDark ? styles.dark : styles.live} data-tone="base">{a}</div>
        </section>
        <section className={styles.col} data-hidden={which !== "b"} aria-label="Version B, warm white">
          <p className={styles.tag}>B · Warm white #F5F4EF</p>
          <div className={styles.warm} data-tone="base">{b}</div>
        </section>
      </div>
    </div>
  );
}