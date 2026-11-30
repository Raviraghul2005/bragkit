"use client";

import { forwardRef, useEffect, useId, useRef, useState } from "react";
import { clamp, root, words, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";
import { mergeRefs, useControlled, type FieldProps } from "../../internal/form";

export type LockStatus = "locked" | "open" | "wrong";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface CombinationLockLabels {
  /** Announced when it opens. */
  open: string;
  /** Announced when the code is wrong. */
  wrong: string;
}

const LABELS: CombinationLockLabels = { open: "Unlocked", wrong: "Wrong code, try again" };

export interface CombinationLockProps extends BaseProps, ToneProps, FieldProps {
  /** How many digits. Default 6, from 3 to 8. */
  length?: number;
  /** The code typed so far. With it the lock follows the prop; without it, it keeps its own. */
  value?: string;
  defaultValue?: string;
  /** Called with the digits after every change. */
  onChange?: (value: string) => void;
  /** Called once all the digits are in. Check the code here. */
  onComplete?: (value: string) => void;
  /** Open, wrong or locked. Set it after you check the code on your server. */
  status?: LockStatus;
  /** For demos and simple gates: the right code, checked in the browser. Never put a real secret here. */
  code?: string;
  /** The field's name for screen readers. Default "Code". */
  label?: string;
  /** Put the cursor in it when the page loads. */
  autoFocus?: boolean;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<CombinationLockLabels>;
}

/**
 * No. 063 · Combination Lock. A one-time code input on a lock with number rollers. Type or paste
 * the code and each roller turns to its digit; when the last one is in, the shackle springs open
 * (or the lock shakes if the code is wrong).
 *
 * Underneath is one real text input with `autocomplete="one-time-code"`, so phones offer the code
 * from a text message, and paste works.
 *
 * ```tsx
 * <CombinationLock onComplete={(code) => verify(code).then(setStatus)} status={status} />
 * ```
 */
export const CombinationLock = forwardRef<HTMLInputElement, CombinationLockProps>(function CombinationLock(
  {
    length = 6,
    value,
    defaultValue,
    onChange,
    onComplete,
    status,
    code,
    label = "Code",
    name,
    disabled,
    required,
    onBlur,
    autoFocus,
    tone = "plain",
    labels,
    ...base
  },
  ref,
) {
  const say = words(LABELS, labels);
  const n = Math.round(clamp(length, 3, 8));
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [typed, setTyped] = useControlled(value, defaultValue, "", onChange);
  const clean = typed.replace(/\D/g, "").slice(0, n);
  const [checked, setChecked] = useState<LockStatus>("locked");
  const [shakes, setShakes] = useState(0);
  const [focused, setFocused] = useState(false);
  const state: LockStatus = status ?? checked;

  // Check a built-in code, and tell the page when the code is complete.
  const last = useRef("");
  useEffect(() => {
    if (clean.length < n) {
      last.current = "";
      if (!status) setChecked("locked");
      return;
    }
    if (last.current === clean) return;
    last.current = clean;
    onComplete?.(clean);
    if (code !== undefined) setChecked(clean === code ? "open" : "wrong");
  }, [clean, n, code]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (state === "wrong") {
      setShakes((s) => s + 1);
      input.current?.select();
    }
  }, [state]);

  return (
    <div
      {...root("combination-lock", { ...base, tone })}
      style={{ ...base.style, "--bk-cl-w": `${Math.min(2.1, 13.2 / n).toFixed(2)}em` } as BragStyle}
      data-status={state}
      data-disabled={disabled || undefined}
      data-focus={focused || undefined}
    >
      <span className="bk-cl-shackle" aria-hidden="true" />
      <div key={shakes} className="bk-cl-body" data-shake={shakes > 0 && state === "wrong" ? "" : undefined}>
        <span className="bk-cl-rollers" aria-hidden="true">
          {Array.from({ length: n }, (_, i) => {
            const d = clean[i];
            const at = d === undefined ? 0 : Number(d) + 1;
            const current = focused && clean.length < n && i === clean.length;
            return (
              <span key={i} className="bk-cl-roller" data-current={current || undefined} style={{ "--bk-cl-at": at } as BragStyle}>
                <span className="bk-cl-strip">
                  <span>–</span>
                  {"0123456789".split("").map((c) => (
                    <span key={c}>{c}</span>
                  ))}
                </span>
              </span>
            );
          })}
        </span>
        <input
          ref={mergeRefs(ref, input)}
          id={`${id}-code`}
          className="bk-cl-input"
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern={`\\d{${n}}`}
          maxLength={n}
          aria-label={label}
          name={name}
          value={clean}
          disabled={disabled}
          required={required}
          autoFocus={autoFocus}
          spellCheck={false}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false);
            onBlur?.();
          }}
          onChange={(e) => setTyped(e.target.value.replace(/\D/g, "").slice(0, n))}
        />
      </div>
      <span className="bk-sr" role="status">
        {state === "open" ? say.open : state === "wrong" ? say.wrong : ""}
      </span>
    </div>
  );
});
