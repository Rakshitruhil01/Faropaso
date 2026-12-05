import { errorPages as e } from "@/content/pages";
import { site } from "@/content";
import { Button } from "@/components/ui";
import { pageMetadata } from "@/lib/seo";
import styles from "./_components/pages.module.css";

export const metadata = pageMetadata("/404", e.notFound.title, e.notFound.body, { noindex: true });

export default function NotFound() {
  return (
    <div className="container">
      <div className={styles.center}>
        <p className={styles.code}>404</p>
        <h1 className={styles.h1}>{e.notFound.title}</h1>
        <p className={styles.lead}>{e.notFound.body}</p>
        <div className={styles.actions}>
          <Button href="/">{e.home}</Button>
          <Button href={site.cta.href} variant="secondary">{e.brief}</Button>
        </div>
      </div>
    </div>
  );
}
