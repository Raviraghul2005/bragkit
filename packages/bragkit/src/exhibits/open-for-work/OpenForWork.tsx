"use client";

import { useEffect, useState } from "react";
import { root, safeHref, words, type BaseProps, type ToneProps } from "../../internal/base";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface OpenForWorkLabels {
  openSmall: string;
  open: string;
  openSub: string;
  closedSmall: string;
  closed: string;
  closedSub: string;
  openSays: string;
  closedSays: string;
  turn: string;
}

const LABELS: OpenForWorkLabels = {
  openSmall: "Come in",
  open: "Open",
  openSub: "for work",
  closedSmall: "Sorry",
  closed: "Closed",
  closedSub: "for now",
  openSays: "Open for work",
  closedSays: "Closed for now",
  turn: "Turn the sign over.",
};

export interface OpenForWorkProps extends BaseProps, ToneProps {
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<OpenForWorkLabels>;
  /** Which side faces out: `true` shows OPEN, `false` shows CLOSED. Default `true`. */
  open?: boolean;
  /** A short line on the open side: "Freelance, from January". */
  note?: string;
  /** Where "Say hello" goes: a mailto: link, a contact page. Shown under the sign while it says open. */
  href?: string;
  /** Text of that link. Default "Say hello". */
  linkLabel?: string;
  /** Called when a visitor turns the sign over, with the side now showing. */
  onFlip?: (open: boolean) => void;
}

/**
 * No. 006 · Open For Work. A door sign on a string. Click it and it turns over.
 *
 * ```tsx
 * <OpenForWork open note="Freelance, from January" href="mailto:you@example.com" />
 * ```
 */
export function OpenForWork({
  open = true,
  note,
  href,
  linkLabel = "Say hello",
  onFlip,
  tone = "mint",
  labels,
  ...base
}: OpenForWorkProps) {
  const say = words(LABELS, labels);
  const [showing, setShowing] = useState(open);
  // Counts the turns. Each one restarts the swing.
  const [turns, setTurns] = useState(0);
  useEffect(() => setShowing(open), [open]);

  const flip = () => {
    const next = !showing;
    setShowing(next);
    setTurns((n) => n + 1);
    onFlip?.(next);
  };

  const says = showing ? say.openSays : say.closedSays;

  return (
    <div {...root("open-for-work", { ...base, tone })} data-side={showing ? "open" : "closed"}>
      <span className="bk-ofw-nail" aria-hidden="true" />
      <div className="bk-ofw-swing" data-swing={turns === 0 ? undefined : turns % 2 ? "a" : "b"}>
        <svg className="bk-ofw-string" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true">
          <path d="M50 1 L14 30 M50 1 L86 30" />
        </svg>
        <button
          type="button"
          className="bk-ofw-sign"
          onClick={flip}
        >
          <span className="bk-ofw-face bk-ofw-open" aria-hidden={!showing || undefined}>
            <span className="bk-ofw-small">{say.openSmall}</span>
            <span className="bk-ofw-word">{say.open}</span>
            <span className="bk-ofw-sub">{say.openSub}</span>
            {note ? <span className="bk-ofw-note">{note}</span> : null}
          </span>
          <span className="bk-ofw-face bk-ofw-closed" aria-hidden={showing || undefined}>
            <span className="bk-ofw-small">{say.closedSmall}</span>
            <span className="bk-ofw-word">{say.closed}</span>
            <span className="bk-ofw-sub">{say.closedSub}</span>
          </span>
          <span className="bk-sr">{`. ${say.turn}`}</span>
        </button>
      </div>
      <div className="bk-ofw-foot">
        {href && showing ? (
          <a className="bk-ofw-link" href={safeHref(href)}>
            {linkLabel}
            <span aria-hidden="true"> →</span>
          </a>
        ) : null}
      </div>
    </div>
  );
}
