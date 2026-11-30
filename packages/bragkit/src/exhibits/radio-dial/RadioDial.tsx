"use client";

import { forwardRef, useId, useRef, type PointerEvent } from "react";
import { root, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";
import { useControlled, type FieldProps } from "../../internal/form";

export interface RadioStation {
  /** What the form sends. */
  value: string;
  /** Printed on the dial. */
  label: string;
  /** A line under the dial when this station is tuned in. */
  note?: string;
}

const STATIONS: RadioStation[] = [
  { value: "fast", label: "Fast", note: "Quick answers to simple questions" },
  { value: "balanced", label: "Balanced", note: "Good for most everyday tasks" },
  { value: "deep", label: "Deep", note: "Thinks longer about hard problems" },
];

export interface RadioDialProps extends BaseProps, ToneProps, FieldProps {
  /** The stations on the band, left to right. Two to eight. */
  stations?: RadioStation[];
  /** The tuned station's value. With it the dial follows the prop; without it, it keeps its own. */
  value?: string;
  /** The station it starts on when `value` is not given. Default: the first. */
  defaultValue?: string;
  /** Called with the new station's value. */
  onChange?: (value: string) => void;
  /** The dial's name for screen readers, and the small word on the glass. Default "Model". */
  label?: string;
}

/** Where station i of n sits on the band, in percent. */
export function stationAt(i: number, n: number): number {
  return n <= 1 ? 50 : 10 + (80 * i) / (n - 1);
}

/**
 * No. 055 · Radio Dial. A radio tuning dial, for choosing one of a few options such as an AI model.
 * Drag along the glass, click a station or use the arrow keys: the needle slides along the band and
 * the knob turns with it. The stations are real radio buttons, so it works in a plain form.
 *
 * ```tsx
 * <RadioDial label="Model" stations={models} value={model} onChange={setModel} name="model" />
 * ```
 */
export const RadioDial = forwardRef<HTMLInputElement, RadioDialProps>(function RadioDial(
  { stations = STATIONS, value, defaultValue, onChange, name, disabled, required, onBlur, label = "Model", tone = "plain", ...base },
  ref,
) {
  const id = useId();
  const list = stations.slice(0, 8);
  const [tuned, setTuned] = useControlled(value, defaultValue, list[0]?.value ?? "", onChange);
  const index = Math.max(
    0,
    list.findIndex((s) => s.value === tuned),
  );
  const station = list[index];
  const band = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const pos = stationAt(index, list.length);

  // The station nearest the pointer along the band.
  const fromPointer = (e: PointerEvent) => {
    const el = band.current;
    if (!el || disabled) return;
    const r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    let best = 0;
    list.forEach((_, i) => {
      if (Math.abs(stationAt(i, list.length) - x) < Math.abs(stationAt(best, list.length) - x)) best = i;
    });
    if (list[best]) setTuned(list[best].value);
  };

  return (
    <div
      {...root("radio-dial", { ...base, tone })}
      data-disabled={disabled || undefined}
      style={{ ...base.style, "--bk-rd-pos": `${pos}%`, "--bk-rd-turn": `${(pos - 50) * 5.4}deg` } as BragStyle}
    >
      <div className="bk-rd-cabinet">
        <div
          ref={band}
          className="bk-rd-glass"
          role="radiogroup"
          aria-label={label}
          aria-required={required || undefined}
          onPointerDown={(e) => {
            if (disabled) return;
            dragging.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            fromPointer(e);
          }}
          onPointerMove={(e) => dragging.current && fromPointer(e)}
          onPointerUp={() => (dragging.current = false)}
          onPointerCancel={() => (dragging.current = false)}
        >
          <span className="bk-rd-word" aria-hidden="true">
            {label}
          </span>
          <span className="bk-rd-ticks" aria-hidden="true" />
          {list.map((s, i) => (
            <label key={s.value} className="bk-rd-station" style={{ "--bk-rd-at": `${stationAt(i, list.length)}%` } as BragStyle}>
              <input
                ref={ref}
                type="radio"
                name={name ?? id}
                value={s.value}
                checked={i === index}
                disabled={disabled}
                required={required}
                onBlur={onBlur}
                onChange={() => setTuned(s.value)}
              />
              <span>{s.label}</span>
            </label>
          ))}
          <span className="bk-rd-needle" aria-hidden="true" />
        </div>
        <div className="bk-rd-front">
          <span className="bk-rd-note" aria-live="polite">
            {station?.note ?? ""}
          </span>
          <span className="bk-rd-knob" aria-hidden="true">
            <span />
          </span>
        </div>
      </div>
    </div>
  );
});
