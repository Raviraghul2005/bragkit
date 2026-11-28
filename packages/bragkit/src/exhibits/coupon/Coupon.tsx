"use client";

import { useEffect, useRef, useState } from "react";
import { fill, root, words, type BaseProps, type ToneProps } from "../../internal/base";
import { prefersReducedMotion } from "../../internal/hooks";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface CouponLabels {
  /** The button. `{code}` is filled in. */
  copy: string;
  copied: string;
  code: string;
}

const LABELS: CouponLabels = { copy: "Cut out and copy the code {code}", copied: "Code copied", code: "Code" };

export interface CouponProps extends BaseProps, ToneProps {
  /** The code to copy. Default "SPRING20". */
  code?: string;
  /** The offer, large. Default "20% off". */
  offer?: string;
  /** A line under the offer: "Your first order". */
  note?: string;
  /** Small print at the bottom: "Ends 30 April". */
  expires?: string;
  /** Starts already cut out. Default `false`. */
  cut?: boolean;
  /** Called with the code after it is copied (or when copying is not allowed, after the cut). */
  onCopy?: (code: string) => void;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<CouponLabels>;
}

/**
 * No. 034 · Coupon. A coupon printed with a dashed cut line. Press it: scissors run round the line,
 * the coupon lifts out, and its code is copied.
 *
 * ```tsx
 * <Coupon offer="20% off" note="Your first order" code="SPRING20" expires="Ends 30 April" />
 * ```
 */
export function Coupon({
  code = "SPRING20",
  offer = "20% off",
  note,
  expires,
  cut = false,
  onCopy,
  tone = "plain",
  labels,
  ...base
}: CouponProps) {
  const say = words(LABELS, labels);
  // rest: on the page. cutting: the scissors are going round. cut: lifted out.
  const [state, setState] = useState<"rest" | "cutting" | "cut">(cut ? "cut" : "rest");
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = () => {
    const done = () => {
      setCopied(true);
      onCopy?.(code);
    };
    if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) navigator.clipboard.writeText(code).then(done, done);
    else done();
  };

  const press = () => {
    if (state === "cutting") return;
    if (state === "cut" || prefersReducedMotion()) {
      setState("cut");
      copy();
      return;
    }
    setState("cutting");
    timer.current = window.setTimeout(() => {
      setState("cut");
      copy();
    }, 1250);
  };

  return (
    <div {...root("coupon", { ...base, tone })} data-state={state}>
      <span className="bk-cp-sheet" aria-hidden="true">
        <span className="bk-cp-scissors">
          <svg viewBox="0 0 24 24">
            <circle cx="6" cy="6" r="3" />
            <circle cx="6" cy="18" r="3" />
            <path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12" />
          </svg>
        </span>
      </span>
      <button type="button" className="bk-cp-coupon" onClick={press} aria-label={fill(say.copy, { code })}>
        <span className="bk-cp-offer">{offer}</span>
        {note ? <span className="bk-cp-note">{note}</span> : null}
        <span className="bk-cp-code">
          <small>{say.code}</small>
          {code}
        </span>
        {expires ? <span className="bk-cp-expires">{expires}</span> : null}
      </button>
      <span className="bk-cp-toast" aria-live="polite">
        {copied ? say.copied : ""}
      </span>
    </div>
  );
}
