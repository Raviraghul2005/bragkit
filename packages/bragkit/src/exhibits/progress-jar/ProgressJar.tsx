"use client";

import { useEffect, useRef, useState } from "react";
import { clamp, fill, root, words, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";
import { useReveal } from "../../internal/hooks";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface ProgressJarLabels {
  /** `{value}` and `{goal}` are filled in. */
  count: string;
}

const LABELS: ProgressJarLabels = { count: "{value} of {goal}" };

export interface ProgressJarProps extends BaseProps, ToneProps {
  /** How many so far. Default 18. */
  value?: number;
  /** How many make a full jar. Default 30. */
  goal?: number;
  /** What is being collected, on the jar's label. Default "Lessons". */
  label?: string;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<ProgressJarLabels>;
}

/** The most marbles the jar holds. Bigger goals are shown in proportion. */
const CAPACITY = 36;
const PER_ROW = 6;

/** How many marbles to draw for a value and a goal. */
export function marbleCount(value: number, goal: number): number {
  const g = Math.max(1, goal);
  const share = clamp(value, 0, g) / g;
  return Math.round(share * Math.min(g, CAPACITY));
}

/**
 * No. 025 · Progress Jar. A glass jar filling with marbles toward a goal. New marbles drop in and
 * settle when the number goes up.
 *
 * ```tsx
 * <ProgressJar value={18} goal={30} label="Lessons" />
 * ```
 */
export function ProgressJar({ value = 18, goal = 30, label = "Lessons", tone = "plain", labels, ...base }: ProgressJarProps) {
  const say = words(LABELS, labels);
  const [ref, phase] = useReveal<HTMLDivElement>();
  // A goal of zero or no number cannot be filled: 1 stands in. No number counts as nothing yet.
  const g = Number.isFinite(goal) && goal > 0 ? Math.round(goal) : 1;
  const v = Number.isFinite(value) ? value : 0;
  const count = marbleCount(v, g);
  // Marbles from this index on are dropping in. Null: none are (the server, and at rest).
  const [from, setFrom] = useState<number | null>(null);
  const prev = useRef(count);
  useEffect(() => {
    if (phase === "run") setFrom(0);
  }, [phase]);
  useEffect(() => {
    if (count > prev.current) setFrom(prev.current);
    prev.current = count;
  }, [count]);

  const shown = clamp(Math.round(v), 0, Number.MAX_SAFE_INTEGER);

  return (
    <div
      {...root("progress-jar", { ...base, tone })}
      ref={ref}
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={g}
      aria-valuenow={clamp(v, 0, g)}
      aria-valuetext={fill(say.count, { value: shown, goal: g })}
    >
      <span className="bk-pj-lid" aria-hidden="true" />
      <div className="bk-pj-glass" aria-hidden="true">
        <div className="bk-pj-marbles">
          {Array.from({ length: count }, (_, i) => {
            const row = Math.floor(i / PER_ROW);
            const col = i % PER_ROW;
            const dropping = from !== null && i >= from;
            return (
              <span
                key={i}
                className="bk-pj-marble"
                data-shade={(i * 7 + row) % 3}
                data-new={dropping || undefined}
                style={
                  {
                    "--bk-pj-x": col + (row % 2 ? 0.5 : 0),
                    "--bk-pj-y": row,
                    "--bk-pj-d": dropping ? (i - (from ?? 0)) * (from === 0 ? 35 : 110) : 0,
                  } as BragStyle
                }
              />
            );
          })}
        </div>
        <span className="bk-pj-shine" />
        <span className="bk-pj-label">
          <span className="bk-pj-what">{label}</span>
          <span className="bk-pj-count">{fill(say.count, { value: shown, goal: g })}</span>
        </span>
      </div>
    </div>
  );
}
