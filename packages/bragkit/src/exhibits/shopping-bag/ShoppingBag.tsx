"use client";

import { useEffect, useRef, useState } from "react";
import { fill, fit, root, safeHref, words, type BaseProps, type ToneProps, type BragStyle } from "../../internal/base";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface ShoppingBagLabels {
  /** The bag's name for screen readers. `{count}` is filled in. */
  bag: string;
  /** After the count on the button, for screen readers: "2 items". */
  items: string;
}

const LABELS: ShoppingBagLabels = { bag: "Bag, {count} items", items: "items" };

export interface ShoppingBagProps extends BaseProps, ToneProps {
  /** How many items are in the bag. When it goes up, an item drops in. Default 2. */
  count?: number;
  /** Printed on the bag. Default "Bag". */
  label?: string;
  /** Makes the bag a link to your cart. */
  href?: string;
  /** Called when the bag is pressed (when it is a button, without href). */
  onClick?: () => void;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<ShoppingBagLabels>;
}

/**
 * No. 037 · Shopping Bag. A paper shopping bag as a cart button. When the count goes up, an item
 * drops into the bag, the bag bounces and its count tag swings.
 *
 * ```tsx
 * <ShoppingBag count={cart.length} href="/cart" />
 * ```
 */
export function ShoppingBag({ count = 2, label = "Bag", href, onClick, tone = "plain", labels, ...base }: ShoppingBagProps) {
  const say = words(LABELS, labels);
  const n = Math.max(0, Math.round(Number.isFinite(count) ? count : 0));
  // Counts the arrivals, so each one replays the drop.
  const [drops, setDrops] = useState(0);
  const prev = useRef(n);
  useEffect(() => {
    if (n > prev.current) setDrops((d) => d + 1);
    prev.current = n;
  }, [n]);

  const shown = n > 99 ? "99+" : String(n);
  const drop = drops === 0 ? undefined : drops % 2 ? "a" : "b";
  const body = (
    <>
      <span className="bk-sb2-handle" aria-hidden="true" />
      <span className="bk-sb2-item" aria-hidden="true" />
      <span className="bk-sb2-bag">
        <span className="bk-sb2-fold" />
        <span className="bk-sb2-word" style={{ "--bk-sb2-fit": fit(label, 6, 2) } as BragStyle}>
          {label}
        </span>
      </span>
      <span className="bk-sb2-tag" data-empty={n === 0 || undefined}>
        <span className="bk-sr"> </span>
        {shown}
        <span className="bk-sr">{` ${fill(say.items, { count: n })}`}</span>
      </span>
    </>
  );
  const name = fill(say.bag, { count: n });

  return (
    <div {...root("shopping-bag", { ...base, tone })} data-drop={drop}>
      {href ? (
        <a className="bk-sb2-button" href={safeHref(href)} onClick={onClick}>
          {body}
        </a>
      ) : (
        <button type="button" className="bk-sb2-button" onClick={onClick}>
          {body}
        </button>
      )}
      <span className="bk-sr" aria-live="polite">
        {name}
      </span>
    </div>
  );
}
