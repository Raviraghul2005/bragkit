"use client";

import { useId, useState } from "react";
import { fit, root, safeHref, words, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";
import { useControlled } from "../../internal/form";

export interface VendingPlan {
  /** What the choice sends to onSelect, and the key. Default: the name. */
  value?: string;
  name: string;
  /** As printed: "$12" or "Free". */
  price: string;
  /** After the price: "/mo". */
  period?: string;
  /** Two to four short lines, shown when the plan is in the tray. */
  features?: string[];
  /** The tray's button goes here. */
  href?: string;
  /** The tray's button. Default "Choose {name}". */
  cta?: string;
}

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface VendingMachineLabels {
  /** Across the top of the machine. */
  sign: string;
  /** The group's name for screen readers. */
  choose: string;
  /** The tray's button; `{name}` is filled in. */
  cta: string;
}

const LABELS: VendingMachineLabels = { sign: "Plans", choose: "Choose a plan", cta: "Choose {name}" };

const PLANS: VendingPlan[] = [
  { name: "Free", price: "$0", features: ["1 project", "Community help"] },
  { name: "Pro", price: "$12", period: "/mo", features: ["Unlimited projects", "Custom domain", "Email help"] },
  { name: "Team", price: "$40", period: "/mo", features: ["Everything in Pro", "10 seats", "Shared billing"] },
];

export interface VendingMachineProps extends BaseProps, ToneProps {
  /** One to four plans, left to right. */
  plans?: VendingPlan[];
  /** The plan in the tray (its value or name). With it the machine follows the prop. */
  value?: string;
  /** The plan in the tray at the start. Default: the second plan, or the first. */
  defaultValue?: string;
  /** Called when the visitor chooses a plan. */
  onSelect?: (value: string, plan: VendingPlan) => void;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<VendingMachineLabels>;
}

const keyOf = (p: VendingPlan) => p.value ?? p.name;
const ROWS = "ABCD";

/**
 * No. 066 · Vending Machine. A pricing table in a vending machine. Each plan sits on its own coil
 * behind the glass with a price tag; choose one and the coil turns, the plan drops, and its details
 * land in the tray with a button to sign up.
 *
 * ```tsx
 * <VendingMachine plans={plans} onSelect={(value) => track("plan", value)} />
 * ```
 */
export function VendingMachine({ plans = PLANS, value, defaultValue, onSelect, tone = "plain", labels, ...base }: VendingMachineProps) {
  const say = words(LABELS, labels);
  const id = useId();
  const list = plans.slice(0, 4);
  const start = defaultValue ?? (list[1] ? keyOf(list[1]) : list[0] ? keyOf(list[0]) : "");
  const [chosen, setChosen] = useControlled(value, start, "", (v) => {
    const p = list.find((x) => keyOf(x) === v);
    if (p) onSelect?.(v, p);
  });
  const [drops, setDrops] = useState(0);
  const plan = list.find((p) => keyOf(p) === chosen);
  const href = safeHref(plan?.href);

  return (
    <div {...root("vending-machine", { ...base, tone })} style={{ ...base.style, "--bk-vm-n": list.length } as BragStyle}>
      <div className="bk-vm-body">
        <span className="bk-vm-sign" aria-hidden="true">
          {say.sign}
        </span>
        <div className="bk-vm-glass" role="radiogroup" aria-label={say.choose}>
          {list.map((p, i) => {
            const k = keyOf(p);
            const on = k === chosen;
            return (
              <label key={k} className="bk-vm-slot" data-on={on || undefined}>
                <input
                  type="radio"
                  name={`${id}-plan`}
                  value={k}
                  checked={on}
                  onChange={() => {
                    setDrops((n) => n + 1);
                    setChosen(k);
                  }}
                />
                <span className="bk-vm-item" aria-hidden="true">
                  <span style={{ "--bk-vm-fit": fit(p.name, 6) } as BragStyle}>{p.name}</span>
                </span>
                {on && drops > 0 ? (
                  <span key={drops} className="bk-vm-fall" aria-hidden="true">
                    <span>{p.name}</span>
                  </span>
                ) : null}
                <span className="bk-vm-coil" data-turn={on && drops > 0 ? drops : undefined} aria-hidden="true" />
                <span className="bk-vm-tag">
                  <small aria-hidden="true">
                    {ROWS[0]}
                    {i + 1}
                  </small>
                  <span className="bk-sr">{p.name}, </span>
                  {p.price}
                  {p.period ? <span className="bk-vm-per">{p.period}</span> : null}
                </span>
              </label>
            );
          })}
        </div>
        <div className="bk-vm-tray" aria-live="polite">
          <span className="bk-vm-flap" aria-hidden="true" />
          {plan ? (
            <div key={`${chosen}-${drops}`} className="bk-vm-card" data-fresh={drops > 0 || undefined}>
              <span className="bk-vm-card-head">
                <b>{plan.name}</b>
                <span>
                  {plan.price}
                  {plan.period ? <small>{plan.period}</small> : null}
                </span>
              </span>
              {plan.features?.length ? (
                <ul className="bk-vm-features">
                  {plan.features.slice(0, 4).map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              ) : null}
              {href ? (
                <a className="bk-vm-cta" href={href}>
                  {plan.cta ?? say.cta.replace("{name}", plan.name)}
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
