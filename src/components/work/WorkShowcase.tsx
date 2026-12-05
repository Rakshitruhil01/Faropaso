"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import type { MediaItem } from "@/content";
import { workCopy } from "@/content/work";
import { DemoStage } from "@/components/demo";
import styles from "./showcase.module.css";

type Device = "desktop" | "mobile";

interface Props {
  desktop?: MediaItem;
  mobile?: MediaItem;
  before?: MediaItem;
  after?: MediaItem;
  decision?: { title: string; detail: string; caption: string; media?: MediaItem };
  /** Show labelled sample-data demo screens in place of screens that are still placeholders. */
  sampleDemo?: boolean;
  priority?: boolean;
}

/** One project screen, or a labeled placeholder while the real asset is pending. */
function Shot({ item, sizes, priority }: { item: MediaItem; sizes: string; priority?: boolean }) {
  const ratio = `${item.width} / ${item.height}`;
  if (item.src === "") {
    return (
      <div className={styles.ph} style={{ aspectRatio: ratio }} role="img" aria-label={item.alt}>
        <strong>Placeholder</strong>
        <span>{item.alt}</span>
      </div>
    );
  }
  return (
    <Image
      className={styles.img}
      src={item.src}
      width={item.width}
      height={item.height}
      alt={item.alt}
      sizes={sizes}
      priority={priority}
      style={{ aspectRatio: ratio }}
    />
  );
}

/** Before/after reveal. Renders the single-height stage in SSR (zero CLS); interactive controls hide without JS. */
function Compare({ before, after }: { before: MediaItem; after: MediaItem }) {
  const [pos, setPos] = useState(50);
  const id = useId();
  const ratio = `${after.width} / ${after.height}`;

  return (
    <div className={styles.compare}>
      <div className={styles.compareStage} style={{ aspectRatio: ratio, "--pos": `${pos}%` } as React.CSSProperties}>
        <div className={styles.layer}>
          <Shot item={after} sizes="(min-width: 64rem) 40vw, 100vw" />
        </div>
        <div className={`${styles.layer} ${styles.beforeLayer}`} aria-hidden="true">
          <Shot item={before} sizes="(min-width: 64rem) 40vw, 100vw" />
        </div>
        <span className={styles.tag} data-side="before">{workCopy.before}</span>
        <span className={styles.tag} data-side="after">{workCopy.after}</span>
        <label htmlFor={id} className="visually-hidden">{workCopy.sliderLabel}</label>
        <input
          id={id}
          className={styles.range}
          data-nojs-hide=""
          type="range"
          min={0}
          max={100}
          step={1}
          value={pos}
          aria-valuetext={`${pos}% ${workCopy.before}, ${100 - pos}% ${workCopy.after}`}
          onChange={(e) => setPos(Number(e.target.value))}
        />
        <span className={styles.handle} data-nojs-hide="" aria-hidden="true" />
      </div>
      <p className={styles.help} data-nojs-hide="">{workCopy.compareHelp}</p>
    </div>
  );
}

export function WorkShowcase({ desktop, mobile, before, after, decision, sampleDemo, priority = false }: Props) {
  const available = ([["desktop", desktop], ["mobile", mobile]] as const).filter(([, m]) => !!m);
  const [device, setDevice] = useState<Device>(available[0]?.[0] ?? "desktop");
  const [dialogOpen, setDialogOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const current = device === "mobile" ? mobile : desktop;
  const portrait = !!current && current.height > current.width;
  const showDemo = !!sampleDemo && !available.some(([, m]) => m && m.src !== "");

  const openDialog = () => {
    setDialogOpen(true);
    dialog.current?.showModal();
  };

  return (
    <div className={styles.wrap}>
      {showDemo && <DemoStage />}
      {current && !showDemo && (
        <div className={styles.device}>
          <div className={styles.toolbar}>
            {available.length > 1 && (
              <div role="group" aria-label={workCopy.deviceLabel} className={styles.toggle}>
                {available.map(([d]) => (
                  <button
                    key={d}
                    type="button"
                    className={styles.toggleBtn}
                    aria-pressed={device === d}
                    onClick={() => setDevice(d)}
                  >
                    {workCopy.devices[d]}
                  </button>
                ))}
              </div>
            )}
            <button type="button" className={styles.expand} onClick={openDialog}>
              {workCopy.viewFull}
              <span className="visually-hidden">: {workCopy.devices[device]} screen</span>
            </button>
          </div>
          <div className={`${styles.stage} ${portrait ? styles.portrait : ""}`} data-device={device}>
            <Shot item={current} sizes={portrait ? "(min-width: 48rem) 20rem, 70vw" : "(min-width: 64rem) 50vw, 100vw"} priority={priority} />
          </div>

          <dialog data-tone="base"
            ref={dialog}
            className={styles.dialog}
            aria-label={`${workCopy.viewFull}: ${workCopy.devices[device]} screen`}
            onClose={() => setDialogOpen(false)}
            onClick={(e) => {
              if (e.target === dialog.current) dialog.current?.close();
            }}
          >
            <form method="dialog" className={styles.dialogBar}>
              <button className={styles.close} autoFocus>{workCopy.close}</button>
            </form>
            <div className={styles.dialogBody}>
              {dialogOpen ? (
                current.src === "" ? (
                  <div className={styles.ph} role="img" aria-label={current.alt}>
                    <strong>Placeholder</strong>
                    <span>{current.alt}</span>
                  </div>
                ) : (
                  <Image src={current.src} width={current.width} height={current.height} alt={current.alt} sizes="100vw" />
                )
              ) : null}
            </div>
          </dialog>
        </div>
      )}

      {before && after && (
        <section className={styles.block} aria-labelledby="compare-title">
          <h3 id="compare-title" className={styles.blockTitle}>{workCopy.compareTitle}</h3>
          <Compare before={before} after={after} />
        </section>
      )}

      {decision && (
        <figure className={styles.decision}>
          <p className={styles.blockLabel}>{workCopy.decisionLabel}</p>
          <h3 className={styles.blockTitle}>{decision.title}</h3>
          <p className={styles.detail}>{decision.detail}</p>
          {decision.media && (
            <div className={styles.decisionShot}>
              <Shot item={decision.media} sizes="(min-width: 64rem) 40vw, 100vw" />
            </div>
          )}
          <figcaption className={styles.caption}>{decision.caption}</figcaption>
        </figure>
      )}
    </div>
  );
}
