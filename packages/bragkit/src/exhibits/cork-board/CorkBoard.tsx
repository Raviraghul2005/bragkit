import { createElement } from "react";
import { root, safeHref, safeSrc, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";

export interface CorkNote {
  /** What they said. */
  quote: string;
  /** Who said it. */
  name: string;
  /** Their job, or where they are from. */
  role?: string;
  /** Where they work. Shown after the role. */
  company?: string;
  /** A photo of them (a URL). Without it, their initials. */
  avatar?: string;
  /** 1 to 5 stars. */
  rating?: number;
  /** Where the quote comes from (a review, a post). Makes the name a link. */
  href?: string;
}

const NOTES: CorkNote[] = [
  { quote: "The sourdough is worth the queue. Every single Saturday.", name: "Sam Okafor", role: "Regular since 2021", rating: 5 },
  { quote: "They remembered my order after one visit. Small thing, made my week.", name: "Priya Shah", role: "Lives round the corner", rating: 5 },
  { quote: "Best cardamom bun I have had outside Stockholm.", name: "Tom Lindqvist", role: "Visiting", rating: 4 },
];

const TILT = [-2.2, 1.8, 1.2, -1.6, 2.4, -1.1];
const PAPER = ["#fffdf6", "#fff4b8", "#e8f4ff", "#ffe9ef", "#eefbe9", "#fff1df"];
const PINS = ["#d63a3a", "#2f6fdb", "#f2b01e", "#2a9d6c", "#8a4fd6", "#e8622c"];

export interface CorkBoardProps extends BaseProps, ToneProps {
  /** The testimonials, in reading order. */
  notes?: CorkNote[];
  /** A name for the list, for screen readers. Default "What people say". */
  label?: string;
  /** grid (default): cards in as many columns as fit. single: one large featured quote (the first). */
  layout?: "grid" | "single";
  /** The heading level of each name, if you want names as headings. Default: not headings. */
  level?: 2 | 3 | 4 | 5 | 6;
}

/** Up to two initials from a name: "Sam Okafor" is "SO". */
export function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return (parts.length > 1 ? parts[0][0] + parts[parts.length - 1][0] : (parts[0] ?? "").slice(0, 2)).toUpperCase();
}

function Stars({ n }: { n: number }) {
  const r = Math.max(0, Math.min(5, Math.round(n)));
  return (
    <span className="bk-ck-stars" role="img" aria-label={`${r} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" aria-hidden="true" data-on={i < r || undefined}>
          <path d="M10 1.8l2.5 5.3 5.8.7-4.3 4 1.1 5.7L10 14.7l-5.1 2.8 1.1-5.7-4.3-4 5.8-.7z" />
        </svg>
      ))}
    </span>
  );
}

/**
 * No. 095 · Cork Board. Testimonials: cards with the quote, the person's photo or initials, their
 * name, role and company, and an optional star rating, in a grid or as one featured quote. The
 * finish is a cork board: each card hangs from a push pin and lifts off it when pointed at.
 * `finish="full"` pins them, on coloured papers and a little crooked, to a framed cork board.
 *
 * ```tsx
 * <CorkBoard notes={[{ quote: "Lovely to use.", name: "Sam Okafor", role: "Founder", company: "Crumb", rating: 5 }]} />
 * ```
 */
export function CorkBoard({ notes = NOTES, label = "What people say", layout = "grid", level, tone = "plain", ...base }: CorkBoardProps) {
  const shown = layout === "single" ? notes.slice(0, 1) : notes;
  return (
    <section {...root("cork-board", { ...base, tone })} aria-label={label} data-layout={layout}>
      <ul className="bk-ck-notes">
        {shown.map((n, i) => {
          const href = safeHref(n.href);
          const src = safeSrc(n.avatar);
          const who = [n.role, n.company].filter(Boolean).join(", ");
          const name = href ? <a href={href}>{n.name}</a> : n.name;
          return (
            <li
              key={`${n.name}-${i}`}
              className="bk-ck-note"
              style={{ "--bk-ck-tilt": `${TILT[i % TILT.length]}deg`, "--bk-ck-paper": PAPER[i % PAPER.length], "--bk-ck-pin": PINS[i % PINS.length] } as BragStyle}
            >
              <figure className="bk-ck-card">
                <span className="bk-ck-pin" aria-hidden="true" />
                {typeof n.rating === "number" ? <Stars n={n.rating} /> : null}
                <blockquote className="bk-ck-quote">
                  <p>{n.quote}</p>
                </blockquote>
                <figcaption className="bk-ck-who">
                  {src ? <img className="bk-ck-avatar" src={src} alt="" width={40} height={40} loading="lazy" /> : <span className="bk-ck-avatar" aria-hidden="true">{initials(n.name)}</span>}
                  <span className="bk-ck-id">
                    {level ? createElement(`h${level}`, { className: "bk-ck-name" }, name) : <b className="bk-ck-name">{name}</b>}
                    {who ? <span className="bk-ck-role">{who}</span> : null}
                  </span>
                </figcaption>
              </figure>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
