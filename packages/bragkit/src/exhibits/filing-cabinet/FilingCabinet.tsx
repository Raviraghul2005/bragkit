"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import { root, type BaseProps, type ToneProps } from "../../internal/base";

export interface FilingItem {
  question: string;
  answer: ReactNode;
}

const ITEMS: FilingItem[] = [
  { question: "Is there a free plan?", answer: "Yes. One project is free for as long as you like." },
  { question: "Can I cancel any time?", answer: "Yes. Cancel from your account page and you won't be charged again." },
  { question: "Do you offer refunds?", answer: "Within 14 days of paying, for any reason. Email us and we'll send it back." },
];

export interface FilingCabinetProps extends BaseProps, ToneProps {
  /** One drawer per question, top to bottom. */
  items?: FilingItem[];
  /** The drawer open at the start. Default 0 (the first); -1 for none. */
  defaultOpen?: number;
  /** Only one drawer open at a time. Default `true`. */
  single?: boolean;
  /** Called when a drawer opens or closes. */
  onToggle?: (index: number, open: boolean) => void;
  /** The heading level of each question. Default 3. */
  level?: 2 | 3 | 4 | 5 | 6;
}

/**
 * No. 077 · Filing Cabinet. An FAQ (an accordion) as a steel filing cabinet: each question is a
 * labelled drawer, and opening it slides the drawer out with the answer filed inside.
 *
 * ```tsx
 * <FilingCabinet items={[{ question: "Is it free?", answer: "Yes. MIT licence." }]} />
 * ```
 */
export function FilingCabinet({ items = ITEMS, defaultOpen = 0, single = true, onToggle, level = 3, tone = "plain", ...base }: FilingCabinetProps) {
  const id = useId();
  const [open, setOpen] = useState<number[]>(defaultOpen >= 0 ? [defaultOpen] : []);
  // Only drawers the visitor opens slide; the one open at load is simply open.
  const [moved, setMoved] = useState(false);
  useEffect(() => setOpen(defaultOpen >= 0 ? [defaultOpen] : []), [defaultOpen]);
  const Heading = `h${level}` as "h3";

  const toggle = (i: number) => {
    const isOpen = open.includes(i);
    setMoved(true);
    setOpen(isOpen ? open.filter((x) => x !== i) : single ? [i] : [...open, i]);
    onToggle?.(i, !isOpen);
  };

  return (
    <div {...root("filing-cabinet", { ...base, tone })} data-moved={moved || undefined}>
      <div className="bk-fi-body">
        {items.map((item, i) => {
          const on = open.includes(i);
          return (
            <div key={i} className="bk-fi-drawer" data-open={on || undefined}>
              <Heading className="bk-fi-q">
                <button type="button" className="bk-fi-front" id={`${id}-q${i}`} aria-expanded={on} aria-controls={`${id}-a${i}`} onClick={() => toggle(i)}>
                  <span className="bk-fi-holder">
                    <span>{item.question}</span>
                  </span>
                  <span className="bk-fi-handle" aria-hidden="true" />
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
    </div>
  );
}
