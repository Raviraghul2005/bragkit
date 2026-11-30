"use client";

import { forwardRef, useId, useState } from "react";
import { root, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";
import { useControlled, type FieldProps } from "../../internal/form";

export interface GearOption {
  /** What the form sends. */
  value: string;
  /** Printed by the gate. Keep it short. */
  label: string;
}

const OPTIONS: GearOption[] = [
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" },
];

export interface GearShiftProps extends BaseProps, ToneProps, FieldProps {
  /** Two to four positions, left to right. */
  options?: GearOption[];
  /** The chosen value. With it the lever follows the prop; without it, it keeps its own. */
  value?: string;
  /** The value at the start when `value` is not given. Default: the first. */
  defaultValue?: string;
  /** Called with the new value. */
  onChange?: (value: string) => void;
  /** The group's name for screen readers. Default "Billing". */
  label?: string;
}

/** How far the lever leans for position i of n, in degrees. */
export function leverAngle(i: number, n: number): number {
  if (n <= 1) return 0;
  const spread = n === 2 ? 30 : 40;
  return Math.round((-spread + (2 * spread * i) / (n - 1)) * 100) / 100;
}

const PIVOT = { x: 8, y: 8.8 };
const RAD = Math.PI / 180;

/**
 * No. 073 · Gear Shift. A choice between two to four options (a segmented control) as a gear lever
 * in a gate: choose one and the lever throws across with a clunk. The positions are real radio
 * buttons, so arrow keys work and a plain form sends the value.
 *
 * ```tsx
 * <GearShift options={[{ value: "monthly", label: "Monthly" }, { value: "yearly", label: "Yearly" }]} onChange={setPeriod} />
 * ```
 */
export const GearShift = forwardRef<HTMLInputElement, GearShiftProps>(function GearShift(
  { options = OPTIONS, value, defaultValue, onChange, label = "Billing", name, disabled, required, onBlur, tone = "plain", ...base },
  ref,
) {
  const id = useId();
  const list = options.slice(0, 4);
  const [chosen, setChosen] = useControlled(value, defaultValue, list[0]?.value ?? "", onChange);
  const [throws, setThrows] = useState(0);
  const index = Math.max(
    0,
    list.findIndex((o) => o.value === chosen),
  );
  const n = list.length;
  const ends = [leverAngle(0, n), leverAngle(n - 1, n)];
  const point = (deg: number, r: number) => ({ x: PIVOT.x + Math.sin(deg * RAD) * r, y: PIVOT.y - Math.cos(deg * RAD) * r });
  const a = point(ends[0], 6);
  const b = point(ends[1], 6);

  return (
    <div
      {...root("gear-shift", { ...base, tone })}
      data-disabled={disabled || undefined}
      style={{ ...base.style, "--bk-gs-turn": `${leverAngle(index, n)}deg` } as BragStyle}
    >
      <svg className="bk-gs-gate" viewBox="0 0 16 9.6" aria-hidden="true">
        <path d={`M${a.x} ${a.y}A6 6 0 0 1 ${b.x} ${b.y}`} />
        {list.map((_, i) => {
          const p = point(leverAngle(i, n), 6);
          return <circle key={i} cx={p.x} cy={p.y} r="0.36" />;
        })}
      </svg>
      <div className="bk-gs-positions" role="radiogroup" aria-label={label} aria-required={required || undefined}>
        {list.map((o, i) => {
          const p = point(leverAngle(i, n), 8.5);
          return (
            <label key={o.value} className="bk-gs-pos" data-on={i === index || undefined} style={{ left: `${p.x}em`, top: `${p.y}em` } as BragStyle}>
              <input
                ref={ref}
                type="radio"
                name={name ?? id}
                value={o.value}
                checked={i === index}
                disabled={disabled}
                required={required}
                onBlur={onBlur}
                onChange={() => {
                  setThrows((t) => t + 1);
                  setChosen(o.value);
                }}
              />
              <span>{o.label}</span>
            </label>
          );
        })}
      </div>
      <span className="bk-gs-lever" aria-hidden="true">
        <span key={throws} className="bk-gs-knob" data-clunk={throws > 0 || undefined} />
      </span>
      <span className="bk-gs-boot" aria-hidden="true" />
    </div>
  );
});
