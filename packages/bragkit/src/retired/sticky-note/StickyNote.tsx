"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { root, safeHref, words, type BaseProps, type ToneProps } from "../../internal/base";
import { prefersReducedMotion } from "../../internal/hooks";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface StickyNoteLabels {
  close: string;
}

const LABELS: StickyNoteLabels = { close: "Dismiss" };

export interface StickyNoteAction {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface StickyNoteProps extends BaseProps, ToneProps {
  /** A short first line. */
  title?: string;
  /** The message. Text, or your own elements. Default "Saved. You can close this tab." */
  message?: ReactNode;
  /** One button or link on the note. */
  action?: StickyNoteAction;
  /** Shows the note. Turning it false peels it off. Default `true`. */
  open?: boolean;
  /** Called after the note has been peeled off by its close button. */
  onClose?: () => void;
  /** Hide the close button, for a note that stays. Default `false`. */
  persistent?: boolean;
  /** Tilt in degrees, like a note stuck on by hand. Default -1.5. */
  tilt?: number;
  /** `polite` (default) or `assertive`, for screen readers. */
  urgency?: "polite" | "assertive";
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<StickyNoteLabels>;
}

/**
 * No. 043 · Sticky Note. A toast as a sticky note. It slaps onto the page when it appears and
 * peels off when it is closed.
 *
 * ```tsx
 * {saved && <StickyNote title="Saved" message="Your changes are live." onClose={() => setSaved(false)} />}
 * ```
 */
export function StickyNote({
  title,
  message = "Saved. You can close this tab.",
  action,
  open = true,
  onClose,
  persistent = false,
  tilt = -1.5,
  urgency = "polite",
  tone = "plain",
  labels,
  style,
  ...base
}: StickyNoteProps) {
  const say = words(LABELS, labels);
  // shown: on the page. leaving: peeling off, then gone.
  const [state, setState] = useState<"shown" | "leaving" | "gone">(open ? "shown" : "gone");
  // onClose is for the close button. A note closed from outside (open turned false) does not call it.
  const byButton = useRef(false);

  useEffect(() => {
    if (open) setState("shown");
    else setState((s) => (s === "gone" ? s : prefersReducedMotion() ? "gone" : "leaving"));
  }, [open]);

  // The peel ends on its animation. If that never comes (the note is hidden, or animations are off
  // in the page's own CSS), it goes anyway a moment later.
  const finish = useRef<() => void>(() => {});
  finish.current = () => {
    setState("gone");
    if (byButton.current) onClose?.();
    byButton.current = false;
  };
  useEffect(() => {
    if (state !== "leaving") return;
    const t = window.setTimeout(() => finish.current(), 900);
    return () => window.clearTimeout(t);
  }, [state]);

  const close = () => {
    byButton.current = true;
    if (prefersReducedMotion()) {
      setState("gone");
      onClose?.();
    } else setState("leaving");
  };

  if (state === "gone") return null;

  return (
    <div
      {...root("sticky-note", { ...base, tone, style: { ...style, "--bk-sn-tilt": `${tilt}deg` } })}
      role={urgency === "assertive" ? "alert" : "status"}
      data-state={state}
      onAnimationEnd={(e) => {
        if (state === "leaving" && e.target === e.currentTarget) finish.current();
      }}
    >
      <div className="bk-sn-paper">
        {title ? <span className="bk-sn-title">{title}</span> : null}
        <div className="bk-sn-message">{message}</div>
        {action ? (
          action.href ? (
            <a className="bk-sn-action" href={safeHref(action.href)} onClick={action.onClick}>
              {action.label}
            </a>
          ) : (
            <button type="button" className="bk-sn-action" onClick={action.onClick}>
              {action.label}
            </button>
          )
        ) : null}
        {persistent ? null : (
          <button type="button" className="bk-sn-close" onClick={close} aria-label={say.close}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 7l10 10M17 7L7 17" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
