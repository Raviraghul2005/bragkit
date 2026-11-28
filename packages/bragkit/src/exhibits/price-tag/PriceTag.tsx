"use client";

import { useState } from "react";
import { fill, root, words, type BaseProps, type ToneProps } from "../../internal/base";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface PriceTagLabels {
  sale: string;
  /** For screen readers. `{price}` is filled in. */
  was: string;
  /** For screen readers. `{price}` is filled in. */
  now: string;
}

const LABELS: PriceTagLabels = { sale: "Sale", was: "was {price}", now: "now {price}" };

export interface PriceTagProps extends BaseProps, ToneProps {
  /** The price, as text ("$48") or a number (put after `currency`). Default 48. */
  price?: string | number;
  /** The old price. Given, the tag shows a sale: the old price struck through. */
  was?: string | number;
  /** Put before a number price. Default "$". */
  currency?: string;
  /** What it is, small at the top. Default "Linen shirt". */
  label?: string;
  /** A small line under the price: "Free returns". */
  note?: string;
  /** Makes the tag a link. */
  href?: string;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<PriceTagLabels>;
}

/**
 * No. 032 · Price Tag. A card tag on a string. It swings when touched; a sale shows the old price
 * struck through.
 *
 * ```tsx
 * <PriceTag label="Linen shirt" price={48} was={64} href="/shop/linen-shirt" />
 * ```
 */
export function PriceTag({
  price = 48,
  was,
  currency = "$",
  label = "Linen shirt",
  note,
  href,
  tone = "plain",
  labels,
  ...base
}: PriceTagProps) {
  const say = words(LABELS, labels);
  const money = (v: string | number) => (typeof v === "number" ? `${currency}${Number.isInteger(v) ? v : v.toFixed(2)}` : v);
  // Each touch swings it again, the other way round.
  const [swings, setSwings] = useState(0);
  const swing = () => setSwings((n) => n + 1);
  const sale = was !== undefined && was !== "";

  const face = (
    <>
      <span className="bk-pt-hole" aria-hidden="true" />
      {sale ? <span className="bk-pt-sale">{say.sale}</span> : null}
      <span className="bk-pt-label">{label}</span>
      <span className="bk-pt-price">
        {sale ? (
          <>
            <s className="bk-pt-was">
              <span className="bk-sr">{fill(say.was, { price: money(was!) })}</span>
              <span aria-hidden="true">{money(was!)}</span>
            </s>
            <span className="bk-sr">{fill(say.now, { price: money(price) })}</span>
          </>
        ) : null}
        <span className="bk-pt-now" aria-hidden={sale || undefined}>
          {money(price)}
        </span>
      </span>
      {note ? <span className="bk-pt-note">{note}</span> : null}
    </>
  );

  return (
    <div {...root("price-tag", { ...base, tone })} data-sale={sale || undefined}>
      <span className="bk-pt-nail" aria-hidden="true" />
      <div
        className="bk-pt-swing"
        data-swing={swings === 0 ? undefined : swings % 2 ? "a" : "b"}
        onPointerEnter={(e) => e.pointerType === "mouse" && swing()}
        onPointerDown={swing}
      >
        <svg className="bk-pt-string" viewBox="0 0 40 60" aria-hidden="true">
          <path d="M20 1 C 13 18, 27 34, 20 59" />
        </svg>
        {href ? (
          <a className="bk-pt-tag" href={href} onFocus={swing}>
            {face}
          </a>
        ) : (
          <div className="bk-pt-tag">{face}</div>
        )}
      </div>
    </div>
  );
}
