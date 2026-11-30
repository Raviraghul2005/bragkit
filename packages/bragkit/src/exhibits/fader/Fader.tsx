"use client";

import { forwardRef, useId } from "react";
import { clamp, root, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";
import { useControlled, type FieldProps } from "../../internal/form";

export interface FaderProps extends BaseProps, ToneProps, FieldProps {
  /** The fader's name, printed on the panel. Default "Volume". */
  label?: string;
  /** With it the fader follows the prop; without it, it keeps its own value. */
  value?: number;
  /** The value at the start when `value` is not given. Default 70. */
  defaultValue?: number;
  /** Called with the new value as it moves. */
  onChange?: (value: number) => void;
  /** Default 0. */
  min?: number;
  /** Default 100. */
  max?: number;
  /** The steps it snaps to. Default 1. */
  step?: number;
  /** How many spaces the scale is printed in. Default 10. */
  marks?: number;
  /** After the number on the readout: "%", " dB". Default "". */
  unit?: string;
  /** How the readout writes the value. Default: the number. */
  format?: (value: number) => string;
}

/**
 * No. 071 · Fader. A slider as a mixing-desk fader: a metal cap in a slot, a printed scale and a
 * small LED readout. It moves with a little weight and snaps to its steps. Underneath is a real
 * range input, so keys, touch, forms and screen readers work as usual.
 *
 * ```tsx
 * <Fader label="Volume" value={volume} onChange={setVolume} unit="%" name="volume" />
 * ```
 */
export const Fader = forwardRef<HTMLInputElement, FaderProps>(function Fader(
  {
    label = "Volume",
    value,
    defaultValue = 70,
    onChange,
    min = 0,
    max = 100,
    step = 1,
    marks = 10,
    unit = "",
    format,
    name,
    disabled,
    required,
    onBlur,
    tone = "plain",
    ...base
  },
  ref,
) {
  const id = useId();
  const lo = Math.min(min, max);
  const hi = Math.max(min, max);
  const [v, setV] = useControlled(value, defaultValue, lo, onChange);
  const n = clamp(v, lo, hi);
  const share = hi === lo ? 0 : (n - lo) / (hi - lo);
  const shown = format ? format(n) : `${n}${unit}`;
  const spaces = Math.round(clamp(marks, 1, 20));

  return (
    <div {...root("fader", { ...base, tone })} data-disabled={disabled || undefined} style={{ ...base.style, "--bk-fd-share": share } as BragStyle}>
      <div className="bk-fd-panel">
        <span className="bk-fd-head">
          <label className="bk-fd-label" htmlFor={`${id}-range`}>
            {label}
          </label>
          <output className="bk-fd-led" htmlFor={`${id}-range`} aria-hidden="true">
            {shown}
          </output>
        </span>
        <span className="bk-fd-track">
          <span className="bk-fd-slot" aria-hidden="true">
            <span className="bk-fd-level" />
          </span>
          <span className="bk-fd-scale" aria-hidden="true">
            {Array.from({ length: spaces + 1 }, (_, i) => (
              <i key={i} data-major={i === 0 || i === spaces || i * 2 === spaces || undefined} />
            ))}
          </span>
          <span className="bk-fd-cap" aria-hidden="true" />
          <input
            ref={ref}
            id={`${id}-range`}
            className="bk-fd-input"
            type="range"
            min={lo}
            max={hi}
            step={step}
            value={n}
            name={name}
            disabled={disabled}
            required={required}
            onBlur={onBlur}
            aria-valuetext={shown}
            onChange={(e) => setV(Number(e.target.value))}
          />
        </span>
        <span className="bk-fd-ends" aria-hidden="true">
          <span>{format ? format(lo) : lo}</span>
          <span>{format ? format(hi) : hi}</span>
        </span>
      </div>
    </div>
  );
});
