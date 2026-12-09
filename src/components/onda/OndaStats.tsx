import { homeContent as c } from "@/content/home";
import { getVisibleStats, type Stat } from "@/content/stats";
import { isProduction } from "@/lib/seo";
import { Dot, vars } from "./parts";

/** Each digit is a reel of 0-9 twice over; the CSS rolls it from the top and parks it on `--d` in the second run. */
const REEL = Array.from({ length: 20 }, (_, n) => n % 10);

function Odometer({ value }: { value: number }) {
  const digits = String(Math.max(0, Math.floor(value))).split("").map(Number);
  return (
    <span className="odo" aria-hidden="true">
      {digits.map((d, place) => (
        <span className="odo__digit" key={place} style={vars({ "--d": d, "--p": place })}>
          <span className="odo__reel">
            {REEL.map((n, i) => <span key={i}>{n}</span>)}
          </span>
        </span>
      ))}
    </span>
  );
}

/** A unit word ("days") is set small beside the digits; a symbol ("+", "%") stays full size. */
const isWord = (suffix: string) => /^[a-z]/i.test(suffix);

/** Screen readers get one plain phrase ("120+", "5 days", "98%"); the rolling digits are decoration. */
function spoken({ prefix = "", value, suffix = "" }: Stat) {
  return `${prefix}${value}${isWord(suffix) ? " " : ""}${suffix}`;
}

/**
 * Headline numbers whose digits roll into place when the band scrolls into view (see
 * onda-local/scene-stats.css). Renders nothing in production until the numbers are marked verified
 * (src/content/stats.ts).
 */
export function OndaStats() {
  const items = getVisibleStats(isProduction);
  if (items.length === 0) return null;

  return (
    <section id="stats" data-8b-section="stats" aria-labelledby="stats-title">
      <h2 className="m-text-4 stats__title" id="stats-title" data-8b-motion="rise">{c.stats.title}<Dot /></h2>
      <div className="stats__body" data-8b-motion="arrive count" data-8b-enter="80%">
        <ul className="stats__list" data-8b-items=":scope > .stat">
          {items.map((stat) => (
            <li className="stat" key={stat.id}>
              <p className="stat__num">
                <span className="sr-only">{spoken(stat)}</span>
                {stat.prefix && <span className="stat__affix" aria-hidden="true">{stat.prefix}</span>}
                <Odometer value={stat.value} />
                {stat.suffix && (
                  <span className={isWord(stat.suffix) ? "stat__affix stat__affix--unit" : "stat__affix"} aria-hidden="true">
                    {stat.suffix}
                  </span>
                )}
              </p>
              <p className="m-text-6 stat__label"><i className="stat__dot" aria-hidden="true" />{stat.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
