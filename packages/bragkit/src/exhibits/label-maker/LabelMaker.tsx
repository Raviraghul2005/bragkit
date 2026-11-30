"use client";

import { root, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";
import { useReveal } from "../../internal/hooks";

export interface LabelItem {
  /** Embossed on the tape. Short: "Fast setup". */
  label: string;
  /** A plain line beside it. */
  note?: string;
}

const ITEMS: LabelItem[] = [
  { label: "One import each", note: "Your site only loads what you use." },
  { label: "Real inputs", note: "Forms, keyboards and screen readers just work." },
  { label: "Your colours", note: "Set one accent and every object follows." },
];

const TILT = [-1.2, 0.8, -0.5, 1.4, -0.9, 0.6];

export interface LabelMakerProps extends BaseProps, ToneProps {
  /** The features, top to bottom. */
  items?: LabelItem[];
}

/**
 * No. 087 · Label Maker. A feature list as strips of embossed label tape, stuck on a little
 * crooked. When it comes into view each label punches in, letter by letter, as if just made.
 *
 * ```tsx
 * <LabelMaker items={[{ label: "Fast setup", note: "One command and you're done." }]} />
 * ```
 */
export function LabelMaker({ items = ITEMS, tone = "plain", ...base }: LabelMakerProps) {
  const [ref, phase] = useReveal<HTMLUListElement>();
  let before = 0;

  return (
    <ul {...root("label-maker", { ...base, tone })} ref={ref} data-phase={phase}>
      {items.map((item, i) => {
        const letters = item.label.length;
        const start = before;
        before += letters;
        return (
          <li key={`${item.label}-${i}`} className="bk-lm-item">
            <span
              className="bk-lm-tape"
              style={{ "--bk-lm-tilt": `${TILT[i % TILT.length]}deg`, "--bk-lm-n": Math.max(1, letters), "--bk-lm-start": start } as BragStyle}
            >
              <span className="bk-lm-letters">{item.label}</span>
            </span>
            {item.note ? <span className="bk-lm-note">{item.note}</span> : null}
          </li>
        );
      })}
    </ul>
  );
}
