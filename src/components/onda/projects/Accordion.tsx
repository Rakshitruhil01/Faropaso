"use client";

import { useId, useState } from "react";
import type { ReactNode } from "react";

export interface AccordionItem {
  id: string;
  title: string;
  content: ReactNode;
}

/**
 * Disclosure list: one row open at a time, heading buttons wired with aria-expanded / aria-controls, closed
 * panels inert so their links and text never take focus. The height change is a grid-row transition (CSS).
 */
export function Accordion({ items, label }: { items: AccordionItem[]; label?: string }) {
  const base = useId();
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="pj-acc" role="group" aria-label={label}>
      {items.map((item) => {
        const isOpen = open === item.id;
        const buttonId = `${base}-b-${item.id}`;
        const panelId = `${base}-p-${item.id}`;
        return (
          <div className="pj-acc__item" data-open={isOpen ? "" : undefined} key={item.id}>
            <h4 className="pj-acc__head">
              <button
                className="pj-acc__btn"
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : item.id)}
              >
                <span className="pj-acc__title">{item.title}</span>
                <span className="pj-acc__icon" aria-hidden="true" />
              </button>
            </h4>
            <div className="pj-acc__panel" id={panelId} role="region" aria-labelledby={buttonId} inert={!isOpen}>
              <div className="pj-acc__clip">
                <div className="pj-acc__body">{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
