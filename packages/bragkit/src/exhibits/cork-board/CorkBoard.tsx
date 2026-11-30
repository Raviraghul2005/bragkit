import { root, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";

export interface CorkNote {
  /** What they said. */
  quote: string;
  /** Who said it. */
  name: string;
  /** Their role or where they are from. */
  role?: string;
}

const NOTES: CorkNote[] = [
  { quote: "The sourdough is worth the queue. Every single Saturday.", name: "Sam", role: "Regular since 2021" },
  { quote: "They remembered my order after one visit.", name: "Priya", role: "Lives round the corner" },
  { quote: "Best cardamom bun I have had outside Stockholm.", name: "Tom", role: "Visiting" },
  { quote: "Ordered a birthday cake on Tuesday, picked it up Thursday. Perfect.", name: "Lea", role: "Party planner" },
];

const TILT = [-2.2, 1.8, 1.2, -1.6, 2.4, -1.1];
const PAPER = ["#fffdf6", "#fff4b8", "#e8f4ff", "#ffe9ef", "#eefbe9", "#fff1df"];
const PINS = ["#d63a3a", "#2f6fdb", "#f2b01e", "#2a9d6c", "#8a4fd6", "#e8622c"];

export interface CorkBoardProps extends BaseProps, ToneProps {
  /** The notes, in reading order. */
  notes?: CorkNote[];
  /** A name for the list, for screen readers. Default "What people say". */
  label?: string;
}

/**
 * No. 095 · Cork Board. Testimonials as notes pinned to a cork board, each on its own paper and
 * pin. Point at a note (or focus it) and it lifts off its pin toward you and straightens.
 *
 * ```tsx
 * <CorkBoard notes={[{ quote: "Lovely to use.", name: "Sam", role: "Shop owner" }]} />
 * ```
 */
export function CorkBoard({ notes = NOTES, label = "What people say", tone = "plain", ...base }: CorkBoardProps) {
  return (
    <section {...root("cork-board", { ...base, tone })} aria-label={label}>
      <ul className="bk-ck-notes">
        {notes.map((n, i) => (
          <li
            key={`${n.name}-${i}`}
            className="bk-ck-note"
            style={
              { "--bk-ck-tilt": `${TILT[i % TILT.length]}deg`, "--bk-ck-paper": PAPER[i % PAPER.length], "--bk-ck-pin": PINS[i % PINS.length] } as BragStyle
            }
          >
            <figure className="bk-ck-card" tabIndex={0}>
              <span className="bk-ck-pin" aria-hidden="true" />
              <blockquote className="bk-ck-quote">
                <p>{n.quote}</p>
              </blockquote>
              <figcaption className="bk-ck-who">
                <b>{n.name}</b>
                {n.role ? <span>{n.role}</span> : null}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
