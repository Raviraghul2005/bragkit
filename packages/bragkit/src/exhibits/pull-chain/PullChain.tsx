"use client";

import { forwardRef, useRef, useState, type PointerEvent } from "react";
import { root, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";
import { prefersReducedMotion } from "../../internal/hooks";
import { mergeRefs, useControlled, type FieldProps } from "../../internal/form";

export interface PullChainProps extends BaseProps, ToneProps, FieldProps {
  /** The lamp is lit. With it the lamp follows the prop; without it, it keeps its own state. */
  checked?: boolean;
  /** Lit at the start when `checked` is not given. Default `true`. */
  defaultChecked?: boolean;
  /** Called with the new state after a pull. For a dark mode switch: `on` is light mode. */
  onChange?: (on: boolean) => void;
  /** The switch's name for screen readers. Default "Light". */
  label?: string;
  /** What a form sends when the lamp is lit (under `name`). Default "on". */
  value?: string;
}

/** How far the chain has to be pulled, in px, before letting go switches the lamp. */
const PULL_TO_SWITCH = 22;
/** The longest it stretches, in px. */
const MAX_PULL = 56;

/**
 * No. 062 · Pull Chain. A pendant lamp with a beaded pull chain: a switch, made for dark mode.
 * Pull the chain down (or click it, or press Space): it stretches, snaps back up, and the bulb
 * clicks on or off. It changes nothing on the page itself; switch your theme in onChange.
 * Underneath it is a real checkbox with the switch role, so it works in forms too.
 *
 * ```tsx
 * <PullChain label="Light" checked={theme === "light"} onChange={(on) => setTheme(on ? "light" : "dark")} />
 * ```
 */
export const PullChain = forwardRef<HTMLInputElement, PullChainProps>(function PullChain(
  { checked, defaultChecked = true, onChange, label = "Light", value = "on", name, disabled, required, onBlur, tone = "plain", ...base },
  ref,
) {
  const [on, setOn] = useControlled(checked, defaultChecked, true, onChange);
  const input = useRef<HTMLInputElement>(null);
  const [pull, setPull] = useState(0);
  const [snaps, setSnaps] = useState(0);
  // A click yanks the chain from rest; letting go after a drag springs it back from where it was.
  const [kind, setKind] = useState<"click" | "release">("click");
  const start = useRef<{ y: number; moved: boolean } | null>(null);

  const flip = (how: "click" | "release" = "click") => {
    if (disabled) return;
    setOn(!on);
    setKind(how);
    if (!prefersReducedMotion()) setSnaps((n) => n + 1);
  };

  const down = (e: PointerEvent<HTMLSpanElement>) => {
    if (disabled || e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = { y: e.clientY, moved: false };
  };
  const move = (e: PointerEvent<HTMLSpanElement>) => {
    const s = start.current;
    if (!s) return;
    const dy = Math.max(0, e.clientY - s.y);
    if (dy > 3) s.moved = true;
    // Past the switch point the chain gets stiffer, like a spring near its end.
    setPull(dy < PULL_TO_SWITCH ? dy : Math.min(MAX_PULL, PULL_TO_SWITCH + (dy - PULL_TO_SWITCH) * 0.45));
  };
  const up = () => {
    const s = start.current;
    if (!s) return;
    start.current = null;
    const pulled = pull;
    setPull(0);
    // A click (no drag) pulls it too.
    if (!s.moved) flip("click");
    else if (pulled >= PULL_TO_SWITCH) flip("release");
  };

  return (
    <div
      {...root("pull-chain", { ...base, tone })}
      data-on={on || undefined}
      data-disabled={disabled || undefined}
      data-held={pull > 0 || undefined}
      style={{ ...base.style, "--bk-pc-pull": `${pull}px` } as BragStyle}
    >
      <span className="bk-pc-cord" aria-hidden="true" />
      <span key={`l${snaps}`} className="bk-pc-lamp" data-snap={snaps > 0 || undefined} aria-hidden="true">
        <span className="bk-pc-beam" />
        <span className="bk-pc-glow" />
        <span className="bk-pc-shade" />
        <span className="bk-pc-lining" />
        <span className="bk-pc-socket" />
        <span className="bk-pc-bulb">
          <span className="bk-pc-filament" />
          <span className="bk-pc-glint" />
        </span>
      </span>
      <span className="bk-pc-chain-wrap">
        <span key={snaps} className="bk-pc-chain" data-snap={snaps > 0 ? kind : undefined}>
          <span className="bk-pc-beads" aria-hidden="true" />
          <span className="bk-pc-pull" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
            <span className="bk-pc-knob" aria-hidden="true" />
          </span>
        </span>
      </span>
      <input
        ref={mergeRefs(ref, input)}
        className="bk-pc-input"
        type="checkbox"
        role="switch"
        aria-label={label}
        name={name}
        value={value}
        checked={on}
        disabled={disabled}
        required={required}
        onBlur={onBlur}
        onChange={() => flip()}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            flip();
          }
        }}
      />
    </div>
  );
});
