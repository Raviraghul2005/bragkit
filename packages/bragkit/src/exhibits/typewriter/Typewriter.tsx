"use client";

import { useEffect, useRef, useState } from "react";
import { clamp, root, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";
import { useIsoLayoutEffect, useReveal } from "../../internal/hooks";

export interface TypewriterProps extends BaseProps, ToneProps {
  /** What gets typed. Line breaks are kept. */
  text?: string;
  /** Letters per second. Default 32. */
  speed?: number;
  /** Called when the last letter is typed. */
  onComplete?: () => void;
  /** Type it out when it comes into view (default), or show it finished straight away. */
  animate?: boolean;
}

const DEFAULT_TEXT = "Your order is on its way. It left the warehouse this morning and should reach you on Thursday.";

/**
 * No. 045 · Typewriter. A sheet of paper in a typewriter. The text types itself out, the carriage
 * moving along as it goes and feeding the paper up a line at a time.
 *
 * ```tsx
 * <Typewriter text={answer} onComplete={() => setDone(true)} />
 * ```
 */
export function Typewriter({ text = DEFAULT_TEXT, speed = 32, onComplete, animate = true, tone = "plain", ...base }: TypewriterProps) {
  const [ref, phase] = useReveal<HTMLDivElement>();
  // How many letters are typed. Null: all of them, the finished state (server, reduced motion, done).
  const [typed, setTyped] = useState<number | null>(null);
  const paper = useRef<HTMLDivElement>(null);
  const ghost = useRef<HTMLDivElement>(null);
  const caret = useRef<HTMLSpanElement>(null);
  const done = useRef(onComplete);
  done.current = onComplete;

  // Start typing when it comes into view, and again whenever the text changes after that.
  useIsoLayoutEffect(() => {
    if (!animate || phase !== "run" || !text) return;
    setTyped(0);
  }, [phase, text, animate]);

  useEffect(() => {
    if (typed === null) return;
    if (typed >= text.length) {
      const t = window.setTimeout(() => {
        setTyped(null);
        done.current?.();
      }, 500);
      return () => window.clearTimeout(t);
    }
    // A little pause after punctuation and at the end of a line, like a real typist.
    const ch = text[typed - 1];
    const pause = ch === "\n" ? 260 : /[.,;:!?]/.test(ch ?? "") ? 140 : 0;
    const t = window.setTimeout(() => setTyped(typed + 1), 1000 / clamp(speed, 4, 120) + pause);
    return () => window.clearTimeout(t);
  }, [typed, text, speed]);

  // Move the carriage: the paper slides left as the line fills, and feeds up a line at a time.
  useIsoLayoutEffect(() => {
    const p = paper.current;
    if (!p) return;
    if (typed === null || !caret.current || !ghost.current) {
      p.style.removeProperty("--bk-tw-x");
      p.style.removeProperty("--bk-tw-y");
      return;
    }
    const lh = caret.current.offsetHeight || 1;
    const x = caret.current.offsetLeft - ghost.current.offsetWidth / 2;
    const y = ghost.current.offsetHeight - (caret.current.offsetTop + lh);
    p.style.setProperty("--bk-tw-x", `${(-x * 0.3).toFixed(1)}px`);
    p.style.setProperty("--bk-tw-y", `${Math.max(0, y).toFixed(1)}px`);
  }, [typed]);

  const shown = typed === null ? text : text.slice(0, typed);

  return (
    <div {...root("typewriter", { ...base, tone })} ref={ref} data-typing={typed !== null || undefined}>
      <div className="bk-tw-stage">
        <div className="bk-tw-paper" ref={paper}>
          <div className="bk-tw-ghost" ref={ghost} aria-hidden="true">
            {text}
          </div>
          <div className="bk-tw-typed" aria-hidden="true">
            {shown}
            <span className="bk-tw-caret" ref={caret}>
              {"​"}
            </span>
          </div>
        </div>
      </div>
      <div className="bk-tw-machine" aria-hidden="true">
        <span className="bk-tw-bail" />
        <span className="bk-tw-platen" style={{ "--bk-tw-turn": typed ?? 0 } as BragStyle} />
        <span className="bk-tw-guide" />
        <span className="bk-tw-body" />
      </div>
      <span className="bk-sr">{text}</span>
    </div>
  );
}
