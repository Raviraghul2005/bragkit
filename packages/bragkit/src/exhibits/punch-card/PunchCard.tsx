"use client";

import { useEffect, useRef, useState } from "react";
import { clamp, fill, root, words, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface PunchCardLabels {
  caption: string;
  /** The next hole's button. `{n}` and `{total}` are filled in. */
  punch: string;
  /** For screen readers. `{value}` and `{total}` are filled in. */
  status: string;
  done: string;
}

const LABELS: PunchCardLabels = {
  caption: "Loyalty card",
  punch: "Punch hole {n} of {total}",
  status: "{value} of {total} punched",
  done: "Reward ready",
};

export interface PunchCardProps extends BaseProps, ToneProps {
  /** How many holes. Default 10, at most 20. */
  total?: number;
  /** How many are punched. The card also keeps its own count when you leave this alone. Default 0. */
  value?: number;
  /** Called with the new count after a punch. */
  onChange?: (value: number) => void;
  /** Called once when the last hole is punched. */
  onComplete?: () => void;
  /** What the card is for. Default "Ten coffees". */
  title?: string;
  /** What the last hole earns. Default "The tenth one is on us". */
  reward?: string;
  /** Holes can only be read, not punched. Default `false`. */
  readOnly?: boolean;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<PunchCardLabels>;
}

/**
 * No. 022 · Punch Card. A paper loyalty card. The next hole is a button; punching it pops the
 * paper dot out of the card.
 *
 * ```tsx
 * <PunchCard total={10} value={3} onChange={save} />
 * ```
 */
export function PunchCard({
  total = 10,
  value = 0,
  onChange,
  onComplete,
  title = "Ten coffees",
  reward = "The tenth one is on us",
  readOnly = false,
  tone = "plain",
  labels,
  ...base
}: PunchCardProps) {
  const say = words(LABELS, labels);
  const holes = Math.round(clamp(total, 1, 20));
  const [count, setCount] = useState(() => Math.round(clamp(value, 0, holes)));
  // The hole just punched: its paper dot falls out. Null on the server and until the first punch.
  const [chip, setChip] = useState<number | null>(null);
  useEffect(() => setCount(Math.round(clamp(value, 0, holes))), [value, holes]);

  // After a punch with the keyboard, focus moves on to the next hole (the punched one is no longer a button).
  const holesRef = useRef<HTMLOListElement>(null);
  const refocus = useRef(false);
  useEffect(() => {
    if (!refocus.current) return;
    refocus.current = false;
    const next = holesRef.current?.querySelector<HTMLButtonElement>("button");
    if (next) next.focus();
    else holesRef.current?.closest<HTMLElement>(".bk-pc-card")?.focus();
  });

  const punch = () => {
    if (readOnly || count >= holes) return;
    refocus.current = typeof document !== "undefined" && document.activeElement instanceof HTMLButtonElement;
    const next = count + 1;
    setCount(next);
    setChip(count);
    onChange?.(next);
    if (next === holes) onComplete?.();
  };

  const full = count >= holes;
  // At most seven holes a row, spread evenly over the rows.
  const perRow = holes <= 6 ? holes : Math.ceil(holes / Math.ceil(holes / 7));

  return (
    <div {...root("punch-card", { ...base, tone })} data-full={full || undefined}>
      <div className="bk-pc-card" key={chip ?? "rest"} data-pressed={chip === null ? undefined : ""} tabIndex={-1}>
        <div className="bk-pc-head">
          <span className="bk-label">{say.caption}</span>
          <span className="bk-pc-title">{title}</span>
        </div>
        <ol className="bk-pc-holes" ref={holesRef} style={{ "--bk-pc-row": perRow } as BragStyle}>
          {Array.from({ length: holes }, (_, i) => {
            const punched = i < count;
            const last = i === holes - 1;
            const next = i === count && !readOnly;
            return (
              <li key={i} className="bk-pc-slot" data-punched={punched || undefined} data-reward={last || undefined}>
                {next ? (
                  <button
                    type="button"
                    className="bk-pc-hole"
                    onClick={punch}
                    aria-label={fill(say.punch, { n: i + 1, total: holes })}
                  >
                    <Mark last={last} n={i + 1} />
                  </button>
                ) : (
                  <span className="bk-pc-hole" aria-hidden="true">
                    {punched ? null : <Mark last={last} n={i + 1} />}
                  </span>
                )}
                {chip === i ? <span className="bk-pc-chip" aria-hidden="true" /> : null}
              </li>
            );
          })}
        </ol>
        <div className="bk-pc-foot">
          <span className="bk-pc-reward">{full ? say.done : reward}</span>
          <span className="bk-pc-count" aria-hidden="true">
            {count}/{holes}
          </span>
        </div>
      </div>
      <span className="bk-sr" aria-live="polite">
        {fill(say.status, { value: count, total: holes })}
        {full ? `. ${say.done}` : ""}
      </span>
    </div>
  );
}

function Mark({ last, n }: { last: boolean; n: number }) {
  if (!last) return <span className="bk-pc-n">{n}</span>;
  return (
    <svg className="bk-pc-star" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z" />
    </svg>
  );
}
