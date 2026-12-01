"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { root, safeHref, words, type BaseProps, type ToneProps } from "../../internal/base";
import { prefersReducedMotion, useIsoLayoutEffect } from "../../internal/hooks";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface PaperPlaneLabels {
  /** The close button's name. */
  close: string;
}

const LABELS: PaperPlaneLabels = { close: "Dismiss" };

/** What the toast is about. It sets the icon, and errors are read out at once and never close by themselves. */
export type ToastKind = "info" | "success" | "warning" | "error";

/** A button (or a link, with href) on the toast: "Undo", "View". */
export interface ToastAction {
  label: string;
  onClick?: () => void;
  href?: string;
}

/** Where it sits. inline: where you put it. The others fix it to that corner of the window. */
export type ToastPosition = "inline" | "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right";

export interface PaperPlaneProps extends BaseProps, ToneProps {
  /** Bold, at the top of the note. */
  title?: string;
  /** The note's text, or your own content. */
  message?: ReactNode;
  /** Shown. Set it to false and the note folds back up and flies away. Default `true`. */
  open?: boolean;
  /** Called when the visitor dismisses it, or when it closes itself after `duration`. */
  onClose?: () => void;
  /** Close by itself after this many ms. Pointing at it or focusing it pauses the count. 0 stays. Default 5000; a toast with an action or an error always stays. */
  duration?: number;
  /** info, success, warning or error: sets the icon. Default "success". */
  kind?: ToastKind;
  /** A button on the toast, such as Undo. */
  action?: ToastAction;
  /** inline (default) or a corner of the window. */
  position?: ToastPosition;
  /** "polite" waits for the screen reader to finish; "assertive" interrupts. Default: assertive for errors, polite otherwise. */
  urgency?: "polite" | "assertive";
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<PaperPlaneLabels>;
}

type Phase = "in" | "shown" | "out" | "gone";

/**
 * No. 069 · Paper Plane. A toast that arrives as a paper plane: it glides in, unfolds into a note
 * (with the creases still in the paper), and when dismissed folds back up and flies off.
 * It has an icon by kind, a close button, an optional action (Undo), and closes itself after
 * five seconds, pausing while pointed at or focused; one with an action or an error stays.
 * position fixes it to a corner of the window.
 *
 * ```tsx
 * {saved && <PaperPlane title="Saved" message="Your changes are live." duration={4000} onClose={() => setSaved(false)} />}
 * ```
 */
export function PaperPlane({
  title,
  message = "Your message is on its way.",
  open = true,
  onClose,
  duration = 5000,
  kind = "success",
  action,
  position = "inline",
  urgency,
  tone = "plain",
  labels,
  ...base
}: PaperPlaneProps) {
  const say = words(LABELS, labels);
  const [phase, setPhase] = useState<Phase>(open ? "shown" : "gone");
  const first = useRef(true);
  const paused = useRef(false);
  const timer = useRef(0);

  // Fly in on mount and whenever open turns true; fold up and fly off when it turns false.
  // Before the first paint, so a note rendered on the server does not show and then vanish.
  useIsoLayoutEffect(() => {
    const still = prefersReducedMotion();
    if (open) setPhase(still ? "shown" : "in");
    else if (!first.current) setPhase(still ? "gone" : "out");
    first.current = false;
  }, [open]);

  const close = () => {
    setPhase(prefersReducedMotion() ? "gone" : "out");
    onClose?.();
  };

  // Something the visitor must act on never closes by itself (WCAG 2.2.1).
  const stays = Boolean(action) || kind === "error";
  useEffect(() => {
    if (!duration || stays || phase === "out" || phase === "gone") return;
    const tick = () => {
      if (paused.current) timer.current = window.setTimeout(tick, 400);
      else close();
    };
    timer.current = window.setTimeout(tick, duration);
    return () => window.clearTimeout(timer.current);
  }, [duration, phase === "out" || phase === "gone"]); // eslint-disable-line react-hooks/exhaustive-deps

  // If the animation never runs (switched off by a browser setting), finish anyway.
  useEffect(() => {
    if (phase !== "in" && phase !== "out") return;
    const t = window.setTimeout(() => setPhase(phase === "in" ? "shown" : "gone"), 1300);
    return () => window.clearTimeout(t);
  }, [phase]);

  if (phase === "gone") return null;

  return (
    <div
      {...root("paper-plane", { ...base, tone })}
      data-phase={phase}
      data-kind={kind}
      data-position={position === "inline" ? undefined : position}
      role={(urgency ?? (kind === "error" ? "assertive" : "polite")) === "assertive" ? "alert" : "status"}
      onAnimationEnd={(e) => {
        if (e.target !== e.currentTarget.querySelector(".bk-pp-note")) return;
        if (phase === "in") setPhase("shown");
        if (phase === "out") setPhase("gone");
      }}
      onPointerEnter={() => (paused.current = true)}
      onPointerLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
    >
      <svg className="bk-pp-plane" viewBox="0 0 64 40" aria-hidden="true">
        <path className="bk-pp-wing" d="M2 20 62 2 26 24Z" />
        <path className="bk-pp-body" d="M26 24 62 2 30 36Z" />
        <path className="bk-pp-keel" d="M26 24 30 36 22 28Z" />
      </svg>
      <div className="bk-pp-note">
        <svg className="bk-pp-icon" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          {kind === "success" ? <path d="M8 12.5l2.7 2.7L16 9.5" /> : kind === "error" ? <path d="M9 9l6 6M15 9l-6 6" /> : kind === "warning" ? <path d="M12 7.5v5.5M12 16.2v.3" /> : <path d="M12 11v5.5M12 7.8v.3" />}
        </svg>
        <div className="bk-pp-text">
          {title ? <strong className="bk-pp-title">{title}</strong> : null}
          <span className="bk-pp-message">{message}</span>
          {action ? (
            action.href ? (
              <a className="bk-pp-action" href={safeHref(action.href)} onClick={() => action.onClick?.()}>
                {action.label}
              </a>
            ) : (
              <button type="button" className="bk-pp-action" onClick={() => action.onClick?.()}>
                {action.label}
              </button>
            )
          ) : null}
        </div>
        <button type="button" className="bk-pp-close" onClick={close} aria-label={say.close}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M4 4l8 8M12 4l-8 8" />
          </svg>
        </button>
      </div>
    </div>
  );
}
