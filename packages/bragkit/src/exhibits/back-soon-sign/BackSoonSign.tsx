"use client";

import { fit, root, words, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";
import { useReveal } from "../../internal/hooks";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface BackSoonSignLabels {
  /** Over the clock. */
  willReturn: string;
}

const LABELS: BackSoonSignLabels = { willReturn: "Will return at" };

export interface BackSoonSignProps extends BaseProps, ToneProps {
  /** The return time, "14:30" or "2:30". The hands point to it. Default "14:30". */
  at?: string;
  /** The time as you want it read and printed, "2:30 pm". Default: `at` as given. */
  atLabel?: string;
  /** Across the top, large. Default "Back soon". */
  title?: string;
  /** A line under the clock. */
  note?: string;
  /** The title's heading level. Default 2. */
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<BackSoonSignLabels>;
}

/** The angles of the hour and minute hands for "14:30", in degrees from twelve. */
export function handAngles(at: string): { hour: number; minute: number } | null {
  const m = /^\s*(\d{1,2})[:.h](\d{2})/.exec(at);
  if (!m) return null;
  const h = Number(m[1]) % 12;
  const min = Math.min(59, Number(m[2]));
  return { hour: h * 30 + min * 0.5, minute: min * 6 };
}

/**
 * No. 048 · Back Soon Sign. A cardboard "will return at" sign hanging on a door, with a clock whose
 * hands sweep round to the time you will be back. For maintenance pages and closed shops.
 *
 * ```tsx
 * <BackSoonSign at="14:30" note="We are updating the shop." />
 * ```
 */
export function BackSoonSign({ at = "14:30", atLabel, title = "Back soon", note, level = 2, tone = "plain", labels, ...base }: BackSoonSignProps) {
  const say = words(LABELS, labels);
  const [ref, phase] = useReveal<HTMLDivElement>();
  const angles = handAngles(at) ?? { hour: 0, minute: 0 };
  const shown = atLabel ?? at;
  const Heading = `h${level}` as "h2";

  return (
    <div {...root("back-soon-sign", { ...base, tone })} ref={ref} data-phase={phase}>
      <span className="bk-bs-hook" aria-hidden="true" />
      <div className="bk-bs-sign">
        <span className="bk-bs-string" aria-hidden="true" />
        <Heading className="bk-bs-title" style={{ "--bk-bs-fit": fit(title, 10) } as BragStyle}>
          {title}
        </Heading>
        <span className="bk-bs-will">
          {say.willReturn}
          <span className="bk-sr"> {shown}</span>
        </span>
        <div className="bk-bs-clock" aria-hidden="true" style={{ "--bk-bs-h": `${angles.hour}deg`, "--bk-bs-m": `${angles.minute}deg` } as BragStyle}>
          {Array.from({ length: 12 }, (_, i) => (
            <i key={i} style={{ "--bk-bs-t": `${i * 30}deg` } as BragStyle} />
          ))}
          <b data-n="12">12</b>
          <b data-n="3">3</b>
          <b data-n="6">6</b>
          <b data-n="9">9</b>
          <span className="bk-bs-hour" />
          <span className="bk-bs-minute" />
          <span className="bk-bs-rivet" />
        </div>
        <span className="bk-bs-time" aria-hidden="true">
          {shown}
        </span>
        {note ? <p className="bk-bs-note">{note}</p> : null}
      </div>
    </div>
  );
}
