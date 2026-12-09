import { enquiryContent } from "@/content/enquiry";
import { talkContent } from "@/content/talk";
import { getVisibleTestimonials } from "@/content/testimonials";
import type { MediaItem } from "@/content/types";
import { isProduction } from "@/lib/seo";
import { Stock, vars } from "../parts";

type Card =
  | { kind: "quote"; id: string; quote: string; name: string; role: string; company: string; photo?: MediaItem }
  | { kind: "step"; id: string; n: number; title: string; body: string };

/** Cards in one half of the belt. Enough to be wider than a large monitor, so the loop never shows a gap. */
const PER_HALF = 6;
/** Seconds each card takes to travel past: slow enough to read a quote in full. */
const SECONDS_PER_CARD = 17;

function build(): { cards: Card[]; label: string; preview: boolean } {
  const { items, preview } = getVisibleTestimonials(isProduction);
  if (items.length > 0) {
    return {
      cards: items.map((t) => ({ kind: "quote", id: t.id, quote: t.quote, name: t.name, role: t.role, company: t.company, photo: t.photo })),
      label: talkContent.feed.label,
      preview,
    };
  }
  // Nothing approved yet (production): show the real process instead of inventing voices.
  return {
    cards: enquiryContent.success.next.map((s, i) => ({ kind: "step", id: s.title, n: i + 1, title: s.title, body: s.body })),
    label: talkContent.feed.stepsLabel,
    preview: false,
  };
}

function CardView({ card, hidden }: { card: Card; hidden: boolean }) {
  if (card.kind === "step") {
    return (
      <li className="tk-card" aria-hidden={hidden || undefined}>
        <p className="tk-card__brand">{talkContent.feed.step} {String(card.n).padStart(2, "0")}</p>
        <h3 className="tk-card__step">{card.title}</h3>
        <p className="tk-card__quote">{card.body}</p>
      </li>
    );
  }
  return (
    <li className="tk-card" aria-hidden={hidden || undefined}>
      <p className="tk-card__brand">{card.company}</p>
      <p className="tk-card__sub">{card.role}</p>
      <blockquote className="tk-card__quote">“{card.quote}”</blockquote>
      <div className="tk-card__who">
        {card.photo ? <Stock item={card.photo} className="tk-card__avatar" width={80} height={80} /> : (
          <span className="tk-card__avatar tk-card__avatar--initials" aria-hidden="true">{card.name.slice(0, 1)}</span>
        )}
        <span><b>{card.name}</b>{card.role}, {card.company}</span>
      </div>
    </li>
  );
}

/**
 * The testimonial belt behind the form: one row of cards that drifts slowly from left to right, with the form
 * card sitting on top of it. It is deliberately untouchable (no hover pause, no focus, no pointer events) so it
 * reads as part of the background. The motion is a single compositor transform, it stops for reduced motion
 * (the first cards are then simply shown), and every copy after the first one is hidden from assistive technology.
 */
export function TalkFeed() {
  const { cards, label, preview } = build();
  const half = Array.from({ length: Math.max(1, Math.ceil(PER_HALF / cards.length)) }).flatMap((_, r) =>
    cards.map((card) => ({ card, r })),
  );

  return (
    <aside className="tk-feed" aria-label={label}>
      <p className="tk-feed__label"><i aria-hidden="true" />{label}</p>
      <div className="tk-feed__belt" style={vars({ "--dur": `${half.length * SECONDS_PER_CARD}s` })}>
        <div className="tk-feed__track">
          {[0, 1].map((copy) => (
            <ul className="tk-feed__list" key={copy} aria-hidden={copy === 1 || undefined}>
              {half.map(({ card, r }) => (
                <CardView key={`${r}-${card.id}`} card={card} hidden={r > 0} />
              ))}
            </ul>
          ))}
        </div>
      </div>
      {preview ? <p className="tk-feed__note">{talkContent.feed.previewNote}</p> : null}
    </aside>
  );
}
