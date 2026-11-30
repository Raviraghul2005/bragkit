"use client";

import { useState } from "react";
import { fit, root, safeHref, words, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface MarqueeSignLabels {
  /** The close button's name. */
  close: string;
}

const LABELS: MarqueeSignLabels = { close: "Dismiss" };

export interface MarqueeSignProps extends BaseProps, ToneProps {
  /** The announcement, in the letter board. Default "Now showing: version 3". */
  message?: string;
  /** A small line under it. */
  note?: string;
  /** Makes the board a link. */
  href?: string;
  /** Shows a close button; called when it is pressed (the sign hides itself too). */
  onClose?: () => void;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<MarqueeSignLabels>;
}

/**
 * No. 088 · Marquee Sign. An announcement bar as a theatre marquee: black letters on a lit board
 * with a frame of bulbs that chase round it.
 *
 * ```tsx
 * <MarqueeSign message="Now showing: version 3" note="See what's new" href="/changelog" />
 * ```
 */
export function MarqueeSign({ message = "Now showing: version 3", note, href, onClose, tone = "plain", labels, ...base }: MarqueeSignProps) {
  const say = words(LABELS, labels);
  const [shown, setShown] = useState(true);
  const link = safeHref(href);
  if (!shown) return null;

  const board = (
    <>
      <span className="bk-mq-msg" style={{ "--bk-mq-fit": fit(message, 22, 2) } as BragStyle}>
        {message}
      </span>
      {note ? <span className="bk-mq-note">{note}</span> : null}
    </>
  );

  return (
    <aside {...root("marquee-sign", { ...base, tone })} aria-label={message}>
      <span className="bk-mq-bulbs" aria-hidden="true" />
      {link ? (
        <a className="bk-mq-board" href={link}>
          {board}
        </a>
      ) : (
        <div className="bk-mq-board">{board}</div>
      )}
      {onClose ? (
        <button
          type="button"
          className="bk-mq-close"
          aria-label={say.close}
          onClick={() => {
            setShown(false);
            onClose();
          }}
        >
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M4 4l8 8M12 4l-8 8" />
          </svg>
        </button>
      ) : null}
    </aside>
  );
}
