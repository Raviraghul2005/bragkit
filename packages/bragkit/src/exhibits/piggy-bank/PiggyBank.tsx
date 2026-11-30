"use client";

import { useEffect, useRef, useState } from "react";
import { clamp, fill, money, root, words, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";
import { prefersReducedMotion } from "../../internal/hooks";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface PiggyBankLabels {
  /** The button; `{amount}` is filled in. */
  add: string;
  /** `{saved}` and `{goal}` are filled in. */
  progress: string;
  /** Shown when the goal is reached. */
  reached: string;
}

const LABELS: PiggyBankLabels = { add: "Add {amount}", progress: "{saved} of {goal}", reached: "Goal reached" };

export interface PiggyBankProps extends BaseProps, ToneProps {
  /** How much is saved. The pig also keeps its own total; a new value drops a coin when it is higher. Default 86. */
  saved?: number;
  /** The goal. Default 200. */
  goal?: number;
  /** Written before amounts. Default "$". */
  currency?: string;
  /** How much one press of the button adds. Default 5. Set 0 to hide the button. */
  step?: number;
  /** What the money is for, over the pig. */
  label?: string;
  /** Called after a press, with the amount added and the new total. */
  onDeposit?: (amount: number, total: number) => void;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<PiggyBankLabels>;
}

/**
 * No. 036 · Piggy Bank. A ceramic piggy bank for a savings goal. Adding money drops a coin through
 * the slot and the pig bounces.
 *
 * ```tsx
 * <PiggyBank label="New bike" saved={120} goal={400} currency="£" onDeposit={(n, total) => save(total)} />
 * ```
 */
export function PiggyBank({ saved = 86, goal = 200, currency = "$", step = 5, label, onDeposit, tone = "plain", labels, ...base }: PiggyBankProps) {
  const say = words(LABELS, labels);
  const [total, setTotal] = useState(saved);
  const [drops, setDrops] = useState(0);
  const prev = useRef(saved);
  useEffect(() => {
    if (saved > prev.current) drop();
    prev.current = saved;
    setTotal(saved);
  }, [saved]); // eslint-disable-line react-hooks/exhaustive-deps

  // Each drop is a new coin (a new key), so pressing quickly drops several.
  function drop() {
    if (!prefersReducedMotion()) setDrops((n) => n + 1);
  }

  const add = () => {
    const next = total + step;
    setTotal(next);
    prev.current = next;
    drop();
    onDeposit?.(step, next);
  };

  const g = goal > 0 ? goal : 1;
  const share = Number.isFinite(total) ? clamp(total / g, 0, 1) : 0;
  const reached = Number.isFinite(total) && total >= g;

  return (
    <div {...root("piggy-bank", { ...base, tone })} data-reached={reached || undefined}>
      {label ? <span className="bk-pb-label">{label}</span> : null}
      <div className="bk-pb-stage">
        {drops > 0 ? <span key={drops} className="bk-pb-coin" aria-hidden="true" /> : null}
        <span key={`b${drops}`} className="bk-pb-pig" data-bounce={drops > 0 || undefined}>
          <svg viewBox="0 0 200 150" aria-hidden="true">
            {/* tail */}
            <path className="bk-pb-tail" d="M33 78c-12-2-16 8-9 12 6 3 9-6 3-8" />
            {/* legs */}
            <rect className="bk-pb-leg" x="50" y="112" width="18" height="26" rx="7" />
            <rect className="bk-pb-leg" x="128" y="112" width="18" height="26" rx="7" />
            <rect className="bk-pb-leg bk-pb-far" x="70" y="114" width="16" height="22" rx="7" />
            <rect className="bk-pb-leg bk-pb-far" x="110" y="114" width="16" height="22" rx="7" />
            {/* body, ear, snout */}
            <ellipse className="bk-pb-body" cx="98" cy="84" rx="68" ry="46" />
            <path className="bk-pb-ear" d="M128 45l14-22 8 30z" />
            <ellipse className="bk-pb-snout" cx="166" cy="90" rx="14" ry="17" />
            <ellipse className="bk-pb-nostril" cx="163" cy="85" rx="2.4" ry="4" />
            <ellipse className="bk-pb-nostril" cx="170" cy="85" rx="2.4" ry="4" />
            <circle className="bk-pb-eye" cx="140" cy="70" r="4" />
            {/* the gloss of the glaze, and the slot */}
            <ellipse className="bk-pb-gloss" cx="70" cy="60" rx="26" ry="10" transform="rotate(-18 70 60)" />
            <rect className="bk-pb-slot" x="80" y="39" width="34" height="6" rx="3" />
          </svg>
        </span>
        <span className="bk-pb-floor" aria-hidden="true" />
      </div>
      <div className="bk-pb-read" role="meter" aria-valuemin={0} aria-valuemax={g} aria-valuenow={Number.isFinite(total) ? total : 0} aria-label={label}>
        <span className="bk-pb-amount">
          {reached ? say.reached : fill(say.progress, { saved: money(total, currency, "auto"), goal: money(goal, currency, "auto") })}
        </span>
        <span className="bk-pb-bar" aria-hidden="true">
          <span style={{ "--bk-pb-share": share } as BragStyle} />
        </span>
      </div>
      {step > 0 ? (
        <button type="button" className="bk-pb-add" onClick={add}>
          {fill(say.add, { amount: money(step, currency, "auto") })}
        </button>
      ) : null}
    </div>
  );
}
