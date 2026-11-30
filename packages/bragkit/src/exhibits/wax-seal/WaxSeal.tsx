"use client";

import { forwardRef, useState } from "react";
import { root, words, type BaseProps, type ToneProps } from "../../internal/base";
import { useControlled } from "../../internal/form";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface WaxSealLabels {
  /** The button's name. */
  like: string;
}

const LABELS: WaxSealLabels = { like: "Like" };

export interface WaxSealProps extends BaseProps, ToneProps {
  /** Liked. With it the seal follows the prop; without it, it keeps its own state. */
  pressed?: boolean;
  /** Liked at the start when `pressed` is not given. Default `false`. */
  defaultPressed?: boolean;
  /** Called with the new state. */
  onChange?: (pressed: boolean) => void;
  /** How many likes, shown beside the seal. The seal adds or takes one as it is pressed. Leave it out to show none. */
  count?: number;
  disabled?: boolean;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<WaxSealLabels>;
}

/**
 * No. 085 · Wax Seal. A like or favourite button as a wax seal. Press it and the seal comes down
 * into a puddle of red wax and leaves a heart pressed into it; press again and the seal comes away.
 *
 * ```tsx
 * <WaxSeal pressed={liked} onChange={setLiked} count={likes} />
 * ```
 */
export const WaxSeal = forwardRef<HTMLButtonElement, WaxSealProps>(function WaxSeal(
  { pressed, defaultPressed = false, onChange, count, disabled, tone = "plain", labels, ...base },
  ref,
) {
  const say = words(LABELS, labels);
  const [on, setOn] = useControlled(pressed, defaultPressed, false, onChange);
  const [fresh, setFresh] = useState(false);
  const start = useState(on)[0];
  // The count you pass is for the state the page loaded with; the seal adds or takes one from there.
  const shown = typeof count === "number" && Number.isFinite(count) ? Math.max(0, count + (on === start ? 0 : on ? 1 : -1)) : null;

  return (
    <div {...root("wax-seal", { ...base, tone })} data-on={on || undefined} data-fresh={fresh || undefined}>
      <button
        ref={ref}
        type="button"
        className="bk-ws-button"
        aria-pressed={on}
        aria-label={shown === null ? say.like : `${say.like}, ${shown}`}
        disabled={disabled}
        onClick={() => {
          setFresh(true);
          setOn(!on);
        }}
      >
        <span className="bk-ws-paper" aria-hidden="true">
          <svg className="bk-ws-outline" viewBox="0 0 24 24">
            <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
          </svg>
        </span>
        <span key={on ? "on" : "off"} className="bk-ws-wax" aria-hidden="true">
          <span className="bk-ws-drip" />
          <span className="bk-ws-face">
            <svg viewBox="0 0 24 24">
              <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
            </svg>
          </span>
        </span>
      </button>
      {shown !== null ? (
        <span key={shown} className="bk-ws-count" aria-hidden="true">
          {shown.toLocaleString("en-US")}
        </span>
      ) : null}
    </div>
  );
});
