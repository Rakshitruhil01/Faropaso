import { homeContent as c } from "@/content/home";
import { getVisibleTestimonials } from "@/content/testimonials";
import { isProduction } from "@/lib/seo";
import { Dot, Stock, vars } from "./parts";

const pad = (n: number) => String(n).padStart(2, "0");

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

/**
 * One quote per slot on a pinned stage (see onda-local/scene-testimonials.css): portrait left, words right.
 * Without scroll-driven animation, or with a single quote, it is a plain list. Every quote stays in the DOM
 * and the accessibility tree either way: the animation only changes opacity and position.
 * The rail below is decorative (aria-hidden) and repeats the names for sighted users.
 * Renders nothing in production until a real, approved quote exists (src/content/testimonials.ts).
 */
export function OndaTestimonials() {
  const { items, preview } = getVisibleTestimonials(isProduction);
  if (items.length === 0) return null;

  const t = c.testimonials;
  const count = items.length;
  const stack = count > 1;

  return (
    <section
      id="testimonials"
      data-8b-section="testimonials"
      data-stack={stack ? "" : undefined}
      aria-labelledby="testimonials-title"
    >
      <div className="proof__head">
        <h2 className="m-text-3" id="testimonials-title" data-8b-motion="rise">{t.title}<Dot /></h2>
        <p className="m-text-5 proof__lead" data-8b-motion="ink" data-8b-split="words">{t.lead}</p>
        {preview && <p className="m-badge proof__preview" role="note">{t.previewNote}</p>}
      </div>

      <div className="proof__track" style={vars({ "--n": count })}>
        <div className="proof__stage">
          <ol className="proof__quotes">
            {items.map((item, i) => (
              <li
                className={item.photo ? "quote" : "quote quote--solo"}
                key={item.id}
                style={vars({ "--i": i, "--n": count })}
              >
                <figure className="quote__card">
                  {item.photo && (
                    <div className="quote__photo">
                      <Stock item={item.photo} width={800} height={1000} />
                    </div>
                  )}
                  <div className="quote__body">
                    <p className="quote__meta" aria-hidden="true">
                      <span className="quote__idx">{pad(i + 1)} / {pad(count)}</span>
                      <span className="m-badge quote__company">{item.company}</span>
                    </p>
                    <blockquote className="quote__text">
                      <p>{item.quote}</p>
                    </blockquote>
                    <figcaption className="quote__who">
                      {!item.photo && <span className="quote__avatar" aria-hidden="true">{initials(item.name)}</span>}
                      <strong className="quote__name">{item.name}</strong>
                      <span className="quote__role">{item.role}, {item.company}</span>
                    </figcaption>
                  </div>
                </figure>
              </li>
            ))}
          </ol>

          {stack && (
            <ol className="proof__rail" aria-hidden="true">
              {items.map((item, i) => (
                <li className="proof__tab" key={item.id} style={vars({ "--i": i, "--n": count })}>
                  <span className="proof__label"><b>{pad(i + 1)}</b> {item.name}</span>
                  <i className="proof__bar" />
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </section>
  );
}
