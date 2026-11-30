"use client";

import { forwardRef, useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { fit, root, words, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";
import { prefersReducedMotion } from "../../internal/hooks";
import { useControlled, type FieldProps } from "../../internal/form";

export interface RolodexCard {
  /** What the form sends. */
  value: string;
  /** Written large on the card. */
  label: string;
  /** A smaller line under it. */
  note?: string;
}

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface RolodexLabels {
  previous: string;
  next: string;
}

const LABELS: RolodexLabels = { previous: "Previous card", next: "Next card" };

const CARDS: RolodexCard[] = [
  { value: "ams", label: "Amsterdam", note: "Netherlands" },
  { value: "ber", label: "Berlin", note: "Germany" },
  { value: "cph", label: "Copenhagen", note: "Denmark" },
  { value: "dub", label: "Dublin", note: "Ireland" },
  { value: "edi", label: "Edinburgh", note: "Scotland" },
  { value: "flr", label: "Florence", note: "Italy" },
  { value: "lis", label: "Lisbon", note: "Portugal" },
  { value: "par", label: "Paris", note: "France" },
];

export interface RolodexProps extends BaseProps, ToneProps, FieldProps {
  /** The cards, in the order they turn. Alphabetical works best: typing a letter jumps to it. */
  options?: RolodexCard[];
  /** The chosen card's value. With it the rolodex follows the prop; without it, it keeps its own. */
  value?: string;
  /** The card at the front at the start when `value` is not given. Default: the first. */
  defaultValue?: string;
  /** Called with the new value. */
  onChange?: (value: string) => void;
  /** The list's name for screen readers. Default "City". */
  label?: string;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<RolodexLabels>;
}

/**
 * No. 075 · Rolodex. A select as a rotary card file: the chosen card stands at the front and the
 * cards flip forward or back to reach another. Arrow keys flip one card, Page Up and Down five, and
 * typing a letter flips through to the first card that starts with it.
 *
 * ```tsx
 * <Rolodex label="City" options={cities} value={city} onChange={setCity} name="city" />
 * ```
 */
export const Rolodex = forwardRef<HTMLDivElement, RolodexProps>(function Rolodex(
  { options = CARDS, value, defaultValue, onChange, label = "City", name, disabled, required, onBlur, tone = "plain", labels, ...base },
  ref,
) {
  const say = words(LABELS, labels);
  const id = useId();
  const [chosen, setChosen] = useControlled(value, defaultValue, options[0]?.value ?? "", onChange);
  const target = Math.max(
    0,
    options.findIndex((o) => o.value === chosen),
  );
  // The card on show walks toward the chosen one, one flip at a time.
  const [shown, setShown] = useState(target);
  const [dir, setDir] = useState<1 | -1>(1);
  const typed = useRef({ text: "", at: 0 });

  useEffect(() => {
    if (shown === target) return;
    if (prefersReducedMotion()) {
      setShown(target);
      return;
    }
    const step = target > shown ? 1 : -1;
    setDir(step);
    const gap = Math.abs(target - shown);
    const t = window.setTimeout(() => setShown((s) => s + step), gap > 4 ? 45 : 110);
    return () => window.clearTimeout(t);
  }, [target, shown]);

  const go = (i: number) => {
    if (disabled || !options.length) return;
    const n = Math.max(0, Math.min(options.length - 1, i));
    setChosen(options[n].value);
  };

  const onKey = (e: KeyboardEvent) => {
    const map: Record<string, number> = {
      ArrowDown: target + 1,
      ArrowRight: target + 1,
      ArrowUp: target - 1,
      ArrowLeft: target - 1,
      PageDown: target + 5,
      PageUp: target - 5,
      Home: 0,
      End: options.length - 1,
    };
    if (e.key in map) {
      e.preventDefault();
      go(map[e.key]);
      return;
    }
    if (e.key.length === 1 && /\S/.test(e.key)) {
      const now = Date.now();
      const text = (now - typed.current.at < 700 ? typed.current.text : "") + e.key.toLowerCase();
      typed.current = { text, at: now };
      const hit = options.findIndex((o) => o.label.toLowerCase().startsWith(text));
      if (hit >= 0) go(hit);
    }
  };

  const card = options[shown];
  const behind = [1, 2, 3].map((k) => options[shown + k]).filter(Boolean);

  return (
    <div {...root("rolodex", { ...base, tone })} data-disabled={disabled || undefined}>
      <span className="bk-rx-label" id={`${id}-label`}>
        {label}
      </span>
      <div className="bk-rx-file">
        <button
          type="button"
          className="bk-rx-knob"
          data-side="left"
          aria-label={say.previous}
          onClick={() => go(target - 1)}
          disabled={disabled || target === 0}
          tabIndex={-1}
        />
        <div
          ref={ref}
          className="bk-rx-wheel"
          role="listbox"
          tabIndex={disabled ? -1 : 0}
          aria-labelledby={`${id}-label`}
          aria-activedescendant={`${id}-o${target}`}
          aria-disabled={disabled || undefined}
          aria-required={required || undefined}
          onKeyDown={onKey}
          onBlur={onBlur}
        >
          {/* The tops of the next cards, standing behind the front one. */}
          {behind.map((c, k) => (
            <span key={c.value} className="bk-rx-back" style={{ "--bk-rx-k": k + 1 } as BragStyle} aria-hidden="true">
              <i>{c.label.charAt(0)}</i>
            </span>
          ))}
          {card ? (
            <span key={shown} className="bk-rx-card" data-dir={dir} aria-hidden="true" onClick={() => go(target + 1)}>
              <i className="bk-rx-tab">{card.label.charAt(0)}</i>
              <b style={{ "--bk-rx-fit": fit(card.label, 11) } as BragStyle}>{card.label}</b>
              {card.note ? <small>{card.note}</small> : null}
            </span>
          ) : null}
          <span className="bk-sr">
            {options.map((o, i) => (
              <span key={o.value} id={`${id}-o${i}`} role="option" aria-selected={i === target}>
                {o.label}
                {o.note ? `, ${o.note}` : ""}
              </span>
            ))}
          </span>
        </div>
        <button
          type="button"
          className="bk-rx-knob"
          data-side="right"
          aria-label={say.next}
          onClick={() => go(target + 1)}
          disabled={disabled || target >= options.length - 1}
          tabIndex={-1}
        />
        <span className="bk-rx-stand" aria-hidden="true" />
      </div>
      {name ? <input type="hidden" name={name} value={chosen} /> : null}
    </div>
  );
});
