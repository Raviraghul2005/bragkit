"use client";

import { forwardRef, useId, useState, type KeyboardEvent } from "react";
import { clamp, fill, root, words, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";
import { useControlled, type FieldProps } from "../../internal/form";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface TallyCounterLabels {
  decrease: string;
  increase: string;
  reset: string;
  /** Announced after a change. `{value}` and `{unit}` are filled in. */
  status: string;
}

const LABELS: TallyCounterLabels = { decrease: "One less", increase: "One more", reset: "Reset", status: "{value} {unit}" };

export interface TallyCounterProps extends BaseProps, ToneProps, FieldProps {
  /** The number. With it the stepper follows the prop; without it, it keeps its own. */
  value?: number;
  /** The number it starts with when `value` is not given. Default 0 (or min, if higher). */
  defaultValue?: number;
  /** Called with the new number after every change. */
  onChange?: (value: number) => void;
  /** Lowest number. Default 0. */
  min?: number;
  /** Highest number. Default 9999. */
  max?: number;
  /** How much each press changes it. Default 1. */
  step?: number;
  /** The visible label above it: "Quantity", "Guests". Leave it empty to label it yourself (aria-label on the input via labels). */
  label?: string;
  /** What is counted, after the number: "people", "seats". */
  unit?: string;
  /** Shows a reset button that goes back to `min` (or 0). */
  reset?: boolean;
  /** How many number wheels the full finish shows. Default: enough for max. */
  digits?: number;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<TallyCounterLabels>;
  /** @deprecated Use `reset={false}`. */
  noReset?: boolean;
}

const NUMERALS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/**
 * No. 058 · Tally Counter. A number stepper: a minus button, the number, a plus button. Type a
 * number, use the arrow keys, or press the buttons. The finish is a hand tally counter: the digits
 * roll on number wheels when they change. `finish="full"` is the chrome clicker itself, with a
 * plunger that clicks down on every press.
 *
 * ```tsx
 * <TallyCounter label="Guests" min={1} max={12} defaultValue={2} name="guests" />
 * ```
 */
export const TallyCounter = forwardRef<HTMLInputElement, TallyCounterProps>(function TallyCounter(
  {
    value,
    defaultValue,
    onChange,
    min = 0,
    max = 9999,
    step = 1,
    label = "Quantity",
    unit,
    reset = false,
    digits,
    name,
    disabled,
    required,
    onBlur,
    tone = "plain",
    labels,
    noReset,
    ...base
  },
  ref,
) {
  const say = words(LABELS, labels);
  const id = useId();
  const lo = Number.isFinite(min) ? min : 0;
  const hi = Number.isFinite(max) && max >= lo ? max : lo + 9999;
  const by = step > 0 ? step : 1;
  const tidy = (v: number) => clamp(Math.round((Number.isFinite(v) ? v : lo) / by) * by, lo, hi);
  const [count, setCount] = useControlled<number>(value === undefined ? undefined : tidy(value), defaultValue === undefined ? undefined : tidy(defaultValue), tidy(Math.max(0, lo)), onChange);
  const [text, setText] = useState<string | null>(null);
  const [presses, setPresses] = useState(0);
  const wheels = Math.round(clamp(digits ?? String(Math.max(Math.abs(hi), Math.abs(lo))).length, 1, 7));
  const showReset = reset && !noReset;

  const go = (next: number) => {
    setText(null);
    setPresses((p) => p + 1);
    setCount(tidy(next));
  };

  const keys = (e: KeyboardEvent<HTMLInputElement>) => {
    const moves: Record<string, number> = { ArrowUp: count + by, ArrowDown: count - by, PageUp: count + by * 10, PageDown: count - by * 10, Home: lo, End: hi };
    if (e.key in moves) {
      e.preventDefault();
      go(moves[e.key]);
    }
  };

  // The number on the wheels: digits only, a minus wheel for negatives. Subtle shows no leading zeros.
  const abs = String(Math.abs(count));
  const padded = abs.padStart(wheels, "0");

  return (
    <div {...root("tally-counter", { ...base, tone })} data-disabled={disabled || undefined} style={{ ...base.style, "--bk-tc-n": abs.length } as BragStyle}>
      {label ? (
        <label className="bk-tc-label" htmlFor={`${id}-n`}>
          {label}
        </label>
      ) : null}
      <div className="bk-tc-row">
        <span className="bk-tc-plunger" aria-hidden="true" data-press={presses === 0 ? undefined : presses % 2 ? "a" : "b"} />
        <button type="button" className="bk-tc-step bk-tc-minus" aria-label={say.decrease} aria-controls={`${id}-n`} disabled={disabled || count <= lo} onClick={() => go(count - by)}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3.5 8h9" />
          </svg>
        </button>
        <span className="bk-tc-window">
          <span className="bk-tc-wheels" aria-hidden="true">
            {count < 0 ? <span className="bk-tc-sign">−</span> : null}
            {Array.from(padded, (d, i) => (
              <span className="bk-tc-wheel" key={wheels - i} data-lead={i < wheels - abs.length || undefined}>
                <span className="bk-tc-strip" style={{ "--bk-d": Number(d) } as BragStyle}>
                  {NUMERALS.map((x) => (
                    <span key={x}>{x}</span>
                  ))}
                </span>
              </span>
            ))}
          </span>
          <input
            ref={ref}
            id={`${id}-n`}
            className="bk-tc-input"
            type="text"
            inputMode={lo < 0 ? "text" : "numeric"}
            role="spinbutton"
            aria-valuemin={lo}
            aria-valuemax={hi}
            aria-valuenow={count}
            aria-valuetext={unit ? fill(say.status, { value: count, unit }) : undefined}
            aria-label={label ? undefined : unit || say.status.replace(/\{\w+\}/g, "").trim() || "Number"}
            name={name}
            value={text ?? String(count)}
            disabled={disabled}
            required={required}
            autoComplete="off"
            onKeyDown={keys}
            onFocus={(e) => e.currentTarget.select()}
            onChange={(e) => {
              const raw = e.target.value.replace(lo < 0 ? /[^\d-]/g : /\D/g, "");
              setText(raw);
              const n = Number(raw);
              if (raw !== "" && raw !== "-" && Number.isFinite(n) && n >= lo && n <= hi) setCount(n);
            }}
            onBlur={() => {
              if (text !== null) go(text === "" || text === "-" ? count : Number(text));
              onBlur?.();
            }}
          />
        </span>
        <button type="button" className="bk-tc-step bk-tc-plus" aria-label={say.increase} aria-controls={`${id}-n`} disabled={disabled || count >= hi} onClick={() => go(count + by)}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3.5 8h9M8 3.5v9" />
          </svg>
        </button>
        {showReset ? (
          <button type="button" className="bk-tc-reset" disabled={disabled || count === tidy(Math.max(0, lo))} onClick={() => go(Math.max(0, lo))}>
            {say.reset}
          </button>
        ) : null}
      </div>
      {unit ? (
        <span className="bk-tc-unit" aria-hidden="true">
          {unit}
        </span>
      ) : null}
    </div>
  );
});
