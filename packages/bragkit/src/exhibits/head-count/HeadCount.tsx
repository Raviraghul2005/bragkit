"use client";

import { clamp, root, type BaseProps, type BragStyle, type ToneProps, words } from "../../internal/base";
import { useReveal } from "../../internal/hooks";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface HeadCountLabels {
  plate: string;
  live: string;
}

const LABELS: HeadCountLabels = {
  plate: "Count",
  live: "Live",
};

export interface HeadCountProps extends BaseProps, ToneProps {
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<HeadCountLabels>;
  /** The number on the counter. Default 0. */
  count?: number;
  /** What is being counted. Default "visitors". */
  label?: string;
  /** How many wheels, at least. More are added when the number needs them. Default 5. */
  digits?: number;
  /** Shows the live dot. Set it only when `count` is fed by live data. Default `false`. */
  live?: boolean;
}

const NUMERALS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/** The digits of a count, padded with zeros to at least `wheels` places. */
export function wheelDigits(count: number, wheels: number): number[] {
  const whole = Math.max(0, Math.floor(Number.isFinite(count) ? count : 0));
  return Array.from(String(whole).padStart(Math.round(clamp(wheels, 1, 12)), "0"), Number);
}

/**
 * No. 020 · Head Count. A mechanical counter. The wheels roll when the number changes.
 *
 * ```tsx
 * <HeadCount count={1284} label="visitors" />
 * ```
 */
export function HeadCount({ count = 0, label = "visitors", digits = 5, live = false, tone = "plain", labels, ...base }: HeadCountProps) {
  const say = words(LABELS, labels);
  const [ref, phase] = useReveal<HTMLDivElement>();
  // The wheels always rest on the real number. Coming into view, they roll up to it from zero.
  const shown = wheelDigits(count, digits);
  const whole = Math.max(0, Math.floor(Number.isFinite(count) ? count : 0));

  return (
    <div {...root("head-count", { ...base, tone })} ref={ref} data-phase={phase}>
      <div className="bk-hc-body">
        <span className="bk-hc-plate" aria-hidden="true">
          {say.plate}
        </span>
        <div className="bk-hc-window" role="img" aria-label={`${whole.toLocaleString("en-US")} ${label}`}>
          {shown.map((digit, i) => (
            <span className="bk-hc-wheel" key={shown.length - i} aria-hidden="true">
              <span
                className="bk-hc-strip"
                style={{ "--bk-d": digit, "--bk-w": shown.length - 1 - i } as BragStyle}
              >
                {NUMERALS.map((n) => (
                  <span key={n}>{n}</span>
                ))}
              </span>
            </span>
          ))}
        </div>
      </div>
      <span className="bk-label bk-hc-label">
        {label}
        {live ? (
          <span className="bk-hc-live">
            <span className="bk-live-dot" aria-hidden="true" />
            {say.live}
          </span>
        ) : null}
      </span>
    </div>
  );
}
