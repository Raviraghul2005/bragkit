"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { root, words, type BaseProps, type ToneProps } from "../../internal/base";
import { prefersReducedMotion, useIsoLayoutEffect } from "../../internal/hooks";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface PaperPlaneLabels {
  /** The close button's name. */
  close: string;
}

const LABELS: PaperPlaneLabels = { close: "Dismiss" };

export interface PaperPlaneProps extends BaseProps, ToneProps {
  /** Bold, at the top of the note. */
  title?: string;
  /** The note's text, or your own content. */
  message?: ReactNode;
  /** Shown. Set it to false and the note folds back up and flies away. Default `true`. */
  open?: boolean;
  /** Called when the visitor dismisses it, or when it closes itself after `duration`. */
  onClose?: () => void;
  /** Close by itself after this many ms. Pointing at it or focusing it pauses the count. Default 0: stays. */
  duration?: number;
  /** "polite" waits for the screen reader to finish; "assertive" interrupts (for errors). Default "polite". */
  urgency?: "polite" | "assertive";
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<PaperPlaneLabels>;
}

type Phase = "in" | "shown" | "out" | "gone";

/**
 * No. 069 · Paper Plane. A toast that arrives as a paper plane: it glides in, unfolds into a note
 * (with the creases still in the paper), and when dismissed folds back up and flies off.
 * Place it where your toasts go (a fixed corner); it only draws the note.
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
  duration = 0,
  urgency = "polite",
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

  useEffect(() => {
    if (!duration || phase === "out" || phase === "gone") return;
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
      role={urgency === "assertive" ? "alert" : "status"}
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
        <div className="bk-pp-text">
          {title ? <strong className="bk-pp-title">{title}</strong> : null}
          <span className="bk-pp-message">{message}</span>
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
