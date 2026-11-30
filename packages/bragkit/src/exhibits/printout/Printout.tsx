"use client";

import { root, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";
import { useReveal } from "../../internal/hooks";

export interface PrintoutProps extends BaseProps, ToneProps {
  /** The answer. Pass the text so far while it streams in; blank lines start a new paragraph. */
  text?: string;
  /** Still printing: the print head sits at the end of the text. Default `false`. */
  streaming?: boolean;
  /** Printed small at the top of the sheet, and the answer's name for screen readers. Default "Answer". */
  label?: string;
}

const TEXT =
  "Here is a short plan for your launch.\n\nWeek one: write the landing page and open the waitlist.\n\nWeek two: invite the first fifty people and ask each of them one question.";

/**
 * No. 082 · Printout. An AI answer on continuous dot-matrix paper, with feed holes down both edges
 * and pale green bars. While the answer streams in, the print head rides at the end of the text;
 * an answer that is already there prints in line by line when it comes into view.
 *
 * ```tsx
 * <Printout text={answer} streaming={!done} />
 * ```
 */
export function Printout({ text = TEXT, streaming = false, label = "Answer", tone = "plain", ...base }: PrintoutProps) {
  const [ref, phase] = useReveal<HTMLElement>();
  const paragraphs = text.split(/\n\s*\n/);

  return (
    <article
      {...root("printout", { ...base, tone })}
      ref={ref}
      data-phase={streaming ? "static" : phase}
      data-streaming={streaming || undefined}
      aria-label={label}
      aria-busy={streaming || undefined}
    >
      <div className="bk-po-sheet">
        <span className="bk-po-label" aria-hidden="true">
          {label}
        </span>
        <div className="bk-po-text">
          {paragraphs.map((p, i) => (
            <p key={i} style={{ "--bk-po-i": i } as BragStyle}>
              {p}
              {streaming && i === paragraphs.length - 1 ? <span className="bk-po-head" aria-hidden="true" /> : null}
            </p>
          ))}
        </div>
        <span className="bk-po-tear" aria-hidden="true" />
      </div>
    </article>
  );
}
