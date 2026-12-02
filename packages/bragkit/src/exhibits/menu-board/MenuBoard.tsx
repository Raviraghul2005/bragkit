"use client";

import { createElement, useId, useState } from "react";
import { fill, fit, root, safeHref, words, type BaseProps, type BragStyle, withColor, safeLocale } from "../../internal/base";
import { useControlled } from "../../internal/form";

export type Billing = "monthly" | "yearly";

/** One line in a plan's feature list: plain text, or text marked as not included. */
export type PlanFeature = string | { text: string; included?: boolean };

export interface PricingPlan {
  /** Sent to onSelect. Default: the name in lower case ("Pro" is "pro"). */
  id?: string;
  name: string;
  /** One line on who it is for. */
  description?: string;
  /**
   * The monthly price as a number (12), or words for a plan with no number ("Custom", "Free").
   * 0 is shown as the number, formatted ($0).
   */
  price: number | string;
  /**
   * The price per month when billed yearly. Without it, the yearly price is the monthly price
   * less `yearlyDiscount`.
   */
  yearlyPrice?: number;
  /** A struck-through old price per month, for a sale. */
  was?: number;
  /** The price is per person: "per seat / month". */
  perSeat?: boolean;
  /** The feature list. Mark one `{ text, included: false }` to show what this plan leaves out. */
  features?: PlanFeature[];
  /** A line above the features: "Everything in Hobby, plus". */
  featuresIntro?: string;
  /** The button's words. Default "Get started", or "Contact sales" for a plan without a number. */
  cta?: string;
  /** Makes the button a link. Without it the button calls onSelect. */
  href?: string;
  /** The plan you recommend: raised, outlined in the accent, with a badge. */
  highlighted?: boolean;
  /** The badge on a highlighted plan. Default "Most popular". Give any plan a badge to show one. */
  badge?: string;
  /** A small line under the button: "No card needed". */
  note?: string;
}

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface MenuBoardLabels {
  monthly: string;
  yearly: string;
  /** Beside "Yearly" when there is a saving. {percent} is the largest saving. */
  save: string;
  /** The switch's name for screen readers. */
  billing: string;
  perMonth: string;
  perSeat: string;
  /** Under a yearly price. {total} is the year's total. */
  billedYearly: string;
  /** Under a monthly price, when a plan has a number. */
  billedMonthly: string;
  mostPopular: string;
  getStarted: string;
  contact: string;
  /** For screen readers, before a struck-through price. */
  was: string;
  /** For screen readers, on a feature a plan does not include. */
  notIncluded: string;
}

const LABELS: MenuBoardLabels = {
  monthly: "Monthly",
  yearly: "Yearly",
  save: "Save {percent}%",
  billing: "Billing period",
  perMonth: "/ month",
  perSeat: "per seat / month",
  billedYearly: "Billed yearly as {total}",
  billedMonthly: "Billed monthly",
  mostPopular: "Most popular",
  getStarted: "Get started",
  contact: "Contact sales",
  was: "Was",
  notIncluded: "Not included",
};

const PLANS: PricingPlan[] = [
  {
    name: "Hobby",
    description: "For a personal site.",
    price: 0,
    features: ["1 site", "Community help", "bragkit.app subdomain"],
    cta: "Start free",
  },
  {
    name: "Pro",
    description: "For freelancers and small teams.",
    price: 12,
    featuresIntro: "Everything in Hobby, plus",
    features: ["10 sites", "Custom domains", "Email help", "Analytics"],
    highlighted: true,
  },
  {
    name: "Team",
    description: "For companies with many sites.",
    price: 32,
    perSeat: true,
    featuresIntro: "Everything in Pro, plus",
    features: ["Unlimited sites", "Roles and permissions", "Single sign-on", "Priority help"],
  },
];

export interface MenuBoardProps extends BaseProps {
  /** The plans, left to right. Three is usual; one to four fit side by side. */
  plans?: PricingPlan[];
  /** An ISO currency code for numbers: "USD", "EUR", "INR". Default "USD". */
  currency?: string;
  /** How numbers and money are written. Default "en-US". */
  locale?: string;
  /** The percent off when billed yearly, for plans without their own yearlyPrice. Default 20. 0 hides the yearly option. */
  yearlyDiscount?: number;
  /** The billing period shown. With it the table follows the prop; without it, it keeps its own. */
  billing?: Billing;
  /** The billing period it starts with when `billing` is not given. Default "monthly". */
  defaultBilling?: Billing;
  /** Called when the visitor switches between monthly and yearly. */
  onBillingChange?: (billing: Billing) => void;
  /** Called when a plan's button is pressed (plans with an href are links and call it too). */
  onSelect?: (id: string, billing: Billing, plan: PricingPlan) => void;
  /** `cards` (default): plan cards side by side, stacked on a phone. `list`: one compact row per plan. */
  layout?: "cards" | "list";
  /** A small line under the plans: "Prices in USD. Taxes may apply." */
  footnote?: string;
  /** The heading level of each plan's name. Default 3. */
  level?: 2 | 3 | 4 | 5 | 6;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<MenuBoardLabels>;
}

/** The id sent to onSelect: the plan's id, or its name in lower case with dashes. */
export function planId(plan: PricingPlan): string {
  return plan.id ?? plan.name.trim().toLowerCase().replace(/\s+/g, "-");
}

/** The monthly price shown for a billing period, or the words when the plan has no number. */
export function shownPrice(plan: PricingPlan, billing: Billing, yearlyDiscount: number): number | string {
  if (typeof plan.price !== "number") return plan.price;
  if (billing === "monthly") return plan.price;
  if (typeof plan.yearlyPrice === "number") return plan.yearlyPrice;
  return Math.round(plan.price * (1 - yearlyDiscount / 100) * 100) / 100;
}

/** The largest saving, in whole percent, across the plans when billed yearly. */
export function bestSaving(plans: PricingPlan[], yearlyDiscount: number): number {
  let best = 0;
  for (const plan of plans) {
    if (typeof plan.price !== "number" || plan.price <= 0) continue;
    const yearly = shownPrice(plan, "yearly", yearlyDiscount) as number;
    best = Math.max(best, Math.round((1 - yearly / plan.price) * 100));
  }
  return best;
}

/** Money in the visitor's format, without cents for whole amounts: $12, €9,50, ₹1,200. */
export function formatMoney(amount: number, currency: string, locale: string): string {
  try {
    const whole = Number.isInteger(amount);
    return new Intl.NumberFormat(safeLocale(locale, "en-US"), {
      style: "currency",
      currency,
      minimumFractionDigits: whole ? 0 : 2,
      maximumFractionDigits: whole ? 0 : 2,
    }).format(amount);
  } catch {
    return `${currency} ${amount}`;
  }
}

function Tick({ on }: { on: boolean }) {
  return (
    <svg className="bk-mb-tick" viewBox="0 0 16 16" width="1em" height="1em" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {on ? <path d="M3.5 8.5l3 3 6-7" /> : <path d="M4.5 8h7" />}
    </svg>
  );
}

/**
 * No. 038 · Menu Board. A pricing table: plan cards side by side, each with its price, features and
 * button, one marked "Most popular", and a monthly / yearly switch that shows the saving. The
 * object is a café letter board: switching period pulls each price off its groove and pushes the
 * new one in, letter by letter.
 *
 * ```tsx
 * <MenuBoard plans={plans} currency="EUR" locale="de-DE" onSelect={(id, billing) => checkout(id, billing)} />
 * ```
 */
export function MenuBoard({
  plans = PLANS,
  currency = "USD",
  locale = "en-US",
  yearlyDiscount = 20,
  billing,
  defaultBilling = "monthly",
  onBillingChange,
  onSelect,
  layout = "cards",
  footnote,
  level = 3,
  labels,
  ...base
}: MenuBoardProps) {
  const say = words(LABELS, labels);
  const id = useId();
  const [shown, setShown] = useControlled<Billing>(billing, defaultBilling, "monthly", onBillingChange);
  // Letters only swap when the visitor switches, not when the page loads.
  const [fresh, setFresh] = useState(false);
  const priced = plans.some((p) => typeof p.price === "number" && p.price > 0);
  const hasYearly = yearlyDiscount > 0 || plans.some((p) => typeof p.yearlyPrice === "number");
  const saving = bestSaving(plans, yearlyDiscount);
  const period: Billing = hasYearly ? shown : "monthly";

  return (
    <div {...root("menu-board", base)} data-layout={layout} style={{ ...withColor(base), "--bk-mb-n": Math.max(1, Math.min(plans.length, 4)) } as BragStyle}>
      {hasYearly && priced ? (
        <div className="bk-mb-switch" role="radiogroup" aria-label={say.billing}>
          {(["monthly", "yearly"] as const).map((p) => (
            <label key={p} className="bk-mb-tab">
              <input
                type="radio"
                name={`${id}-billing`}
                value={p}
                checked={period === p}
                onChange={() => {
                  setFresh(true);
                  setShown(p);
                }}
              />
              <span>{say[p]}</span>
              {p === "yearly" && saving > 0 ? <span className="bk-mb-save">{fill(say.save, { percent: saving })}</span> : null}
            </label>
          ))}
        </div>
      ) : null}

      <p className="bk-sr" aria-live="polite">{fresh ? (period === "yearly" ? `${say.yearly}${saving > 0 ? `. ${fill(say.save, { percent: saving })}` : ""}` : say.monthly) : ""}</p>
      <ul className="bk-mb-plans">
        {plans.map((plan, i) => {
          const value = shownPrice(plan, period, yearlyDiscount);
          const numeric = typeof value === "number";
          const price = numeric ? formatMoney(value, currency, locale) : String(value);
          const monthly = typeof plan.price === "number" ? plan.price : undefined;
          const struck = typeof plan.was === "number" ? plan.was : numeric && period === "yearly" && monthly !== undefined && monthly > value ? monthly : undefined;
          const per = numeric ? (plan.perSeat ? say.perSeat : say.perMonth) : "";
          const under =
            numeric && value > 0
              ? period === "yearly"
                ? fill(say.billedYearly, { total: formatMoney(Math.round(value * 12 * 100) / 100, currency, locale) })
                : say.billedMonthly
              : "";
          const href = safeHref(plan.href);
          const cta = plan.cta ?? (numeric ? say.getStarted : say.contact);
          const badge = plan.badge ?? (plan.highlighted ? say.mostPopular : undefined);
          const pid = planId(plan);
          const headingId = `${id}-p${i}`;
          const select = () => onSelect?.(pid, period, plan);
          return (
            <li key={pid + i} className="bk-mb-plan" data-highlighted={plan.highlighted || undefined}>
              <div className="bk-mb-head">
                {createElement(`h${level}`, { className: "bk-mb-name", id: headingId }, plan.name)}
                {badge ? <span className="bk-mb-badge">{badge}</span> : null}
              </div>
              {plan.description ? <p className="bk-mb-desc">{plan.description}</p> : null}
              <p className="bk-mb-price">
                <span className="bk-sr">
                  {struck !== undefined ? `${say.was} ${formatMoney(struck, currency, locale)}. ` : ""}
                  {`${price} ${per}`}
                </span>
                {struck !== undefined ? (
                  <s className="bk-mb-was" aria-hidden="true" key={`${period}-was`} data-fresh={fresh || undefined}>
                    {formatMoney(struck, currency, locale)}
                  </s>
                ) : null}
                <span aria-hidden="true" className="bk-mb-letters" data-words={!numeric || undefined} style={numeric ? undefined : ({ "--bk-mb-fit": fit(price, 9) } as BragStyle)}>
                  {[...price].map((ch, j) => (
                    <span key={`${period}-${j}`} data-fresh={fresh || undefined} style={{ "--bk-mb-i": i * 2 + j } as BragStyle}>
                      {ch === " " ? " " : ch}
                    </span>
                  ))}
                </span>
                {per ? (
                  <small aria-hidden="true" className="bk-mb-per">
                    {per}
                  </small>
                ) : null}
              </p>
              <p className="bk-mb-billed">{under || " "}</p>
              {href ? (
                <a className="bk-mb-cta" href={href} onClick={select}>
                  {cta}
                </a>
              ) : (
                <button type="button" className="bk-mb-cta" onClick={select}>
                  {cta}
                </button>
              )}
              {plan.note ? <p className="bk-mb-note">{plan.note}</p> : null}
              {plan.features?.length ? (
                <div className="bk-mb-features">
                  {plan.featuresIntro ? <p className="bk-mb-intro">{plan.featuresIntro}</p> : null}
                  <ul>
                    {plan.features.map((f, k) => {
                      const text = typeof f === "string" ? f : f.text;
                      const on = typeof f === "string" || f.included !== false;
                      return (
                        <li key={k} data-off={!on || undefined}>
                          <Tick on={on} />
                          {on ? null : <span className="bk-sr">{`${say.notIncluded}: `}</span>}
                          <span>{text}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
      {footnote ? <p className="bk-mb-foot">{footnote}</p> : null}
    </div>
  );
}
