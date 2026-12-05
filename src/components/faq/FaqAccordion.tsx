"use client";

import { useId, useRef, useState } from "react";
import type { FaqItem } from "@/content/faq";
import styles from "./Faq.module.css";

/**
 * Accordion following the WAI-ARIA APG pattern: heading > button[aria-expanded][aria-controls],
 * panel role=region labelled by its button. Up/Down/Home/End move between headers.
 * Starts collapsed in SSR (zero hydration CLS); <noscript> CSS reveals all panels without JS.
 */
export function FaqAccordion({
  items,
  headingLevel = 3,
  defaultOpenId,
}: {
  items: FaqItem[];
  headingLevel?: 2 | 3 | 4;
  defaultOpenId?: string;
}) {
  const uid = useId();
  const [open, setOpen] = useState<Set<string>>(() => new Set(defaultOpenId ? [defaultOpenId] : []));
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const Heading = `h${headingLevel}` as "h2" | "h3" | "h4";

  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    const last = items.length - 1;
    let target = -1;
    if (e.key === "ArrowDown") target = index === last ? 0 : index + 1;
    else if (e.key === "ArrowUp") target = index === 0 ? last : index - 1;
    else if (e.key === "Home") target = 0;
    else if (e.key === "End") target = last;
    if (target >= 0) {
      e.preventDefault();
      buttons.current[target]?.focus();
    }
  };

  return (
    <div className={styles.list}>
      {items.map((item, i) => {
        const expanded = open.has(item.id);
        const buttonId = `${uid}-b-${item.id}`;
        const panelId = `${uid}-p-${item.id}`;
        return (
          <div key={item.id} className={styles.item}>
            <Heading className={styles.heading}>
              <button
                ref={(el) => {
                  buttons.current[i] = el;
                }}
                type="button"
                id={buttonId}
                className={styles.trigger}
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
              >
                <span>{item.question}</span>
                <span className={styles.icon} aria-hidden="true" />
              </button>
            </Heading>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={styles.panel}
              data-open={expanded ? "true" : "false"}
              data-faq-panel=""
            >
              <div className={styles.panelInner}>
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
