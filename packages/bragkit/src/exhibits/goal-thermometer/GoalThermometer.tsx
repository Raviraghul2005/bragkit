"use client";

import { clamp, fill, root, words, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";
import { useReveal } from "../../internal/hooks";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface GoalThermometerLabels {
  /** Under the board. `{value}` and `{goal}` are filled in. */
  raised: string;
  goal: string;
}

const LABELS: GoalThermometerLabels = { raised: "{value} of {goal}", goal: "Goal" };

export interface GoalThermometerProps extends BaseProps, ToneProps {
  /** How much so far. Default 6200. */
  value?: number;
  /** The target. Default 10000. */
  goal?: number;
  /** What it is for, at the top of the board. Default "New roof". */
  title?: string;
  /** Put before every amount. Default "$". Use `format` for anything more. */
  currency?: string;
  /** Turns an amount into text, for your own currency rules. */
  format?: (amount: number) => string;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<GoalThermometerLabels>;
}

/**
 * No. 061 · Goal Thermometer. The fundraising thermometer painted on a board. When it comes into
 * view, the red line rises to the amount raised.
 *
 * ```tsx
 * <GoalThermometer title="New roof" value={6200} goal={10000} />
 * ```
 */
export function GoalThermometer({
  value = 6200,
  goal = 10000,
  title = "New roof",
  currency = "$",
  format,
  tone = "plain",
  labels,
  ...base
}: GoalThermometerProps) {
  const say = words(LABELS, labels);
  const [ref, phase] = useReveal<HTMLDivElement>();
  // No goal or a goal of zero would divide by nothing: 1 stands in. No number counts as nothing raised.
  const g = Number.isFinite(goal) && goal > 0 ? goal : 1;
  const v = Number.isFinite(value) ? value : 0;
  const share = clamp(v, 0, g) / g;
  const money = (n: number) => (format ? format(n) : `${n < 0 ? "-" : ""}${currency}${Math.round(Math.abs(n)).toLocaleString("en-US")}`);
  // The scale is narrow: a long amount is written short there ($1.5M), in full everywhere else.
  const short = (n: number) => {
    const full = money(n);
    return format || full.length <= 8 ? full : `${currency}${new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(n)}`;
  };
  const marks = [1, 0.75, 0.5, 0.25, 0];
  const text = fill(say.raised, { value: money(v), goal: money(g) });

  return (
    <div
      {...root("goal-thermometer", { ...base, tone })}
      ref={ref}
      data-phase={phase}
      role="meter"
      aria-label={title}
      aria-valuemin={0}
      aria-valuemax={g}
      aria-valuenow={clamp(v, 0, g)}
      aria-valuetext={text}
    >
      <div className="bk-gt-board">
        <span className="bk-gt-title">{title}</span>
        <div className="bk-gt-body" style={{ "--bk-gt-p": share } as BragStyle}>
          <div className="bk-gt-scale" aria-hidden="true">
            {marks.map((m) => (
              <span key={m} className="bk-gt-mark" style={{ "--bk-gt-m": m } as BragStyle}>
                {m === 1 ? `${say.goal} ${short(g)}` : short(g * m)}
              </span>
            ))}
          </div>
          <div className="bk-gt-glass" aria-hidden="true">
            <span className="bk-gt-tube">
              <span className="bk-gt-red" />
            </span>
            <span className="bk-gt-bulb" />
          </div>
        </div>
        <span className="bk-gt-raised" aria-hidden="true">
          {text}
        </span>
      </div>
    </div>
  );
}
