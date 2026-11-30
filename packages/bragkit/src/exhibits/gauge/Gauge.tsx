"use client";

import { clamp, fit, root, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";
import { useReveal } from "../../internal/hooks";

export interface GaugeProps extends BaseProps, ToneProps {
  /** Where the needle points. Default 72. */
  value?: number;
  /** The start of the scale. Default 0. */
  min?: number;
  /** The end of the scale. Default 100. */
  max?: number;
  /** What is measured, printed on the face. Default "Uptime". */
  label?: string;
  /** After the number in the readout: "%", "ms", "°C". */
  unit?: string;
  /** How many numbered steps on the scale. Default 5. */
  steps?: number;
  /** From here to the end, the scale is marked in the accent colour: a limit, a goal, a danger zone. */
  mark?: number;
  /** Turns the readout number into text. Default: rounded, with thousands separators. */
  format?: (value: number) => string;
}

const SWEEP = 240;
const START = -120;
const C = 100;

const point = (deg: number, r: number) => {
  const rad = ((deg - 90) * Math.PI) / 180;
  return [C + r * Math.cos(rad), C + r * Math.sin(rad)] as const;
};
const n = (x: number) => Math.round(x * 100) / 100;

/** The SVG arc from one angle to another at radius r. */
function arc(from: number, to: number, r: number): string {
  const [x1, y1] = point(from, r);
  const [x2, y2] = point(to, r);
  return `M${n(x1)} ${n(y1)}A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${n(x2)} ${n(y2)}`;
}

/** Short numbers for the scale: 1500 is "1.5k". */
const scaleText = (v: number) => (Math.abs(v) >= 1e6 ? `${n(v / 1e6)}M` : Math.abs(v) >= 1000 ? `${n(v / 1000)}k` : String(n(v)));

/**
 * No. 057 · Gauge. An analogue dial gauge. The needle swings to the value with a small overshoot,
 * when it comes into view and every time the value changes.
 *
 * ```tsx
 * <Gauge value={72} label="Uptime" unit="%" mark={90} />
 * ```
 */
export function Gauge({
  value = 72,
  min = 0,
  max = 100,
  label = "Uptime",
  unit = "%",
  steps = 5,
  mark,
  format,
  tone = "plain",
  ...base
}: GaugeProps) {
  const [ref, phase] = useReveal<HTMLDivElement>();
  const lo = Math.min(min, max);
  const hi = Math.max(min, max) === lo ? lo + 1 : Math.max(min, max);
  const share = (v: number) => (clamp(v, lo, hi) - lo) / (hi - lo);
  // No number (NaN, Infinity): the needle rests at the start and the readout shows a dash.
  const known = Number.isFinite(value);
  const at = known ? clamp(value, lo, hi) : lo;
  const angle = START + SWEEP * share(at);
  const count = Math.round(clamp(steps, 1, 12));
  const readout = !known ? "–" : format ? format(value) : Math.round(value).toLocaleString("en-US");
  // The label on the face shrinks for a long name, and past 28 letters is shortened (the full one is read out).
  const face = label.length > 28 ? `${label.slice(0, 27).trimEnd()}…` : label;

  const majors = Array.from({ length: count + 1 }, (_, i) => i / count);
  const minors = Array.from({ length: count * 5 + 1 }, (_, i) => i / (count * 5)).filter((_, i) => i % 5 !== 0);

  return (
    <div
      {...root("gauge", { ...base, tone })}
      ref={ref}
      data-phase={phase}
      role="meter"
      aria-label={label}
      aria-valuemin={lo}
      aria-valuemax={hi}
      aria-valuenow={at}
      aria-valuetext={`${readout}${unit ? ` ${unit}` : ""}`}
    >
      <div className="bk-gg-bezel">
        <svg className="bk-gg-face" viewBox="0 0 200 200" aria-hidden="true">
          {mark !== undefined && mark < hi ? (
            <path className="bk-gg-zone" d={arc(START + SWEEP * share(mark), START + SWEEP, 80)} />
          ) : null}
          <path className="bk-gg-rim" d={arc(START, START + SWEEP, 86)} />
          {minors.map((s) => {
            const [x1, y1] = point(START + SWEEP * s, 86);
            const [x2, y2] = point(START + SWEEP * s, 80);
            return <line key={s} className="bk-gg-minor" x1={n(x1)} y1={n(y1)} x2={n(x2)} y2={n(y2)} />;
          })}
          {majors.map((s) => {
            const [x1, y1] = point(START + SWEEP * s, 86);
            const [x2, y2] = point(START + SWEEP * s, 74);
            const [tx, ty] = point(START + SWEEP * s, 61);
            return (
              <g key={s}>
                <line className="bk-gg-major" x1={n(x1)} y1={n(y1)} x2={n(x2)} y2={n(y2)} />
                <text className="bk-gg-num" x={n(tx)} y={n(ty)} dy="0.35em">
                  {scaleText(lo + (hi - lo) * s)}
                </text>
              </g>
            );
          })}
          <text className="bk-gg-label" x={C} y={70} dy="0.35em" style={{ "--bk-gg-fit": fit(face, 16) } as BragStyle}>
            {face}
          </text>
          <g className="bk-gg-needle" style={{ "--bk-gg-a": `${n(angle)}deg` } as BragStyle}>
            <path d="M100 26 L103.4 104 Q100 110 96.6 104 Z" />
          </g>
          <circle className="bk-gg-cap" cx={C} cy={C} r={8.5} />
          <circle className="bk-gg-pin" cx={C} cy={C} r={2.6} />
        </svg>
        <span className="bk-gg-readout" aria-hidden="true">
          {readout}
          {unit ? <small>{unit}</small> : null}
        </span>
      </div>
    </div>
  );
}
