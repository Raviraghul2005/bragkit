"use client";

import { useEffect, useState } from "react";
import { fit, root, words, type BaseProps, type ToneProps, type BragStyle } from "../../internal/base";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface EnvelopeLabels {
  /** The postmark's small top line. */
  postmark: string;
}

const LABELS: EnvelopeLabels = { postmark: "Posted" };

export interface EnvelopeProps extends BaseProps, ToneProps {
  /** On the letter before sending. Default "Send message". */
  label?: string;
  /** In the postmark after sending. Default "Sent". */
  sentLabel?: string;
  /** Shows it sealed. Leave it out and the envelope seals itself when pressed. */
  sent?: boolean;
  /** Called when it is pressed. In a form, the form is submitted too. */
  onSend?: () => void;
  /** `submit` (default), so it sends the form it sits in, or `button`. */
  type?: "submit" | "button";
  disabled?: boolean;
  /** The labels, to translate them. Any key left out keeps its English default. */
  labels?: Partial<EnvelopeLabels>;
}

/**
 * No. 044 · Envelope. A send button. Pressing it slides the letter in, folds the flap shut and
 * lands a postmark.
 *
 * ```tsx
 * <form onSubmit={send}>
 *   …
 *   <Envelope label="Send message" sent={done} />
 * </form>
 * ```
 */
export function Envelope({
  label = "Send message",
  sentLabel = "Sent",
  sent,
  onSend,
  type = "submit",
  disabled = false,
  tone = "plain",
  labels,
  ...base
}: EnvelopeProps) {
  const say = words(LABELS, labels);
  const [sealed, setSealed] = useState(sent ?? false);
  useEffect(() => {
    if (sent !== undefined) setSealed(sent);
  }, [sent]);

  return (
    <div {...root("envelope", { ...base, tone })} data-sealed={sealed || undefined}>
      <button
        type={type}
        className="bk-ev-button"
        disabled={disabled}
        aria-disabled={sealed || undefined}
        onClick={(e) => {
          if (sealed) {
            e.preventDefault();
            return;
          }
          // A submit button in a form with an empty required field: the browser stops the form and
          // shows why, so nothing is sent and the envelope stays open.
          const form = e.currentTarget.form;
          if (type === "submit" && form && !form.noValidate && !form.checkValidity()) return;
          onSend?.();
          if (sent === undefined) setSealed(true);
        }}
      >
        <span className="bk-ev-back" aria-hidden="true" />
        <span className="bk-ev-letter">
          <span className="bk-ev-lines" aria-hidden="true" />
          <span className="bk-ev-label" style={{ "--bk-ev-fit": fit(label, 14, 2) } as BragStyle}>
            {label}
          </span>
        </span>
        <span className="bk-ev-front" aria-hidden="true" />
        <span className="bk-ev-flap" aria-hidden="true" />
        <span className="bk-ev-mark" aria-hidden="true" style={{ "--bk-ev-mark-fit": fit(sentLabel, 6) } as BragStyle}>
          <small>{say.postmark}</small>
          <span>{sentLabel}</span>
        </span>
        <span className="bk-sr" aria-live="polite">
          {sealed ? sentLabel : ""}
        </span>
      </button>
    </div>
  );
}
