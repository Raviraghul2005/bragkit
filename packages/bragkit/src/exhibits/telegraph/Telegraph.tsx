"use client";

import { forwardRef, useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { root, words, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";
import { mergeRefs, useControlled, type FieldProps } from "../../internal/form";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface TelegraphLabels {
  /** The field's name for screen readers (printed small on the form in the full finish). */
  label: string;
  placeholder: string;
  /** The send button. */
  send: string;
  /** The stop button, while an answer is coming. */
  stop: string;
  /** The attach button. */
  attach: string;
  /** Under the box: how to send. Empty to hide it. */
  hint: string;
  /** Announced after sending. */
  sent: string;
}

const LABELS: TelegraphLabels = {
  label: "Message",
  placeholder: "Ask anything",
  send: "Send",
  stop: "Stop",
  attach: "Attach a file",
  hint: "Enter to send, Shift + Enter for a new line",
  sent: "Sent",
};

const MORSE: Record<string, string> = {
  a: ".-",
  b: "-...",
  c: "-.-.",
  d: "-..",
  e: ".",
  f: "..-.",
  g: "--.",
  h: "....",
  i: "..",
  j: ".---",
  k: "-.-",
  l: ".-..",
  m: "--",
  n: "-.",
  o: "---",
  p: ".--.",
  q: "--.-",
  r: ".-.",
  s: "...",
  t: "-",
  u: "..-",
  v: "...-",
  w: ".--",
  x: "-..-",
  y: "-.--",
  z: "--..",
  "0": "-----",
  "1": ".----",
  "2": "..---",
  "3": "...--",
  "4": "....-",
  "5": ".....",
  "6": "-....",
  "7": "--...",
  "8": "---..",
  "9": "----.",
};

/** The first letters of a message in Morse code, as dots and dashes with gaps between letters. */
export function morse(text: string, letters = 8): string {
  return [...text.toLowerCase()]
    .filter((c) => MORSE[c])
    .slice(0, letters)
    .map((c) => MORSE[c].replace(/\./g, "·").replace(/-/g, "–"))
    .join("  ");
}

export interface TelegraphProps extends BaseProps, ToneProps, FieldProps {
  /** The text in the box. With it the box follows the prop; without it, it keeps its own. */
  value?: string;
  defaultValue?: string;
  /** Called with the text after every change. */
  onChange?: (value: string) => void;
  /** Called with the message when it is sent (the button, or Enter). The box clears itself. */
  onSend?: (message: string) => void;
  /** An answer is coming: sending waits, and the send button becomes Stop. You can keep typing. */
  busy?: boolean;
  /** Called by the Stop button while busy. */
  onStop?: () => void;
  /** Shows an attach button that calls this. */
  onAttach?: () => void;
  /** Your own controls in the bar under the text, such as a model picker. */
  toolbar?: ReactNode;
  /** Longest message. A count shows once it is nearly full. */
  maxLength?: number;
  /** How tall the box grows before it scrolls, in lines. Default 8. */
  maxRows?: number;
  /** Put the cursor in it when the page loads. */
  autoFocus?: boolean;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<TelegraphLabels>;
}

/**
 * No. 091 · Telegraph. The message box of an AI chat: a box that grows as you type, a send button
 * inside it, Enter to send and Shift + Enter for a new line, Stop while an answer is coming, and
 * room for an attach button and your own controls. The finish is a telegraph: sending taps the
 * message out as a line of dots and dashes along the bottom edge. `finish="full"` is a telegram
 * form with a telegraph key as the send button.
 *
 * ```tsx
 * <Telegraph onSend={(text) => ask(text)} busy={streaming} onStop={stop} toolbar={<ModelPicker />} />
 * ```
 */
export const Telegraph = forwardRef<HTMLTextAreaElement, TelegraphProps>(function Telegraph(
  { value, defaultValue, onChange, onSend, busy = false, onStop, onAttach, toolbar, maxLength, maxRows = 8, autoFocus, name, disabled, required, onBlur, tone = "plain", labels, ...base },
  ref,
) {
  const say = words(LABELS, labels);
  const id = useId();
  const box = useRef<HTMLTextAreaElement>(null);
  const [text, setText] = useControlled(value, defaultValue, "", onChange);
  const [last, setLast] = useState("");
  const [sends, setSends] = useState(0);

  // The box grows with its text (CSS field-sizing where the browser has it; this everywhere else).
  useEffect(() => {
    const el = box.current;
    if (!el || (typeof CSS !== "undefined" && CSS.supports?.("field-sizing", "content"))) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [text]);

  const send = () => {
    const message = text.trim();
    if (!message || disabled || busy) return;
    setLast(morse(message, 14));
    setSends((n) => n + 1);
    onSend?.(message);
    setText("");
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (busy) onStop?.();
    else send();
  };
  const onKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      send();
    }
  };
  const near = maxLength ? text.length >= maxLength * 0.8 : false;
  const canSend = !disabled && (busy ? Boolean(onStop) : Boolean(text.trim()));

  return (
    <form {...root("telegraph", { ...base, tone })} onSubmit={submit} data-disabled={disabled || undefined} data-busy={busy || undefined} style={{ ...base.style, "--bk-tg-rows": maxRows } as BragStyle}>
      <div className="bk-tg-form">
        <label className="bk-tg-label" htmlFor={`${id}-msg`}>
          {say.label}
        </label>
        <textarea
          ref={mergeRefs(ref, box)}
          id={`${id}-msg`}
          className="bk-tg-text"
          rows={1}
          name={name}
          value={text}
          maxLength={maxLength}
          placeholder={say.placeholder}
          disabled={disabled}
          required={required}
          autoFocus={autoFocus}
          aria-describedby={say.hint ? `${id}-hint` : undefined}
          onBlur={onBlur}
          onKeyDown={onKey}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="bk-tg-bar">
          {onAttach ? (
            <button type="button" className="bk-tg-tool" onClick={() => onAttach()} disabled={disabled} aria-label={say.attach}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21 11.5l-8.6 8.6a5 5 0 01-7.1-7.1l8.6-8.6a3.3 3.3 0 014.7 4.7l-8.6 8.6a1.7 1.7 0 01-2.4-2.4l8-8" />
              </svg>
            </button>
          ) : null}
          {toolbar ? <div className="bk-tg-toolbar">{toolbar}</div> : null}
          {maxLength && near ? (
            <span className="bk-tg-count" aria-live="polite">
              {text.length} / {maxLength}
            </span>
          ) : null}
          <button type="submit" className="bk-tg-key" disabled={!canSend} aria-label={busy ? say.stop : say.send}>
            <svg className="bk-tg-icon" viewBox="0 0 24 24" aria-hidden="true">
              {busy ? <rect x="7" y="7" width="10" height="10" rx="1.5" /> : <path d="M12 19V5M5.5 11.5L12 5l6.5 6.5" />}
            </svg>
            <span key={sends} className="bk-tg-lever" data-tap={sends > 0 || undefined} aria-hidden="true">
              <span className="bk-tg-knob" />
            </span>
            <span className="bk-tg-base" aria-hidden="true" />
          </button>
        </div>
        <span className="bk-tg-wire" aria-hidden="true">
          {sends > 0 ? (
            <span key={sends} className="bk-tg-code">
              {last}
            </span>
          ) : null}
        </span>
      </div>
      {say.hint ? (
        <p className="bk-tg-hint" id={`${id}-hint`}>
          {say.hint}
        </p>
      ) : null}
      <span className="bk-sr" role="status">
        {sends > 0 ? say.sent : ""}
      </span>
    </form>
  );
});
