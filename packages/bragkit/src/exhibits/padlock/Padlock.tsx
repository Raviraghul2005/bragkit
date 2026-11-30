"use client";

import { forwardRef, useEffect, useId, useRef, useState } from "react";
import { root, words, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";
import { useControlled, type FieldProps } from "../../internal/form";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface PadlockLabels {
  label: string;
  empty: string;
  weak: string;
  fair: string;
  good: string;
  strong: string;
  show: string;
  hide: string;
}

const LABELS: PadlockLabels = {
  label: "Password",
  empty: "Type a password",
  weak: "Weak",
  fair: "Fair",
  good: "Good",
  strong: "Strong",
  show: "Show password",
  hide: "Hide password",
};

export interface PadlockProps extends BaseProps, ToneProps, FieldProps {
  /** The password. With it the field follows the prop; without it, it keeps its own. */
  value?: string;
  defaultValue?: string;
  /** Called with the password after every change. */
  onChange?: (value: string) => void;
  /** Called when the strength changes, from 0 (empty or weak) to 4 (strong). */
  onStrength?: (score: number) => void;
  /** Your own strength check, returning 0 to 4 (for example one built on zxcvbn). Default: a simple check of length and kinds of characters. */
  score?: (password: string) => number;
  /** Shortest allowed. Default 8. */
  minLength?: number;
  /** Default "new-password", so password managers offer to make one. Use "current-password" on a sign-in form. */
  autoComplete?: string;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<PadlockLabels>;
}

/**
 * A simple strength score from 0 to 4: length counts most, then mixing lower case, upper case,
 * digits and symbols. Good enough for a hint; use a real checker for rules that matter.
 */
export function strength(pw: string, min = 8): number {
  if (!pw) return 0;
  const kinds = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((r) => r.test(pw)).length;
  let s = 0;
  if (pw.length >= min) s += 1;
  if (pw.length >= min + 4) s += 1;
  if (kinds >= 2) s += 1;
  if (kinds >= 3 && pw.length >= min) s += 1;
  if (/^(.)\1+$/.test(pw) || /^(password|123456|qwerty)/i.test(pw)) s = Math.min(s, 1);
  return Math.max(pw.length ? 1 : 0, Math.min(4, s));
}

/**
 * No. 083 · Padlock. A password field with a padlock beside it. As the password gets stronger the
 * shackle comes down, notch by notch, and at full strength it clicks shut.
 *
 * ```tsx
 * <Padlock name="password" required onStrength={setScore} />
 * ```
 */
export const Padlock = forwardRef<HTMLInputElement, PadlockProps>(function Padlock(
  {
    value,
    defaultValue,
    onChange,
    onStrength,
    score,
    minLength = 8,
    autoComplete = "new-password",
    name,
    disabled,
    required,
    onBlur,
    tone = "plain",
    labels,
    ...base
  },
  ref,
) {
  const say = words(LABELS, labels);
  const id = useId();
  const [pw, setPw] = useControlled(value, defaultValue, "", onChange);
  const [shown, setShown] = useState(false);
  const s = Math.max(0, Math.min(4, Math.round(score ? score(pw) : strength(pw, minLength))));
  const word = [say.empty, say.weak, say.fair, say.good, say.strong][s];
  const told = useRef(s);
  useEffect(() => {
    if (told.current !== s) {
      told.current = s;
      onStrength?.(s);
    }
  }, [s, onStrength]);

  return (
    <div {...root("padlock", { ...base, tone })} data-score={s} style={{ ...base.style, "--bk-pl-s": s } as BragStyle}>
      <span className="bk-pl-lock" aria-hidden="true">
        <span className="bk-pl-shackle" />
        <span className="bk-pl-body">
          {[1, 2, 3, 4].map((n) => (
            <i key={n} data-on={s >= n || undefined} />
          ))}
        </span>
      </span>
      <span className="bk-pl-field">
        <label className="bk-pl-label" htmlFor={`${id}-pw`}>
          {say.label}
        </label>
        <span className="bk-pl-box">
          <input
            ref={ref}
            id={`${id}-pw`}
            className="bk-pl-input"
            type={shown ? "text" : "password"}
            name={name}
            value={pw}
            minLength={minLength}
            autoComplete={autoComplete}
            disabled={disabled}
            required={required}
            onBlur={onBlur}
            spellCheck={false}
            aria-describedby={`${id}-word`}
            onChange={(e) => setPw(e.target.value)}
          />
          <button
            type="button"
            className="bk-pl-eye"
            onClick={() => setShown(!shown)}
            aria-label={shown ? say.hide : say.show}
            aria-pressed={shown}
            disabled={disabled}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
              <circle cx="12" cy="12" r="3" />
              {shown ? null : <path d="M4 4l16 16" />}
            </svg>
          </button>
        </span>
        <span className="bk-pl-word" id={`${id}-word`} aria-live="polite">
          {word}
        </span>
      </span>
    </div>
  );
});
