"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { MediaItem } from "@/content";
import styles from "./work.module.css";

interface Props {
  item: MediaItem;
  /** Short name used in button labels, e.g. "desktop screen". */
  label: string;
  priority?: boolean;
}

/** Project screen with an accessible full-screen view (native dialog: Esc closes, focus is trapped and restored). */
export function WorkScreen({ item, label, priority = false }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const hasImage = item.src !== "";
  const ratio = `${item.width} / ${item.height}`;
  const portrait = item.height > item.width;

  const openDialog = () => {
    setOpen(true);
    dialog.current?.showModal();
  };

  return (
    <div className={`${styles.screen} ${portrait ? styles.portrait : ""}`}>
      <div className={styles.frame} style={{ aspectRatio: ratio }}>
        {hasImage ? (
          <Image
            src={item.src}
            width={item.width}
            height={item.height}
            alt={item.alt}
            sizes={portrait ? "(min-width: 48rem) 20rem, 70vw" : "(min-width: 64rem) 50vw, 100vw"}
            loading={priority ? undefined : "lazy"}
            priority={priority}
          />
        ) : (
          <p className={styles.ph}>
            <strong>Placeholder</strong>
            <span>{item.alt}</span>
          </p>
        )}
      </div>
      {hasImage && (
        <>
          <button type="button" className={styles.expand} onClick={openDialog}>
            View {label} full screen
          </button>
          <dialog data-tone="base"
            ref={dialog}
            className={styles.dialog}
            aria-label={`Full-screen ${label}`}
            onClose={() => setOpen(false)}
            onClick={(e) => {
              if (e.target === dialog.current) dialog.current?.close();
            }}
          >
            <form method="dialog" className={styles.dialogBar}>
              <button className={styles.close} autoFocus>Close</button>
            </form>
            <div className={styles.dialogBody}>
              {open ? (
                <Image src={item.src} width={item.width} height={item.height} alt={item.alt} sizes="100vw" />
              ) : null}
            </div>
          </dialog>
        </>
      )}
    </div>
  );
}
