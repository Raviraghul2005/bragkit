"use client";

import { fit, root, words, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";
import { useReveal } from "../../internal/hooks";

export interface PassportStamp {
  /** The place, stamped large. */
  place: string;
  /** The date, as you want it stamped. */
  date?: string;
  /** Arrived or left. Default "in". */
  kind?: "in" | "out";
}

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface PassportStampsLabels {
  in: string;
  out: string;
  /** Printed at the top of the page. */
  page: string;
}

const LABELS: PassportStampsLabels = { in: "Arrived", out: "Departed", page: "Visas" };

const STAMPS: PassportStamp[] = [
  { place: "Lisbon", date: "12 MAR 2026" },
  { place: "Kyoto", date: "02 APR 2026" },
  { place: "Reykjavík", date: "18 JUN 2026", kind: "out" },
  { place: "Mexico City", date: "09 SEP 2026" },
];

/** A little crookedness per stamp, the same on the server and in the browser. */
const TILT = [-9, 7, -4, 12, -13, 5, -7, 10];
const SHAPES = ["round", "box", "oval", "tag"] as const;

export interface PassportStampsProps extends BaseProps, ToneProps {
  stamps?: PassportStamp[];
  /** A name for the list, for screen readers. Default "Places visited". */
  label?: string;
  /** The page number in the corner. Default 14. */
  pageNumber?: number;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<PassportStampsLabels>;
}

/**
 * No. 040 · Passport Stamps. An open passport page. When it comes into view the stamps press on one
 * by one, each a little crooked, in uneven ink.
 *
 * ```tsx
 * <PassportStamps stamps={[{ place: "Lisbon", date: "12 MAR 2026" }]} />
 * ```
 */
export function PassportStamps({ stamps = STAMPS, label = "Places visited", pageNumber = 14, tone = "plain", labels, ...base }: PassportStampsProps) {
  const say = words(LABELS, labels);
  const [ref, phase] = useReveal<HTMLDivElement>();

  return (
    <div {...root("passport-stamps", { ...base, tone })} ref={ref} data-phase={phase}>
      <div className="bk-ps-page">
        <span className="bk-ps-head" aria-hidden="true">
          <span>{say.page}</span>
          <span>{pageNumber}</span>
        </span>
        <ul className="bk-ps-stamps" aria-label={label}>
          {stamps.map((s, i) => (
            <li
              key={`${s.place}-${i}`}
              className="bk-ps-stamp"
              data-shape={SHAPES[i % SHAPES.length]}
              data-ink={i % 3}
              style={{ "--bk-ps-tilt": `${TILT[i % TILT.length]}deg`, "--bk-ps-i": i, "--bk-ps-fit": fit(s.place, 10) } as BragStyle}
            >
              <span className="bk-ps-ink bk-inked">
                <span className="bk-ps-kind">{s.kind === "out" ? say.out : say.in}</span>
                <span className="bk-ps-place">{s.place}</span>
                {s.date ? <span className="bk-ps-date">{s.date}</span> : null}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
