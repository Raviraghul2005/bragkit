"use client";

import { forwardRef, useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { root, words, type BaseProps, type ToneProps } from "../../internal/base";
import { useMounted } from "../../internal/hooks";
import { useControlled, type FieldProps } from "../../internal/form";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface WallCalendarLabels {
  previous: string;
  next: string;
}

const LABELS: WallCalendarLabels = { previous: "Previous month", next: "Next month" };

export interface WallCalendarProps extends BaseProps, ToneProps, FieldProps {
  /** The chosen day, "2026-06-12". With it the calendar follows the prop; without it, it keeps its own. */
  value?: string;
  defaultValue?: string;
  /** Called with the chosen day as "YYYY-MM-DD". */
  onChange?: (value: string) => void;
  /** The earliest day that can be chosen. */
  min?: string;
  /** The latest day that can be chosen. */
  max?: string;
  /** The month shown first when nothing is chosen, "2026-06". Default: this month (in the browser). */
  month?: string;
  /** Names of months and days come from this. Default "en-GB". */
  locale?: string;
  /** 1 starts weeks on Monday, 0 on Sunday. Default 1. */
  weekStartsOn?: 0 | 1;
  /** The calendar's name for screen readers. Default "Choose a date". */
  label?: string;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<WallCalendarLabels>;
}

const pad = (n: number) => String(n).padStart(2, "0");
/** A day as "YYYY-MM-DD". */
export function iso(y: number, m: number, d: number): string {
  const t = new Date(y, m, d);
  return `${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}`;
}
/** "2026-06-12" as [2026, 5, 12] (month from 0), or null. */
export function parse(s: string | undefined): [number, number, number] | null {
  const m = /^(\d{4})-(\d{2})(?:-(\d{2}))?/.exec(s ?? "");
  return m ? [Number(m[1]), Number(m[2]) - 1, Number(m[3] ?? 1)] : null;
}

/** The 42 days shown for a month, starting on the week's first day. */
export function monthGrid(y: number, m: number, weekStartsOn: 0 | 1 = 1): string[] {
  const first = new Date(y, m, 1).getDay();
  const lead = (first - weekStartsOn + 7) % 7;
  return Array.from({ length: 42 }, (_, i) => iso(y, m, 1 - lead + i));
}

/**
 * No. 084 · Wall Calendar. A date picker as a wall calendar on a nail: the chosen day gets a
 * marker circle drawn round it, and changing month flips the page over the rings.
 *
 * A grid of real buttons: arrow keys move a day or a week, Page Up and Down a month, Home and End
 * to the week's ends, Enter or Space chooses. A hidden input sends the day under name.
 *
 * ```tsx
 * <WallCalendar value={date} onChange={setDate} min="2026-01-01" name="date" />
 * ```
 */
export const WallCalendar = forwardRef<HTMLDivElement, WallCalendarProps>(function WallCalendar(
  {
    value,
    defaultValue,
    onChange,
    min,
    max,
    month,
    locale = "en-GB",
    weekStartsOn = 1,
    label = "Choose a date",
    name,
    disabled,
    required,
    onBlur,
    tone = "plain",
    labels,
    ...base
  },
  ref,
) {
  const say = words(LABELS, labels);
  const id = useId();
  const mounted = useMounted();
  const [chosen, setChosen] = useControlled(value, defaultValue, "", onChange);
  const start = parse(chosen) ?? parse(month);
  const [view, setView] = useState<[number, number] | null>(start ? [start[0], start[1]] : null);
  const [focus, setFocus] = useState<string>(chosen);
  const [flip, setFlip] = useState<0 | 1 | -1>(0);
  const grid = useRef<HTMLDivElement>(null);
  const wantFocus = useRef(false);

  // Without a chosen day or month, show this month, once the browser knows the date.
  useEffect(() => {
    if (!view) {
      const now = new Date();
      setView([now.getFullYear(), now.getMonth()]);
    }
  }, [view]);
  // Follow a chosen day that changes from outside.
  useEffect(() => {
    const p = parse(chosen);
    if (p && view && (p[0] !== view[0] || p[1] !== view[1])) setView([p[0], p[1]]);
  }, [chosen]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!wantFocus.current) return;
    wantFocus.current = false;
    grid.current?.querySelector<HTMLButtonElement>(`[data-day="${focus}"]`)?.focus();
  });

  const today = mounted
    ? (() => {
        const t = new Date();
        return iso(t.getFullYear(), t.getMonth(), t.getDate());
      })()
    : "";
  const allowed = (d: string) => (!min || d >= min) && (!max || d <= max);

  const go = (step: -1 | 1) => {
    if (!view) return;
    setFlip(step);
    const t = new Date(view[0], view[1] + step, 1);
    setView([t.getFullYear(), t.getMonth()]);
  };

  const moveTo = (d: string) => {
    const p = parse(d)!;
    if (view && (p[0] !== view[0] || p[1] !== view[1])) {
      setFlip(p[0] * 12 + p[1] > view[0] * 12 + view[1] ? 1 : -1);
      setView([p[0], p[1]]);
    }
    setFocus(d);
    wantFocus.current = true;
  };

  const onKey = (e: KeyboardEvent) => {
    // The day with focus right now, read from the page so it is never a render behind.
    const here = (e.target as HTMLElement).dataset?.day;
    const p = parse(here || focus || chosen || (view ? iso(view[0], view[1], 1) : ""));
    if (!p) return;
    const [y, m, d] = p;
    const dow = (new Date(y, m, d).getDay() - weekStartsOn + 7) % 7;
    const map: Record<string, () => string> = {
      ArrowLeft: () => iso(y, m, d - 1),
      ArrowRight: () => iso(y, m, d + 1),
      ArrowUp: () => iso(y, m, d - 7),
      ArrowDown: () => iso(y, m, d + 7),
      PageUp: () => iso(y, m - 1, Math.min(d, new Date(y, m, 0).getDate())),
      PageDown: () => iso(y, m + 1, Math.min(d, new Date(y, m + 2, 0).getDate())),
      Home: () => iso(y, m, d - dow),
      End: () => iso(y, m, d + 6 - dow),
    };
    if (map[e.key]) {
      e.preventDefault();
      moveTo(map[e.key]());
    }
  };

  const days = view ? monthGrid(view[0], view[1], weekStartsOn) : Array.from({ length: 42 }, (_, i) => `blank-${i}`);
  const inMonth = (d: string) => (view ? d.startsWith(`${view[0]}-${pad(view[1] + 1)}`) : false);
  const tabbable = focus && inMonth(focus) ? focus : chosen && inMonth(chosen) ? chosen : days.find((d) => inMonth(d) && allowed(d));
  const title = view ? new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(new Date(view[0], view[1], 1)) : " ";
  const weekdays = Array.from({ length: 7 }, (_, i) =>
    new Intl.DateTimeFormat(locale, { weekday: "short" }).format(new Date(2024, 0, 1 + ((i + weekStartsOn + 6) % 7))),
  );
  const longDay = new Intl.DateTimeFormat(locale, { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  return (
    <div {...root("wall-calendar", { ...base, tone })} ref={ref} data-disabled={disabled || undefined} role="group" aria-label={label}>
      <span className="bk-wc-nail" aria-hidden="true" />
      <span className="bk-wc-rings" aria-hidden="true" />
      <div className="bk-wc-page">
        <div className="bk-wc-head">
          <button type="button" className="bk-wc-arrow" aria-label={say.previous} onClick={() => go(-1)} disabled={disabled || !view}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M10 3 5 8l5 5" />
            </svg>
          </button>
          <span className="bk-wc-month" aria-live="polite" id={`${id}-month`}>
            {title}
          </span>
          <button type="button" className="bk-wc-arrow" aria-label={say.next} onClick={() => go(1)} disabled={disabled || !view}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M6 3l5 5-5 5" />
            </svg>
          </button>
        </div>
        <div key={view ? view.join("-") : "blank"} className="bk-wc-sheet" data-flip={flip || undefined}>
          <div className="bk-wc-week" aria-hidden="true">
            {weekdays.map((w) => (
              <span key={w}>{w}</span>
            ))}
          </div>
          <div ref={grid} className="bk-wc-grid" role="grid" aria-labelledby={`${id}-month`} onKeyDown={onKey} onBlur={onBlur}>
            {Array.from({ length: 6 }, (_, r) => (
              <div key={r} role="row" className="bk-wc-row">
                {days.slice(r * 7, r * 7 + 7).map((d) => {
                  const out = !view || !inMonth(d);
                  if (out) return <span key={d} role="gridcell" className="bk-wc-off" />;
                  const p = parse(d)!;
                  const ok = allowed(d) && !disabled;
                  const isChosen = d === chosen;
                  return (
                    <span key={d} role="gridcell" aria-selected={isChosen}>
                      <button
                        type="button"
                        className="bk-wc-day"
                        data-day={d}
                        data-today={d === today || undefined}
                        data-chosen={isChosen || undefined}
                        tabIndex={d === tabbable ? 0 : -1}
                        disabled={!ok}
                        aria-label={longDay.format(new Date(p[0], p[1], p[2]))}
                        aria-current={d === today ? "date" : undefined}
                        onFocus={() => setFocus(d)}
                        onClick={() => setChosen(d)}
                      >
                        {p[2]}
                        {isChosen ? (
                          <svg key={chosen} className="bk-wc-ring" viewBox="0 0 40 40" aria-hidden="true">
                            <path d="M21 4C10 3 4 11 4.5 21S12 37 22 36s15-9 14-18C35 9 27 3.5 17 6" />
                          </svg>
                        ) : null}
                      </button>
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
      {name ? <input type="hidden" name={name} value={chosen} required={required} /> : null}
    </div>
  );
});
