"use client";

import { useId, useState } from "react";
import { root, safeHref, words, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";
import { useControlled } from "../../internal/form";

export type MenuPeriod = "monthly" | "yearly";

export interface MenuPlan {
  name: string;
  /** The monthly price, as printed: "12" or "Free". */
  monthly: string;
  /** The yearly price, as printed. */
  yearly: string;
  /** A small line under the name. */
  note?: string;
  /** Set in the accent letters, for the plan you recommend. */
  featured?: boolean;
  /** Makes the row a link, to sign up for this plan. */
  href?: string;
}

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface MenuBoardLabels {
  monthly: string;
  yearly: string;
  /** After a monthly price. */
  perMonth: string;
  /** After a yearly price. */
  perYear: string;
  /** The switch's name for screen readers. */
  period: string;
}

const LABELS: MenuBoardLabels = { monthly: "Monthly", yearly: "Yearly", perMonth: "/mo", perYear: "/yr", period: "Billing period" };

const PLANS: MenuPlan[] = [
  { name: "Starter", monthly: "Free", yearly: "Free", note: "One project" },
  { name: "Pro", monthly: "12", yearly: "120", note: "Unlimited projects", featured: true },
  { name: "Team", monthly: "40", yearly: "400", note: "Up to 10 people" },
];

export interface MenuBoardProps extends BaseProps, ToneProps {
  /** At the top of the board. Default "Pricing". */
  title?: string;
  plans?: MenuPlan[];
  /** Written before prices that are numbers. Default "$". */
  currency?: string;
  /** The period shown. With it the board follows the prop; without it, it keeps its own. */
  period?: MenuPeriod;
  /** The period it starts with when `period` is not given. Default "monthly". */
  defaultPeriod?: MenuPeriod;
  /** Called when the visitor switches period. */
  onPeriodChange?: (period: MenuPeriod) => void;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<MenuBoardLabels>;
}

/** A price as printed on the board: the currency before numbers, nothing before words like "Free". */
export function boardPrice(price: string, currency: string): string {
  return /^\d/.test(price.trim()) ? `${currency}${price.trim()}` : price.trim();
}

/**
 * No. 038 · Menu Board. A felt letter board with white peg letters, for a pricing table. Switching
 * between monthly and yearly swaps the prices letter by letter.
 *
 * ```tsx
 * <MenuBoard plans={plans} currency="€" onPeriodChange={setPeriod} />
 * ```
 */
export function MenuBoard({
  title = "Pricing",
  plans = PLANS,
  currency = "$",
  period,
  defaultPeriod = "monthly",
  onPeriodChange,
  tone = "plain",
  labels,
  ...base
}: MenuBoardProps) {
  const say = words(LABELS, labels);
  const id = useId();
  const [shown, setShown] = useControlled<MenuPeriod>(period, defaultPeriod, "monthly", onPeriodChange);
  // Letters only swap when the visitor switches, not when the page loads.
  const [fresh, setFresh] = useState(false);

  return (
    <div {...root("menu-board", { ...base, tone })}>
      <div className="bk-mb-frame">
        <div className="bk-mb-felt">
          <span className="bk-mb-title">{title}</span>
          <div className="bk-mb-switch" role="radiogroup" aria-label={say.period}>
            {(["monthly", "yearly"] as const).map((p) => (
              <label key={p} className="bk-mb-tab">
                <input
                  type="radio"
                  name={`${id}-period`}
                  value={p}
                  checked={shown === p}
                  onChange={() => {
                    setFresh(true);
                    setShown(p);
                  }}
                />
                <span>{say[p]}</span>
              </label>
            ))}
          </div>
          <ul className="bk-mb-rows" aria-live="polite">
            {plans.map((plan, i) => {
              const price = boardPrice(shown === "monthly" ? plan.monthly : plan.yearly, currency);
              const per = /^\d/.test((shown === "monthly" ? plan.monthly : plan.yearly).trim()) ? (shown === "monthly" ? say.perMonth : say.perYear) : "";
              const href = safeHref(plan.href);
              const body = (
                <>
                  <span className="bk-mb-name">
                    {plan.name}
                    {plan.note ? <small>{plan.note}</small> : null}
                  </span>
                  <span className="bk-mb-leader" aria-hidden="true" />
                  <span className="bk-mb-price">
                    <span className="bk-sr">{`${price}${per}`}</span>
                    <span aria-hidden="true" className="bk-mb-letters">
                      {[...price].map((ch, j) => (
                        <span key={`${shown}-${j}`} data-fresh={fresh || undefined} style={{ "--bk-mb-i": i * 2 + j } as BragStyle}>
                          {ch}
                        </span>
                      ))}
                    </span>
                    {per ? (
                      <small aria-hidden="true" key={`${shown}-per`} data-fresh={fresh || undefined}>
                        {per}
                      </small>
                    ) : null}
                  </span>
                </>
              );
              return (
                <li key={plan.name + i} className="bk-mb-row" data-featured={plan.featured || undefined}>
                  {href ? (
                    <a className="bk-mb-link" href={href}>
                      {body}
                    </a>
                  ) : (
                    body
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
