"use client";

import { useEffect, useState } from "react";
import { clamp, fill, root, words, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface TallyCounterLabels {
  add: string;
  reset: string;
  /** For screen readers. `{value}` and `{label}` are filled in. */
  status: string;
}

const LABELS: TallyCounterLabels = { add: "Count one more", reset: "Reset to zero", status: "{value} {label}" };

export interface TallyCounterProps extends BaseProps, ToneProps {
  /** The number on the wheels. The counter also keeps its own count. Default 0. */
  value?: number;
  /** Called with the new number after a press or a reset. */
  onChange?: (value: number) => void;
  /** What is being counted, printed under the counter. Default "people". */
  label?: string;
  /** How many wheels. The count goes back to 0 after the last number they can show. Default 4. */
  digits?: number;
  /** Hide the reset knob. Default `false`. */
  noReset?: boolean;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<TallyCounterLabels>;
}

const NUMERALS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/**
 * No. 058 · Tally Counter. A hand-held clicker. Press the plunger and the wheels advance by one.
 *
 * ```tsx
 * <TallyCounter value={count} onChange={setCount} label="at the door" />
 * ```
 */
export function TallyCounter({
  value = 0,
  onChange,
  label = "people",
  digits = 4,
  noReset = false,
  tone = "plain",
  labels,
  ...base
}: TallyCounterProps) {
  const say = words(LABELS, labels);
  const wheels = Math.round(clamp(digits, 1, 6));
  const top = 10 ** wheels;
  const tidy = (v: number) => (((Math.floor(Number.isFinite(v) ? v : 0) % top) + top) % top);
  const [count, setCount] = useState(() => tidy(value));
  // Counts the presses and resets, so each one replays its little animation.
  const [press, setPress] = useState(0);
  const [resets, setResets] = useState(0);
  useEffect(() => setCount(tidy(value)), [value, top]);

  const set = (next: number) => {
    setCount(next);
    onChange?.(next);
  };

  const shown = String(count).padStart(wheels, "0");

  return (
    <div {...root("tally-counter", { ...base, tone })}>
      <div className="bk-tc-body">
        <button
          type="button"
          className="bk-tc-plunger"
          aria-label={say.add}
          data-press={press % 2 ? "a" : press ? "b" : undefined}
          onClick={() => {
            setPress((p) => p + 1);
            set(tidy(count + 1));
          }}
        />
        <div className="bk-tc-case">
          <div className="bk-tc-window" aria-hidden="true">
            {Array.from(shown, (d, i) => (
              <span className="bk-tc-wheel" key={i}>
                <span className="bk-tc-strip" style={{ "--bk-d": Number(d) } as BragStyle}>
                  {NUMERALS.map((x) => (
                    <span key={x}>{x}</span>
                  ))}
                </span>
              </span>
            ))}
          </div>
          {noReset ? null : (
            <button
              type="button"
              className="bk-tc-reset"
              aria-label={say.reset}
              data-turn={resets % 2 ? "a" : resets ? "b" : undefined}
              onClick={() => {
                setResets((r) => r + 1);
                set(0);
              }}
            />
          )}
        </div>
        <span className="bk-tc-ring" aria-hidden="true" />
      </div>
      <span className="bk-label bk-tc-label" aria-live="polite">
        <span className="bk-sr">{fill(say.status, { value: count, label })}</span>
        <span aria-hidden="true">{label}</span>
      </span>
    </div>
  );
}
