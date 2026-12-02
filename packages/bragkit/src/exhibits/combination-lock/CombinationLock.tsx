"use client";

import { forwardRef, useEffect, useId, useRef, useState } from "react";
import { clamp, fill, root, words, type BaseProps, type BragStyle, withColor } from "../../internal/base";
import { mergeRefs, useControlled, type FieldProps } from "../../internal/form";

export type LockStatus = "locked" | "open" | "wrong";
/** What can be typed: digits (the usual), letters, or both. */
export type CodeCharset = "digits" | "letters" | "both";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface CombinationLockLabels {
  /** Above the boxes. */
  label: string;
  /** Shown and announced when the code is right. */
  open: string;
  /** Shown and announced when the code is wrong (unless you pass `error`). */
  wrong: string;
  /** The resend button, when there is an onResend. */
  resend: string;
  /** The resend button while waiting. {seconds} is the time left. */
  resendIn: string;
  /** The line under the label when you pass `sentTo`. {to} is where the code went. */
  sentTo: string;
}

const LABELS: CombinationLockLabels = {
  label: "Enter the code",
  open: "Code accepted",
  wrong: "That code is not right. Try again.",
  resend: "Resend code",
  resendIn: "Resend in {seconds}s",
  sentTo: "We sent a code to {to}.",
};

export interface CombinationLockProps extends BaseProps, FieldProps {
  /** How many characters. Default 6, from 3 to 8. */
  length?: number;
  /** `digits` (default), `letters` or `both`. Digits bring up the number keyboard on phones. */
  charset?: CodeCharset;
  /** The code typed so far. With it the input follows the prop; without it, it keeps its own. */
  value?: string;
  defaultValue?: string;
  /** Called with the code after every change. */
  onChange?: (value: string) => void;
  /** Called once every box is filled. Check the code here. */
  onComplete?: (value: string) => void;
  /** Open (right), wrong or locked (waiting). Set it after you check the code on your server. */
  status?: LockStatus;
  /** A message under the boxes, shown as an error. Overrides the "wrong" words. */
  error?: string;
  /** For demos and simple gates: the right code, checked in the browser. Never put a real secret here. */
  code?: string;
  /** A line under the label: "We sent a 6-digit code to sam@example.com." */
  description?: string;
  /** Where the code was sent, such as an email address or a phone number. Without a `description`, the line under the label says "We sent a code to {sentTo}." */
  sentTo?: string;
  /** Shows each typed character as a dot. */
  mask?: boolean;
  /** Shows a Resend code button that calls this. */
  onResend?: () => void;
  /** Set false to hide the Resend button even when there is an onResend. Default true. */
  resend?: boolean;
  /** Seconds the Resend button waits after a press. Default 30. */
  resendDelay?: number;
  /** A gap in the middle (123 456). Default true for 6 and 8. */
  split?: boolean;
  /** Put the cursor in it when the page loads. */
  autoFocus?: boolean;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<CombinationLockLabels>;
  /** The label above the boxes. Default "Enter the code" (also `labels.label`). */
  label?: string;
}

const ALLOWED: Record<CodeCharset, RegExp> = { digits: /[^0-9]/g, letters: /[^a-zA-Z]/g, both: /[^0-9a-zA-Z]/g };

/**
 * No. 063 · Combination Lock. A one-time code input: a row of boxes, one per character, with a
 * label, a hint, an error and a resend button. The object is a combination lock: each digit rolls
 * into its box like a lock roller, and a little padlock springs open when the code is right.
 *
 * Underneath is one real text input with `autocomplete="one-time-code"`, so phones offer the code
 * from a text message, and pasting the whole code works.
 *
 * ```tsx
 * <CombinationLock description="We sent a code to sam@example.com." onComplete={(code) => verify(code).then(setStatus)} status={status} onResend={resend} />
 * ```
 */
export const CombinationLock = forwardRef<HTMLInputElement, CombinationLockProps>(function CombinationLock(
  {
    length = 6,
    charset = "digits",
    value,
    defaultValue,
    onChange,
    onComplete,
    status,
    error,
    code,
    description: given,
    sentTo,
    mask = false,
    onResend,
    resend = true,
    resendDelay = 30,
    split,
    label,
    name,
    disabled,
    required,
    onBlur,
    autoFocus,
    labels,
    ...base
  },
  ref,
) {
  const say = words(LABELS, { ...labels, ...(label ? { label } : {}) });
  const description = given ?? (sentTo ? fill(say.sentTo, { to: sentTo }) : undefined);
  const n = Math.round(clamp(length, 3, 8));
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const tidy = (s: string) => (charset === "digits" ? s : s.toUpperCase()).replace(ALLOWED[charset], "").slice(0, n);
  const [typed, setTyped] = useControlled(value, defaultValue, "", onChange);
  const clean = tidy(typed);
  const [checked, setChecked] = useState<LockStatus>("locked");
  const [shakes, setShakes] = useState(0);
  const [focused, setFocused] = useState(false);
  const [wait, setWait] = useState(0);
  const state: LockStatus = error ? "wrong" : (status ?? checked);
  const gap = split ?? (n === 6 || n === 8);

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
    if (code !== undefined) setChecked(clean.toUpperCase() === code.toUpperCase() ? "open" : "wrong");
  }, [clean, n, code]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (state === "wrong") {
      setShakes((s) => s + 1);
      input.current?.select();
    }
  }, [state]);

  // The resend button counts down before it can be pressed again.
  useEffect(() => {
    if (wait <= 0) return;
    const t = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);

  const message = state === "wrong" ? error || say.wrong : state === "open" ? say.open : "";

  return (
    <div
      {...root("combination-lock", base)}
      style={{ ...withColor(base), "--bk-cl-n": n } as BragStyle}
      data-status={state}
      data-disabled={disabled || undefined}
      data-focus={focused || undefined}
      data-charset={charset}
    >
      <div className="bk-cl-head">
        <span className="bk-cl-padlock" aria-hidden="true">
          <span className="bk-cl-mini-shackle" />
          <span className="bk-cl-mini-body" />
        </span>
        <label className="bk-cl-label" htmlFor={`${id}-code`}>
          {say.label}
        </label>
      </div>
      {description ? (
        <p className="bk-cl-desc" id={`${id}-desc`}>
          {description}
        </p>
      ) : null}
      {/* The shake restarts by switching between two names, so the input is never re-mounted and keeps focus. */}
      <div className="bk-cl-body" data-shake={shakes > 0 && state === "wrong" ? (shakes % 2 ? "a" : "b") : undefined}>
        <span className="bk-cl-rollers" aria-hidden="true">
          {Array.from({ length: n }, (_, i) => {
            const ch = clean[i];
            const at = ch === undefined ? 0 : charset === "digits" ? Number(ch) + 1 : 1;
            const current = focused && clean.length < n && i === clean.length;
            return (
              <span
                key={i}
                className="bk-cl-roller"
                data-current={current || undefined}
                data-filled={ch !== undefined || undefined}
                data-split={gap && i === n / 2 ? "" : undefined}
                style={{ "--bk-cl-at": at } as BragStyle}
              >
                <span className="bk-cl-strip">
                  <span>{mask ? "" : "–"}</span>
                  {charset === "digits" ? (
                    "0123456789".split("").map((c) => <span key={c}>{mask ? "•" : c}</span>)
                  ) : (
                    <span key={ch ?? ""}>{ch === undefined ? "" : mask ? "•" : ch}</span>
                  )}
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
          inputMode={charset === "digits" ? "numeric" : "text"}
          autoComplete="one-time-code"
          autoCapitalize={charset === "digits" ? undefined : "characters"}
          pattern={charset === "digits" ? `\\d{${n}}` : `[0-9A-Za-z]{${n}}`}
          maxLength={n}
          name={name}
          value={clean}
          disabled={disabled}
          required={required}
          autoFocus={autoFocus}
          spellCheck={false}
          aria-invalid={state === "wrong" || undefined}
          aria-describedby={[description ? `${id}-desc` : "", message ? `${id}-msg` : ""].filter(Boolean).join(" ") || undefined}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false);
            onBlur?.();
          }}
          onChange={(e) => setTyped(tidy(e.target.value))}
        />
      </div>
      <div className="bk-cl-foot">
        <p className="bk-cl-msg" id={`${id}-msg`} role={state === "wrong" ? "alert" : "status"}>
          {message}
        </p>
        {onResend && resend ? (
          <button
            type="button"
            className="bk-cl-resend"
            disabled={disabled || wait > 0}
            onClick={() => {
              onResend();
              setWait(Math.max(0, Math.round(resendDelay)));
            }}
          >
            {wait > 0 ? fill(say.resendIn, { seconds: wait }) : say.resend}
          </button>
        ) : null}
      </div>
    </div>
  );
});
