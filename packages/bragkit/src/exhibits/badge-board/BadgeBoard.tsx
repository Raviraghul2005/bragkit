import { fill, root, words, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";
import { glyph, type Glyph } from "../../internal/glyphs";

export interface Badge {
  label: string;
  /** `star`, `bolt`, `flame`, `leaf`, `heart`, `book`, `check`, `flag`, `moon`, `trophy`, `rocket` or `globe`. */
  icon?: Glyph;
  earned?: boolean;
  /** Your own enamel colour for this pin. */
  color?: string;
}

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface BadgeBoardLabels {
  /** `{earned}` and `{total}` are filled in. */
  count: string;
  earned: string;
  locked: string;
}

const LABELS: BadgeBoardLabels = { count: "{earned} of {total}", earned: "earned", locked: "not yet earned" };

export interface BadgeBoardProps extends BaseProps, ToneProps {
  badges?: Badge[];
  /** Over the board. Default "Badges". */
  title?: string;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<BadgeBoardLabels>;
}

const DEFAULT_BADGES: Badge[] = [
  { label: "First lesson", icon: "book", earned: true },
  { label: "Seven-day streak", icon: "flame", earned: true },
  { label: "Night owl", icon: "moon", earned: true },
  { label: "Perfect score", icon: "star" },
  { label: "Helped a friend", icon: "heart" },
  { label: "Course finished", icon: "trophy" },
];

/**
 * No. 023 · Badge Board. Enamel pins on a felt board. Earned pins are bright enamel; the rest are
 * outlines pressed into the felt. Point at a pin and it wiggles on its post and shows its name.
 *
 * ```tsx
 * <BadgeBoard badges={[{ label: "First lesson", icon: "book", earned: true }]} />
 * ```
 */
export function BadgeBoard({ badges = DEFAULT_BADGES, title = "Badges", tone = "plain", labels, ...base }: BadgeBoardProps) {
  const say = words(LABELS, labels);
  const earned = badges.filter((b) => b.earned).length;

  return (
    <div {...root("badge-board", { ...base, tone })}>
      <div className="bk-bb-felt">
        <div className="bk-bb-head">
          <span className="bk-bb-title">{title}</span>
          <span className="bk-bb-count">{fill(say.count, { earned, total: badges.length })}</span>
        </div>
        <ul className="bk-bb-pins">
          {badges.map((b, i) => (
            <li
              key={`${b.label}-${i}`}
              className="bk-bb-pin bk-has-tip"
              data-earned={b.earned || undefined}
              tabIndex={0}
              style={b.color ? ({ "--bk-bb-enamel": b.color } as BragStyle) : undefined}
            >
              <span className="bk-bb-face" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d={glyph(b.icon)} />
                </svg>
              </span>
              <span className="bk-tip" aria-hidden="true">
                {b.label}
              </span>
              <span className="bk-sr">{`${b.label}, ${b.earned ? say.earned : say.locked}`}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
