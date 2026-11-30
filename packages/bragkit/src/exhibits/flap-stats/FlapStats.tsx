"use client";

import { useState } from "react";
import { root, type BaseProps, type ToneProps } from "../../internal/base";
import { Flap } from "../../internal/Flap";
import { useIsoLayoutEffect, useReveal } from "../../internal/hooks";

export interface FlapStat {
  label: string;
  /** A number is written with thousands separators; a string is shown as it is ("99.9%"). */
  value: number | string;
}

const STATS: FlapStat[] = [
  { label: "Orders shipped", value: 12480 },
  { label: "Uptime", value: "99.98%" },
  { label: "Countries", value: 42 },
];

export interface FlapStatsProps extends BaseProps, ToneProps {
  stats?: FlapStat[];
  /** Over the board. */
  title?: string;
  /** How numbers are written. Default "en-US" (12,480). */
  locale?: string;
}

const DIGITS = "0123456789";

/** A figure as the board writes it. */
export function figure(value: number | string, locale = "en-US"): string {
  return typeof value === "number" ? (Number.isFinite(value) ? value.toLocaleString(locale) : "–") : String(value);
}

/**
 * No. 059 · Flap Stats. A split-flap board of figures, for the numbers on a landing page or a
 * dashboard. When it comes into view every figure rattles through the digits and lands on its
 * value, one column after another; when a value changes later, the cells that differ flip.
 *
 * ```tsx
 * <FlapStats stats={[{ label: "Users", value: users }, { label: "Uptime", value: "99.9%" }]} />
 * ```
 */
export function FlapStats({ stats = STATS, title, locale = "en-US", tone = "plain", ...base }: FlapStatsProps) {
  const [ref, phase] = useReveal<HTMLDivElement>();
  const finals = stats.map((s) => figure(s.value, locale));
  // While it runs, the board shows scrambled digits that settle column by column.
  const [tick, setTick] = useState(-1);
  const longest = Math.max(1, ...finals.map((f) => f.length));
  const settleAt = longest + 10;

  useIsoLayoutEffect(() => {
    if (phase !== "run") return;
    let n = 0;
    setTick(0);
    const timer = window.setInterval(() => {
      n += 1;
      setTick(n);
      if (n >= settleAt) window.clearInterval(timer);
    }, 70);
    return () => window.clearInterval(timer);
  }, [phase, settleAt]);

  const shown = (text: string, row: number) =>
    tick < 0 || tick >= settleAt
      ? text
      : [...text]
          .map((ch, i) => {
            const stopAt = 6 + i + row;
            if (tick >= stopAt || !/\d/.test(ch)) return ch;
            return DIGITS[(tick * 7 + i * 3 + row) % 10];
          })
          .join("");

  return (
    <div {...root("flap-stats", { ...base, tone })} ref={ref}>
      {title ? <span className="bk-fl-title">{title}</span> : null}
      <dl className="bk-fl-board">
        {stats.map((s, row) => (
          <div key={s.label + row} className="bk-fl-row">
            <dt className="bk-fl-label">{s.label}</dt>
            <dd className="bk-fl-value">
              <span className="bk-sr">{finals[row]}</span>
              <span className="bk-fl-cells">
                {[...shown(finals[row], row)].map((ch, i) => (
                  <Flap key={i} char={ch} />
                ))}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
