"use client";

import { useEffect, useRef, useState } from "react";
import { fit, root, words, type BaseProps, type ToneProps, type BragStyle } from "../../internal/base";
import { Flap } from "../../internal/Flap";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface CountdownClockLabels {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  /** Shown when the moment has come. */
  done: string;
}

const LABELS: CountdownClockLabels = { days: "Days", hours: "Hours", minutes: "Min", seconds: "Sec", done: "It has started" };

export interface CountdownClockProps extends BaseProps, ToneProps {
  /** The moment it counts down to: a date, a timestamp, or text such as "2027-04-12T18:30:00Z". */
  to?: Date | number | string;
  /** A small heading on the board: "Doors open in". */
  caption?: string;
  /** Show the seconds. Default `true`. */
  seconds?: boolean;
  /** Called once when it reaches zero. */
  onComplete?: () => void;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<CountdownClockLabels>;
}

/** Days, hours, minutes and seconds left until `to`, never below zero. */
export function timeLeft(to: number, now: number): { d: number; h: number; m: number; s: number; done: boolean } {
  const ms = Math.max(0, to - now);
  const total = Math.floor(ms / 1000);
  return { d: Math.floor(total / 86400), h: Math.floor(total / 3600) % 24, m: Math.floor(total / 60) % 60, s: total % 60, done: ms === 0 };
}

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * No. 029 · Countdown Clock. A split-flap clock counting down. The digits flip every second.
 *
 * ```tsx
 * <CountdownClock to="2027-04-12T18:30:00Z" caption="Doors open in" />
 * ```
 */
export function CountdownClock({ to, caption = "Starts in", seconds = true, onComplete, tone = "plain", labels, ...base }: CountdownClockProps) {
  const say = words(LABELS, labels);
  const target = to === undefined ? NaN : new Date(to).getTime();
  // Null on the server and the first render: the visitor's clock is unknown there, so the board
  // shows dashes of the same size until it mounts.
  const [now, setNow] = useState<number | null>(null);
  const fired = useRef(false);
  const done = useRef(onComplete);
  done.current = onComplete;

  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      const n = Date.now();
      setNow(n);
      // Once the moment has passed nothing changes, so the clock stops.
      if (Number.isFinite(target) && n >= target) return;
      t = setTimeout(tick, 1000 - (n % 1000) + 10);
    };
    tick();
    return () => clearTimeout(t);
  }, [target]);
  // A new moment can be reached again.
  useEffect(() => {
    fired.current = false;
  }, [target]);

  const left = now === null || !Number.isFinite(target) ? null : timeLeft(target, now);
  useEffect(() => {
    if (left?.done && !fired.current) {
      fired.current = true;
      done.current?.();
    }
  }, [left?.done]);

  const groups: Array<[string, string]> = [
    [left ? pad(left.d) : "--", say.days],
    [left ? pad(left.h) : "--", say.hours],
    [left ? pad(left.m) : "--", say.minutes],
  ];
  if (seconds) groups.push([left ? pad(left.s) : "--", say.seconds]);

  const spoken = left
    ? left.done
      ? say.done
      : `${left.d} ${say.days}, ${left.h} ${say.hours}, ${left.m} ${say.minutes}`
    : "";

  return (
    <div {...root("countdown-clock", { ...base, tone })} data-done={left?.done || undefined} role="timer" aria-label={caption}>
      <div className="bk-cd-board">
        <div className="bk-cd-head">
          <span className="bk-cd-lamp" aria-hidden="true" />
          <span>{left?.done ? say.done : caption}</span>
        </div>
        <div className="bk-cd-groups" aria-hidden="true" style={{ "--bk-cd-fit": fit(groups.map(([d]) => d).join(""), 8) } as BragStyle}>
          {groups.map(([digits, unit], i) => (
            <div className="bk-cd-group" key={i}>
              {i > 0 ? <span className="bk-cd-sep" /> : null}
              <span className="bk-cd-digits">
                {Array.from(digits, (c, j) => (
                  <Flap key={j} char={c} />
                ))}
              </span>
              <span className="bk-cd-unit">{unit}</span>
            </div>
          ))}
        </div>
        {/* Read once a minute at most, not every second. */}
        <span className="bk-sr" aria-live="off">
          {spoken}
        </span>
      </div>
    </div>
  );
}
