"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { clamp, root, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";

export interface RatingKnobProps extends BaseProps, ToneProps {
  /** The chosen step, from 1 to max. The knob also keeps its own value. Default 4. */
  value?: number;
  /** How many steps. Default 5, from 2 to 10. */
  max?: number;
  /** A word for each step, shown under the knob and read by screen readers. */
  options?: string[];
  /** The question over the knob. Default "How was it?". */
  caption?: string;
  /** Called with the new step when it changes. */
  onChange?: (value: number) => void;
}

const DEFAULT_OPTIONS = ["Poor", "Fair", "Good", "Great", "Excellent"];
/** The knob turns through 270 degrees, from -135 to 135. */
const SWEEP = 270;
const START = -135;

/** The angle of step v (1 to max) on the dial. */
export function stepAngle(v: number, max: number): number {
  return START + (SWEEP * (v - 1)) / Math.max(1, max - 1);
}

/**
 * No. 046 · Rating Knob. A rotary knob with numbered steps. Drag it round or use the arrow keys and
 * it clicks into each step.
 *
 * ```tsx
 * <RatingKnob caption="How was your order?" value={rating} onChange={setRating} />
 * ```
 */
export function RatingKnob({
  value = 4,
  max = 5,
  options = DEFAULT_OPTIONS,
  caption = "How was it?",
  onChange,
  tone = "plain",
  ...base
}: RatingKnobProps) {
  const steps = Math.round(clamp(max, 2, 10));
  const [v, setV] = useState(() => Math.round(clamp(value, 1, steps)));
  useEffect(() => setV(Math.round(clamp(value, 1, steps))), [value, steps]);
  const knob = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const set = (next: number) => {
    const n = Math.round(clamp(next, 1, steps));
    if (n === v) return;
    setV(n);
    onChange?.(n);
  };

  // The step nearest to where the pointer is, measured round the knob's centre.
  const fromPointer = (e: PointerEvent) => {
    const el = knob.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const deg = (Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2))) * 180) / Math.PI;
    const share = (clamp(deg, START, START + SWEEP) - START) / SWEEP;
    set(1 + Math.round(share * (steps - 1)));
  };

  const onKey = (e: KeyboardEvent) => {
    const map: Record<string, number> = { ArrowRight: v + 1, ArrowUp: v + 1, ArrowLeft: v - 1, ArrowDown: v - 1, Home: 1, End: steps };
    if (e.key in map) {
      e.preventDefault();
      set(map[e.key]);
    }
  };

  const word = options[v - 1] ?? String(v);

  return (
    <div {...root("rating-knob", { ...base, tone })}>
      <span className="bk-rk-caption" id={base.id ? `${base.id}-q` : undefined}>
        {caption}
      </span>
      <div className="bk-rk-plate">
        <ol className="bk-rk-scale" aria-hidden="true">
          {Array.from({ length: steps }, (_, i) => (
            <li key={i} data-on={i + 1 <= v || undefined} style={{ "--bk-rk-a": `${stepAngle(i + 1, steps)}deg` } as BragStyle}>
              <button type="button" tabIndex={-1} onClick={() => set(i + 1)}>
                {i + 1}
              </button>
            </li>
          ))}
        </ol>
        <div
          ref={knob}
          className="bk-rk-knob"
          role="slider"
          tabIndex={0}
          aria-label={caption}
          aria-valuemin={1}
          aria-valuemax={steps}
          aria-valuenow={v}
          aria-valuetext={`${v}: ${word}`}
          onKeyDown={onKey}
          onPointerDown={(e) => {
            dragging.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            fromPointer(e);
          }}
          onPointerMove={(e) => dragging.current && fromPointer(e)}
          onPointerUp={() => (dragging.current = false)}
          onPointerCancel={() => (dragging.current = false)}
          style={{ "--bk-rk-turn": `${stepAngle(v, steps)}deg` } as BragStyle}
        >
          <span className="bk-rk-cap" />
          <span className="bk-rk-mark" />
        </div>
      </div>
      <span className="bk-rk-word" aria-hidden="true">
        {word}
      </span>
    </div>
  );
}
