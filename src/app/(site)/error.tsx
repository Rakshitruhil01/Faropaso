"use client";

import { errorPages as e } from "@/content/pages";
import { site } from "@/content";
import { Button } from "@/components/ui";
import styles from "./_components/pages.module.css";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="container">
      <div className={styles.center} role="alert">
        <h1 className={styles.h1}>{e.error.title}</h1>
        <p className={styles.lead}>{e.error.body}</p>
        <div className={styles.actions}>
          <Button onClick={() => reset()}>{e.error.retry}</Button>
          <Button href="/" variant="secondary">{e.home}</Button>
          <Button href={site.cta.href} variant="ghost">{e.brief}</Button>
        </div>
      </div>
    </div>
  );
}
