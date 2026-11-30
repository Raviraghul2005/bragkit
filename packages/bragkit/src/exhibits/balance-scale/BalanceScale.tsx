"use client";

import { root, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";
import { useReveal } from "../../internal/hooks";

export interface BalanceSide {
  label: string;
  value: number;
  /** As you want the value written ("2.4 s", "$120"). Default: the number. */
  display?: string;
}

export interface BalanceScaleProps extends BaseProps, ToneProps {
  left?: BalanceSide;
  right?: BalanceSide;
  /** Over the scale. */
  title?: string;
  /** The steepest the beam tips, in degrees. Default 14. */
  maxTilt?: number;
}

/** The beam's angle: positive tips the right side down. */
export function tilt(left: number, right: number, max = 14): number {
  const l = Number.isFinite(left) ? Math.max(0, left) : 0;
  const r = Number.isFinite(right) ? Math.max(0, right) : 0;
  if (l + r === 0) return 0;
  return Math.round(((r - l) / (r + l)) * max * 100) / 100;
}

/** How many weights to stack in a pan: one to six, by share of the total. */
function weights(value: number, total: number): number {
  if (!Number.isFinite(value) || value <= 0 || total <= 0) return 0;
  return Math.max(1, Math.round((value / total) * 6));
}

/**
 * No. 060 · Balance Scale. A balance with two pans, for comparing two numbers: us and them, before
 * and after, this plan and that one. The beam tips toward the heavier side and settles.
 *
 * ```tsx
 * <BalanceScale left={{ label: "Before", value: 4.2, display: "4.2 s" }} right={{ label: "After", value: 0.9, display: "0.9 s" }} />
 * ```
 */
export function BalanceScale({
  left = { label: "Others", value: 38 },
  right = { label: "Us", value: 62 },
  title,
  maxTilt = 14,
  tone = "plain",
  ...base
}: BalanceScaleProps) {
  const [ref, phase] = useReveal<HTMLDivElement>();
  const angle = tilt(left.value, right.value, maxTilt);
  const total = Math.max(0, left.value || 0) + Math.max(0, right.value || 0);
  const heavier = angle > 0 ? "right" : angle < 0 ? "left" : "";
  const side = (s: BalanceSide, which: "left" | "right") => (
    <span className="bk-bl-pan" data-side={which} data-heavier={heavier === which || undefined}>
      <span className="bk-bl-cords" aria-hidden="true" />
      <span className="bk-bl-dish" aria-hidden="true">
        {Array.from({ length: weights(s.value, total) }, (_, i) => (
          <i key={i} />
        ))}
      </span>
    </span>
  );

  return (
    <div {...root("balance-scale", { ...base, tone })} ref={ref} data-phase={phase} style={{ ...base.style, "--bk-bl-tilt": `${angle}deg` } as BragStyle}>
      {title ? <span className="bk-bl-title">{title}</span> : null}
      <div className="bk-bl-stage" aria-hidden="true">
        <span className="bk-bl-post" />
        <span className="bk-bl-beam">
          {side(left, "left")}
          {side(right, "right")}
          <span className="bk-bl-pivot" />
        </span>
        <span className="bk-bl-base" />
      </div>
      <dl className="bk-bl-read">
        {[left, right].map((s, i) => (
          <div key={i} data-heavier={heavier === (i ? "right" : "left") || undefined}>
            <dt>{s.label}</dt>
            <dd>{s.display ?? (Number.isFinite(s.value) ? s.value.toLocaleString("en-US") : "–")}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
