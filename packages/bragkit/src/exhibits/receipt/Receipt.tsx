"use client";

import { root, words, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";
import { useReveal } from "../../internal/hooks";

export interface ReceiptItem {
  label: string;
  /** How many. Shown as "2 ×" when more than one. */
  qty?: number;
  /** The price of one, as a number, or text you have formatted yourself. */
  price: number | string;
}

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface ReceiptLabels {
  subtotal: string;
  tax: string;
  total: string;
}

const LABELS: ReceiptLabels = { subtotal: "Subtotal", tax: "Tax", total: "Total" };

export interface ReceiptProps extends BaseProps, ToneProps {
  /** The shop's name, printed at the top. Default "Corner Shop". */
  title?: string;
  /** Small lines under the name: an address, a date, an order number. */
  lines?: string[];
  items?: ReceiptItem[];
  /** The tax amount. Left out, there is no tax line. */
  tax?: number;
  /** The total. Left out, it is the items plus tax. */
  total?: number | string;
  /** Put before every number. Default "$". Use `format` for anything more. */
  currency?: string;
  /** Turns a number into text, for your own currency rules. */
  format?: (amount: number) => string;
  /** The last line. Default "Thank you". */
  footer?: string;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<ReceiptLabels>;
}

const DEFAULT_ITEMS: ReceiptItem[] = [
  { label: "Flat white", qty: 2, price: 3.4 },
  { label: "Almond croissant", price: 3.9 },
];

/**
 * No. 033 · Receipt. A till receipt. It feeds out of the printer slot, line by line, when it
 * comes into view.
 *
 * ```tsx
 * <Receipt title="Corner Shop" items={[{ label: "Flat white", qty: 2, price: 3.4 }]} tax={0.54} />
 * ```
 */
export function Receipt({
  title = "Corner Shop",
  lines = [],
  items = DEFAULT_ITEMS,
  tax,
  total,
  currency = "$",
  format,
  footer = "Thank you",
  tone = "plain",
  labels,
  ...base
}: ReceiptProps) {
  const say = words(LABELS, labels);
  const [ref, phase] = useReveal<HTMLDivElement>();
  const money = (n: number) => (format ? format(n) : `${currency}${n.toFixed(2)}`);
  const show = (v: number | string) => (typeof v === "number" ? money(v) : v);
  const sub = items.reduce((sum, it) => sum + (typeof it.price === "number" ? it.price * (it.qty ?? 1) : 0), 0);
  const sum = total ?? sub + (tax ?? 0);
  // One printer step per printed line, so the paper comes out in jerks like a real one.
  const count = 3 + lines.length + items.length + (tax !== undefined ? 2 : 0) + 2;

  return (
    <div {...root("receipt", { ...base, tone })} ref={ref} data-phase={phase}>
      <div className="bk-rc-printer" aria-hidden="true">
        <span className="bk-rc-slot" />
      </div>
      <div className="bk-rc-out">
        <div className="bk-rc-paper" style={{ "--bk-rc-lines": count } as BragStyle} key={`${items.length}-${String(sum)}`}>
          <div className="bk-rc-head">
            <span className="bk-rc-title">{title}</span>
            {lines.map((line, i) => (
              <span className="bk-rc-line" key={i}>
                {line}
              </span>
            ))}
          </div>
          <ul className="bk-rc-items">
            {items.map((it, i) => (
              <li key={`${it.label}-${i}`}>
                <span className="bk-rc-what">
                  {it.qty && it.qty > 1 ? <span className="bk-rc-qty">{it.qty} ×</span> : null}
                  {it.label}
                </span>
                <span className="bk-rc-dots" aria-hidden="true" />
                <span className="bk-rc-num">{typeof it.price === "number" ? money(it.price * (it.qty ?? 1)) : it.price}</span>
              </li>
            ))}
          </ul>
          <dl className="bk-rc-sums">
            {tax !== undefined ? (
              <>
                <div>
                  <dt>{say.subtotal}</dt>
                  <dd>{money(sub)}</dd>
                </div>
                <div>
                  <dt>{say.tax}</dt>
                  <dd>{money(tax)}</dd>
                </div>
              </>
            ) : null}
            <div className="bk-rc-total">
              <dt>{say.total}</dt>
              <dd>{show(sum)}</dd>
            </div>
          </dl>
          {footer ? <span className="bk-rc-foot">{footer}</span> : null}
        </div>
      </div>
    </div>
  );
}
