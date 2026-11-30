"use client";

import { useEffect, useState, type ReactNode } from "react";
import { root, words, type BaseProps, type ToneProps } from "../../internal/base";
import { prefersReducedMotion } from "../../internal/hooks";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface CautionBarrierLabels {
  /** The close button's name. */
  close: string;
}

const LABELS: CautionBarrierLabels = { close: "Dismiss" };

export interface CautionBarrierProps extends BaseProps, ToneProps {
  /** Bold, on the board. Default "Heads up". */
  title?: string;
  /** The message, or your own content. */
  message?: ReactNode;
  /** Shown. Set false and the barrier lifts away. Default `true`. */
  open?: boolean;
  /** Shows a close button; called when it is pressed (the barrier lifts away too). */
  onClose?: () => void;
  /** "polite" waits for the screen reader; "assertive" interrupts (for errors). Default "polite". */
  urgency?: "polite" | "assertive";
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<CautionBarrierLabels>;
}

/**
 * No. 100 · Caution Barrier. An alert banner as a striped boom barrier: it swings down into place
 * with a bounce, and when dismissed it lifts up and away.
 *
 * ```tsx
 * <CautionBarrier title="Scheduled maintenance" message="Saturday 2–4am. Checkout will be paused." onClose={hide} />
 * ```
 */
export function CautionBarrier({
  title = "Heads up",
  message = "Payments are slow right now. We're on it.",
  open = true,
  onClose,
  urgency = "polite",
  tone = "plain",
  labels,
  ...base
}: CautionBarrierProps) {
  const say = words(LABELS, labels);
  const [phase, setPhase] = useState<"down" | "up" | "gone">(open ? "down" : "gone");
  useEffect(() => {
    if (open) setPhase("down");
    else setPhase((p) => (p === "gone" ? "gone" : prefersReducedMotion() ? "gone" : "up"));
  }, [open]);
  useEffect(() => {
    if (phase !== "up") return;
    const t = window.setTimeout(() => setPhase("gone"), 600);
    return () => window.clearTimeout(t);
  }, [phase]);
  if (phase === "gone") return null;

  return (
    <div {...root("caution-barrier", { ...base, tone })} data-phase={phase} role={urgency === "assertive" ? "alert" : "status"}>
      <span className="bk-cr-post" aria-hidden="true" />
      <div className="bk-cr-boom">
        <span className="bk-cr-stripes" aria-hidden="true" />
        <div className="bk-cr-plate">
          <strong className="bk-cr-title">{title}</strong>
          {message ? <span className="bk-cr-message">{message}</span> : null}
        </div>
        <span className="bk-cr-stripes" aria-hidden="true" />
        {onClose ? (
          <button
            type="button"
            className="bk-cr-close"
            aria-label={say.close}
            onClick={() => {
              setPhase(prefersReducedMotion() ? "gone" : "up");
              onClose();
            }}
          >
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M4 4l8 8M12 4l-8 8" />
            </svg>
          </button>
        ) : null}
      </div>
    </div>
  );
}
