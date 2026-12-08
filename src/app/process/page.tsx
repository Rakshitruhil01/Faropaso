import { processPage } from "@/content/pages";
import { Process } from "@/components/process";
import { EstimatorSection } from "@/components/estimator";
import { HeroVisual } from "@/components/hero/HeroVisual";
import { DemoStage } from "@/components/demo";
import { Eyebrow } from "@/components/ui";
import styles from "./processHero.module.css";
import { PageCta } from "../_components/PageCta";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("/process", processPage.title, processPage.description);

export default function ProcessPage() {
  return (
    <>
      <header className={`container ${styles.hero}`}>
        <div className={styles.copy}>
          <Eyebrow>Process</Eyebrow>
          <h1>{processPage.title}</h1>
          <p>{processPage.lead}</p>
        </div>
        <div className={styles.preview}>
          <HeroVisual fallback={<DemoStage />} label="Brief, build and launch panels turn to reveal the Tidemark sample website as you scroll." />
        </div>
      </header>
      <Process />
      <EstimatorSection />
      <PageCta label="Plan your build" />
    </>
  );
}
