"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { root, type BaseProps, type ToneProps } from "../../internal/base";

export interface FilingItem {
  question: string;
  /** Text or any React content: links, lists, a short paragraph. */
  answer: ReactNode;
  /** Sent to onToggle and used for the open state. Default: its place in the list. */
  id?: string;
}

const ITEMS: FilingItem[] = [
  { question: "Is there a free plan?", answer: "Yes. One project is free for as long as you like." },
  { question: "Can I cancel any time?", answer: "Yes. Cancel from your account page and you won't be charged again." },
  { question: "Do you offer refunds?", answer: "Within 14 days of paying, for any reason. Email us and we'll send it back." },
  { question: "Can I use it for client work?", answer: "Yes. Every plan includes commercial use." },
];

export interface FilingCabinetProps extends BaseProps, ToneProps {
  /** The questions, top to bottom. */
  items?: FilingItem[];
  /** The questions open at the start: an index, a list of indexes, or -1 for none. Default 0 (the first). */
  defaultOpen?: number | number[];
  /** The questions open now, by index. With it the list follows the prop; listen with onToggle. */
  open?: number[];
  /** Only one answer open at a time. Default `true`. */
  single?: boolean;
  /** Called when a question opens or closes: its index, whether it is now open, and its id. */
  onToggle?: (index: number, open: boolean, id: string) => void;
  /** Under the list, for example "Still have questions? <a>Write to us</a>". */
  footer?: ReactNode;
  /** The heading level of each question. Default 3. */
  level?: 2 | 3 | 4 | 5 | 6;
}

const asList = (v: number | number[] | undefined): number[] => (v === undefined ? [] : Array.isArray(v) ? v.filter((n) => n >= 0) : v >= 0 ? [v] : []);

/**
 * No. 077 · Filing Cabinet. An FAQ: a list of questions that open to show their answer. The
 * finish is a filing cabinet: each answer slides out like a drawer, and the chevron is a steel
 * drawer pull. `finish="full"` shows the whole steel cabinet, one drawer per question.
 *
 * ```tsx
 * <FilingCabinet items={[{ question: "Is it free?", answer: "Yes. MIT licence." }]} />
 * ```
 */
export function FilingCabinet({ items = ITEMS, defaultOpen = 0, open: openProp, single = true, onToggle, footer, level = 3, tone = "plain", ...base }: FilingCabinetProps) {
  const id = useId();
  const [own, setOwn] = useState<number[]>(() => asList(openProp ?? defaultOpen));
  const shown = openProp ?? own;
  // Only answers the visitor opens slide; the one open at load is simply open.
  const [moved, setMoved] = useState(false);
  const key = JSON.stringify(defaultOpen);
  useEffect(() => setOwn(asList(defaultOpen)), [key]); // eslint-disable-line react-hooks/exhaustive-deps
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const Heading = `h${level}` as "h3";

  const toggle = (i: number) => {
    const isOpen = shown.includes(i);
    setMoved(true);
    setOwn(isOpen ? shown.filter((x) => x !== i) : single ? [i] : [...shown, i]);
    onToggle?.(i, !isOpen, items[i]?.id ?? String(i));
  };

  // Up and Down move between questions, Home and End go to the first and last (the accordion pattern).
  const move = (e: KeyboardEvent, i: number) => {
    const to = e.key === "ArrowDown" ? i + 1 : e.key === "ArrowUp" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? items.length - 1 : -2;
    if (to === -2) return;
    e.preventDefault();
    buttons.current[(to + items.length) % items.length]?.focus();
  };

  return (
    <div {...root("filing-cabinet", { ...base, tone })} data-moved={moved || undefined}>
      <div className="bk-fi-body">
        {items.map((item, i) => {
          const on = shown.includes(i);
          return (
            <div key={item.id ?? i} className="bk-fi-drawer" data-open={on || undefined}>
              <Heading className="bk-fi-q">
                <button
                  ref={(el) => {
                    buttons.current[i] = el;
                  }}
                  type="button"
                  className="bk-fi-front"
                  id={`${id}-q${i}`}
                  aria-expanded={on}
                  aria-controls={`${id}-a${i}`}
                  onClick={() => toggle(i)}
                  onKeyDown={(e) => move(e, i)}
                >
                  <span className="bk-fi-holder">
                    <span>{item.question}</span>
                  </span>
                  <span className="bk-fi-handle" aria-hidden="true">
                    <svg viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 6l4 4 4-4" />
                    </svg>
                  </span>
                </button>
              </Heading>
              <div className="bk-fi-inside" id={`${id}-a${i}`} role="region" aria-labelledby={`${id}-q${i}`} hidden={!on}>
                <div className="bk-fi-folder">
                  <span className="bk-fi-tab" aria-hidden="true" />
                  <div className="bk-fi-answer">{item.answer}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <span className="bk-fi-feet" aria-hidden="true" />
      {footer ? <div className="bk-fi-footer">{footer}</div> : null}
    </div>
  );
}
