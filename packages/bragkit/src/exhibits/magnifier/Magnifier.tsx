"use client";

import { forwardRef, useId, useRef, useState, type FormEvent } from "react";
import { root, words, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";
import { useControlled, type FieldProps } from "../../internal/form";
import { useIsoLayoutEffect } from "../../internal/hooks";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface MagnifierLabels {
  label: string;
  placeholder: string;
}

const LABELS: MagnifierLabels = { label: "Search", placeholder: "Search the shop" };

export interface MagnifierProps extends BaseProps, ToneProps, FieldProps {
  /** The search text. With it the field follows the prop; without it, it keeps its own. */
  value?: string;
  defaultValue?: string;
  /** Called with the text after every change (search as you type here). */
  onChange?: (value: string) => void;
  /** Called with the text when the visitor presses Enter. */
  onSearch?: (query: string) => void;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<MagnifierLabels>;
}

/**
 * No. 092 · Magnifier. A search field with a magnifying glass lying on it. As you type, the glass
 * slides along to the end of your words and enlarges the last letters under the lens.
 *
 * ```tsx
 * <Magnifier onChange={setQuery} onSearch={(q) => router.push(`/search?q=${q}`)} />
 * ```
 */
export const Magnifier = forwardRef<HTMLInputElement, MagnifierProps>(function Magnifier(
  { value, defaultValue, onChange, onSearch, name = "q", disabled, required, onBlur, tone = "plain", labels, ...base },
  ref,
) {
  const say = words(LABELS, labels);
  const id = useId();
  const [text, setText] = useControlled(value, defaultValue, "", onChange);
  const mirror = useRef<HTMLSpanElement>(null);
  const field = useRef<HTMLSpanElement>(null);
  const [at, setAt] = useState(0);

  // Where the end of the text is, measured with a hidden copy in the same font.
  useIsoLayoutEffect(() => {
    const m = mirror.current;
    const f = field.current;
    if (!m || !f) return;
    const room = f.clientWidth;
    setAt(Math.min(m.offsetWidth, Math.max(0, room - 8)));
  }, [text]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    onSearch?.(text);
  };

  return (
    <form
      {...root("magnifier", { ...base, tone })}
      role="search"
      onSubmit={submit}
      style={{ ...base.style, "--bk-mg-at": `${at}px` } as BragStyle}
      data-empty={!text || undefined}
    >
      <label className="bk-sr" htmlFor={`${id}-q`}>
        {say.label}
      </label>
      <span className="bk-mg-paper" ref={field}>
        <input
          ref={ref}
          id={`${id}-q`}
          className="bk-mg-input"
          type="search"
          name={name}
          value={text}
          placeholder={say.placeholder}
          autoComplete="off"
          disabled={disabled}
          required={required}
          onBlur={onBlur}
          onChange={(e) => setText(e.target.value)}
        />
        <span ref={mirror} className="bk-mg-mirror" aria-hidden="true">
          {text}
        </span>
        <span className="bk-mg-glass" aria-hidden="true">
          <span className="bk-mg-lens">
            <span className="bk-mg-zoom">{text || say.placeholder}</span>
          </span>
          <span className="bk-mg-handle" />
        </span>
      </span>
    </form>
  );
});
