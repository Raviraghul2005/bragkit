"use client";

import { forwardRef, useEffect, useRef, useState } from "react";
import { root, words, type BaseProps, type ToneProps } from "../../internal/base";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface WalkieTalkieLabels {
  /** On the key. */
  hold: string;
  /** On the screen while idle. */
  ready: string;
  /** On the screen while held. */
  talking: string;
}

const LABELS: WalkieTalkieLabels = { hold: "Hold to talk", ready: "Ready", talking: "Talking" };

export interface WalkieTalkieProps extends BaseProps, ToneProps {
  /** Shown on the little screen. Default "CH 07". */
  channel?: string;
  /** Held down. With it the key follows the prop (for example while your app is recording); without it, it follows the press. */
  active?: boolean;
  /** Can't be pressed. */
  disabled?: boolean;
  /** Called when the key goes down (pointer, Space or Enter). Start recording here. */
  onPressStart?: () => void;
  /** Called when the key comes up, or the pointer leaves. Stop recording here. */
  onPressEnd?: () => void;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<WalkieTalkieLabels>;
}

/**
 * No. 047 · Walkie-Talkie. A push-to-talk key for voice input. Press and hold: the key sinks, the
 * lamp lights and the speaker grille pulses. It records nothing itself: start and stop your own
 * recording in onPressStart and onPressEnd.
 *
 * ```tsx
 * <WalkieTalkie onPressStart={startRecording} onPressEnd={stopAndSend} />
 * ```
 */
export const WalkieTalkie = forwardRef<HTMLButtonElement, WalkieTalkieProps>(function WalkieTalkie(
  { channel = "CH 07", active, disabled = false, onPressStart, onPressEnd, tone = "plain", labels, ...base },
  ref,
) {
  const say = words(LABELS, labels);
  const [held, setHeld] = useState(false);
  const down = useRef(false);
  const on = active ?? held;

  const start = () => {
    if (disabled || down.current) return;
    down.current = true;
    setHeld(true);
    onPressStart?.();
  };
  const end = () => {
    if (!down.current) return;
    down.current = false;
    setHeld(false);
    onPressEnd?.();
  };
  // Let go if the window loses focus mid-press, so the key never sticks down.
  useEffect(() => {
    window.addEventListener("blur", end);
    return () => window.removeEventListener("blur", end);
  });

  return (
    <div {...root("walkie-talkie", { ...base, tone })} data-on={on || undefined}>
      <span className="bk-wt-antenna" aria-hidden="true">
        <span className="bk-wt-waves" />
      </span>
      <div className="bk-wt-body">
        <span className="bk-wt-lamp" aria-hidden="true" />
        <span className="bk-wt-screen" aria-hidden="true">
          <span>{channel}</span>
          <span>{on ? say.talking : say.ready}</span>
        </span>
        <span className="bk-wt-grille" aria-hidden="true" />
        <button
          ref={ref}
          type="button"
          className="bk-wt-key"
          aria-pressed={on}
          disabled={disabled}
          onPointerDown={(e) => {
            if (e.button !== 0) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            start();
          }}
          onPointerUp={end}
          onPointerCancel={end}
          onLostPointerCapture={end}
          onKeyDown={(e) => {
            if ((e.key === " " || e.key === "Enter") && !e.repeat) {
              e.preventDefault();
              start();
            }
          }}
          onKeyUp={(e) => {
            if (e.key === " " || e.key === "Enter") end();
          }}
          onBlur={end}
          onContextMenu={(e) => e.preventDefault()}
        >
          {say.hold}
        </button>
      </div>
      <span className="bk-sr" role="status">
        {on ? say.talking : ""}
      </span>
    </div>
  );
});
