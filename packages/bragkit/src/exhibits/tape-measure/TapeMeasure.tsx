"use client";

import { clamp, root, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";
import { useReveal } from "../../internal/hooks";

export interface TapeMeasureProps extends BaseProps, ToneProps {
  /** How far along, from 0 to max. Default 64. */
  value?: number;
  /** Default 100. */
  max?: number;
  /** What is being measured, over the tape and for screen readers. Default "Progress". */
  label?: string;
  /** How the value is written. Default: a percentage. */
  format?: (value: number, max: number) => string;
}

/**
 * No. 078 · Tape Measure. A progress bar as a steel tape measure: the tape pulls out of its case to
 * the value, with the scale printed on it. At the end the lock clicks on.
 *
 * ```tsx
 * <TapeMeasure label="Uploading" value={sent} max={total} />
 * ```
 */
export function TapeMeasure({ value = 64, max = 100, label = "Progress", format, tone = "plain", ...base }: TapeMeasureProps) {
  const [ref, phase] = useReveal<HTMLDivElement>();
  const top = max > 0 ? max : 100;
  const v = Number.isFinite(value) ? clamp(value, 0, top) : 0;
  const share = v / top;
  const done = share >= 1;
  const text = format ? format(v, top) : `${Math.round(share * 100)}%`;

  return (
    <div
      {...root("tape-measure", { ...base, tone })}
      ref={ref}
      data-phase={phase}
      data-done={done || undefined}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={top}
      aria-valuenow={v}
      aria-valuetext={text}
      style={{ ...base.style, "--bk-tm-share": share } as BragStyle}
    >
      <span className="bk-tm-head" aria-hidden="true">
        <span>{label}</span>
        <b>{text}</b>
      </span>
      <span className="bk-tm-rig" aria-hidden="true">
        <span className="bk-tm-case">
          <span className="bk-tm-lock" />
          <span className="bk-tm-hub" />
        </span>
        <span className="bk-tm-run">
          <span className="bk-tm-tape">
            <span className="bk-tm-scale">
              {Array.from({ length: 9 }, (_, i) => (
                <i key={i} style={{ left: `${(i + 1) * 10}%` }}>
                  {(i + 1) * 10}
                </i>
              ))}
            </span>
          </span>
          <span className="bk-tm-hook" />
        </span>
      </span>
    </div>
  );
}
