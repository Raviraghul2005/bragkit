"use client";

import { forwardRef, useEffect, useRef, useState } from "react";
import { fill, fit, root, words, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";
import { copyText } from "../../internal/copy";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface RubberStampLabels {
  /** The button's name for screen readers; `{text}` is filled in. */
  copy: string;
  /** Stamped in ink after copying. */
  copied: string;
  /** Stamped when the browser did not allow copying. */
  failed: string;
}

const LABELS: RubberStampLabels = { copy: "Copy {text}", copied: "Copied", failed: "Not copied" };

export interface RubberStampProps extends BaseProps, ToneProps {
  /** What to copy. Default "npm i bragkit". */
  text?: string;
  /** Show the text on the paper. Default `true`. Turn it off to use the stamp as a small copy button beside your own text. */
  showText?: boolean;
  /** How long the ink stays before the paper is clean again, in ms. Default 2400. 0 keeps it. */
  resetAfter?: number;
  /** Can't be pressed. */
  disabled?: boolean;
  /** Called after a press, with the text and whether it reached the clipboard. */
  onCopy?: (text: string, copied: boolean) => void;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<RubberStampLabels>;
}

/**
 * No. 064 · Rubber Stamp. A copy button. Press it: the rubber stamp comes down on the paper and
 * leaves "Copied" in ink, a little crooked, then lifts away.
 *
 * ```tsx
 * <RubberStamp text="npm i bragkit" onCopy={(text, ok) => track("copy", ok)} />
 * ```
 */
export const RubberStamp = forwardRef<HTMLButtonElement, RubberStampProps>(function RubberStamp(
  { text = "npm i bragkit", showText = true, resetAfter = 2400, disabled, onCopy, tone = "plain", labels, ...base },
  ref,
) {
  const say = words(LABELS, labels);
  const [result, setResult] = useState<null | boolean>(null);
  const [presses, setPresses] = useState(0);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const press = () => {
    setPresses((n) => n + 1);
    copyText(text).then((ok) => {
      setResult(ok);
      onCopy?.(text, ok);
      window.clearTimeout(timer.current);
      if (resetAfter > 0) timer.current = window.setTimeout(() => setResult(null), resetAfter);
    });
  };

  const mark = result === false ? say.failed : say.copied;

  return (
    <div {...root("rubber-stamp", { ...base, tone })} data-state={result === null ? "ready" : result ? "copied" : "failed"} data-text={showText || undefined}>
      <button ref={ref} type="button" className="bk-rs-button" onClick={press} disabled={disabled} aria-label={fill(say.copy, { text })}>
        <span className="bk-rs-paper" aria-hidden="true">
          {showText ? (
            <code className="bk-rs-text" style={{ "--bk-rs-fit": fit(text, 16) } as BragStyle}>
              {text}
            </code>
          ) : null}
          <span className="bk-rs-spot">
            {result !== null ? (
              <span key={presses} className="bk-rs-ink bk-inked" style={{ "--bk-rs-mfit": fit(mark, 8) } as BragStyle}>
                {mark}
              </span>
            ) : null}
          </span>
        </span>
        <span key={presses} className="bk-rs-stamp" data-pressed={presses > 0 || undefined} aria-hidden="true">
          <span className="bk-rs-knob" />
          <span className="bk-rs-neck" />
          <span className="bk-rs-block" />
          <span className="bk-rs-rubber" />
        </span>
      </button>
      <span className="bk-sr" role="status">
        {result === null ? "" : mark}
      </span>
    </div>
  );
});
