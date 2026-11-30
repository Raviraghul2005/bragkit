"use client";

import { forwardRef, useId, useState, type FormEvent, type KeyboardEvent } from "react";
import { root, words, type BaseProps, type ToneProps } from "../../internal/base";
import { useControlled, type FieldProps } from "../../internal/form";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface TelegraphLabels {
  /** The field's label (read by screen readers, printed small on the form). */
  label: string;
  placeholder: string;
  /** The key's name. */
  send: string;
  /** Announced after sending. */
  sent: string;
}

const LABELS: TelegraphLabels = { label: "Message", placeholder: "Ask anything", send: "Send", sent: "Sent" };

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
  /** The text in the form. With it the form follows the prop; without it, it keeps its own. */
  value?: string;
  defaultValue?: string;
  /** Called with the text after every change. */
  onChange?: (value: string) => void;
  /** Called with the message when it is sent (the key, or Enter). The form clears itself. */
  onSend?: (message: string) => void;
  /** Longest message. */
  maxLength?: number;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<TelegraphLabels>;
}

/**
 * No. 091 · Telegraph. A chat input for AI apps as a telegram form and a telegraph key. Type, then
 * press the key (or Enter): the key taps down and the message goes out as a line of dots and
 * dashes along the bottom of the form. Shift and Enter makes a new line.
 *
 * ```tsx
 * <Telegraph onSend={(text) => ask(text)} disabled={thinking} />
 * ```
 */
export const Telegraph = forwardRef<HTMLTextAreaElement, TelegraphProps>(function Telegraph(
  { value, defaultValue, onChange, onSend, maxLength, name, disabled, required, onBlur, tone = "plain", labels, ...base },
  ref,
) {
  const say = words(LABELS, labels);
  const id = useId();
  const [text, setText] = useControlled(value, defaultValue, "", onChange);
  const [last, setLast] = useState("");
  const [sends, setSends] = useState(0);

  const send = () => {
    const message = text.trim();
    if (!message || disabled) return;
    setLast(morse(message));
    setSends((n) => n + 1);
    onSend?.(message);
    setText("");
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    send();
  };
  const onKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      send();
    }
  };

  return (
    <form {...root("telegraph", { ...base, tone })} onSubmit={submit} data-disabled={disabled || undefined}>
      <div className="bk-tg-form">
        <label className="bk-tg-label" htmlFor={`${id}-msg`}>
          {say.label}
        </label>
        <textarea
          ref={ref}
          id={`${id}-msg`}
          className="bk-tg-text"
          rows={2}
          name={name}
          value={text}
          maxLength={maxLength}
          placeholder={say.placeholder}
          disabled={disabled}
          required={required}
          onBlur={onBlur}
          onKeyDown={onKey}
          onChange={(e) => setText(e.target.value)}
        />
        <span className="bk-tg-wire" aria-hidden="true">
          {sends > 0 ? (
            <span key={sends} className="bk-tg-code">
              {last}
            </span>
          ) : null}
        </span>
      </div>
      <button type="submit" className="bk-tg-key" disabled={disabled || !text.trim()} aria-label={say.send}>
        <span key={sends} className="bk-tg-lever" data-tap={sends > 0 || undefined} aria-hidden="true">
          <span className="bk-tg-knob" />
        </span>
        <span className="bk-tg-base" aria-hidden="true" />
      </button>
      <span className="bk-sr" role="status">
        {sends > 0 ? say.sent : ""}
      </span>
    </form>
  );
});
