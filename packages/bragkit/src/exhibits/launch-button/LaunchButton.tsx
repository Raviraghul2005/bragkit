"use client";

import { forwardRef, useEffect, useRef, useState } from "react";
import { fit, root, safeHref, words, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface LaunchButtonLabels {
  /** The cover's button while it is down. */
  lift: string;
  /** The cover's button while it is up. */
  lower: string;
  /** Announced after the press. */
  launched: string;
}

const LABELS: LaunchButtonLabels = { lift: "Lift the safety cover", lower: "Close the safety cover", launched: "Launched" };

export interface LaunchButtonProps extends BaseProps, ToneProps {
  /** On the plate under the button, and the button's name. Default "Launch". */
  label?: string;
  /** Go here after the press (after the button has lit). */
  href?: string;
  /** Start with the cover off: one press, no lifting. Default `true` (there is a cover). */
  cover?: boolean;
  /** Can't be pressed. */
  disabled?: boolean;
  /** Called when the button is pressed. */
  onLaunch?: () => void;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<LaunchButtonLabels>;
}

/**
 * No. 068 · Launch Button. A big round button under a flip-up safety cover, for the one call to
 * action that matters. Lift the cover, then press: the button sinks and lights up.
 *
 * ```tsx
 * <LaunchButton label="Deploy" onLaunch={deploy} />
 * <LaunchButton label="Get started" href="/signup" />
 * ```
 */
export const LaunchButton = forwardRef<HTMLButtonElement, LaunchButtonProps>(function LaunchButton(
  { label = "Launch", href, cover = true, disabled, onLaunch, tone = "plain", labels, ...base },
  ref,
) {
  const say = words(LABELS, labels);
  const [open, setOpen] = useState(!cover);
  const [lit, setLit] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const go = safeHref(href);

  const launch = () => {
    if (!open || disabled) return;
    setLit(true);
    onLaunch?.();
    if (go) timer.current = window.setTimeout(() => window.location.assign(go), 450);
  };

  return (
    <div {...root("launch-button", { ...base, tone })} data-open={open || undefined} data-lit={lit || undefined} data-covered={cover || undefined}>
      <div className="bk-lb-plate">
        <span className="bk-lb-well" aria-hidden="true" />
        <button
          ref={ref}
          type="button"
          className="bk-lb-button"
          onClick={launch}
          disabled={disabled}
          aria-disabled={!open || undefined}
          tabIndex={open ? undefined : -1}
        >
          <span className="bk-lb-cap" aria-hidden="true" />
          <span className="bk-sr">{label}</span>
        </button>
        {cover ? (
          <button
            type="button"
            className="bk-lb-cover"
            aria-pressed={open}
            aria-label={open ? say.lower : say.lift}
            onClick={() => setOpen(!open)}
            disabled={disabled}
          >
            <span className="bk-lb-lid" aria-hidden="true" />
          </button>
        ) : null}
      </div>
      <span className="bk-lb-label" aria-hidden="true" style={{ "--bk-lb-fit": fit(label, 12) } as BragStyle}>
        {label}
      </span>
      <span className="bk-sr" role="status">
        {lit ? say.launched : ""}
      </span>
    </div>
  );
});
