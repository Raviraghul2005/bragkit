"use client";

import { useEffect, useId, useState } from "react";
import { fill, root, words, type BaseProps, type ToneProps } from "../../internal/base";

export interface ClipboardItem {
  label: string;
  done?: boolean;
  /** A small line under the label. */
  note?: string;
}

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface ClipboardLabels {
  /** `{done}` and `{total}` are filled in. */
  count: string;
  allDone: string;
}

const LABELS: ClipboardLabels = { count: "{done} of {total} done", allDone: "All done" };

export interface ClipboardProps extends BaseProps, ToneProps {
  /** At the top of the sheet. Default "Getting started". */
  title?: string;
  items?: ClipboardItem[];
  /** Called with every item after one is ticked or unticked, and the index that changed. */
  onChange?: (items: ClipboardItem[], index: number) => void;
  /** The items can be read but not ticked. Default `false`. */
  readOnly?: boolean;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<ClipboardLabels>;
}

const DEFAULT_ITEMS: ClipboardItem[] = [
  { label: "Create your account", done: true },
  { label: "Add a profile photo" },
  { label: "Invite a teammate" },
];

/**
 * No. 051 · Clipboard. A checklist on a clipboard. Ticking an item draws a pen check beside it and
 * strikes the line through.
 *
 * ```tsx
 * <Clipboard title="Getting started" items={steps} onChange={(items) => save(items)} />
 * ```
 */
export function Clipboard({
  title = "Getting started",
  items = DEFAULT_ITEMS,
  onChange,
  readOnly = false,
  tone = "plain",
  labels,
  ...base
}: ClipboardProps) {
  const say = words(LABELS, labels);
  const id = useId();
  const [list, setList] = useState(items);
  // A list written straight into the page is a new array on every redraw; only a real change of
  // the items replaces what the visitor ticked.
  const key = JSON.stringify(items.map((it) => [it.label, Boolean(it.done), it.note ?? ""]));
  useEffect(() => setList(items), [key]); // eslint-disable-line react-hooks/exhaustive-deps

  const toggle = (i: number) => {
    if (readOnly) return;
    const next = list.map((it, j) => (j === i ? { ...it, done: !it.done } : it));
    setList(next);
    onChange?.(next, i);
  };

  const done = list.filter((it) => it.done).length;
  const all = list.length > 0 && done === list.length;

  return (
    <div {...root("clipboard", { ...base, tone })} data-all={all || undefined}>
      <div className="bk-cb-board">
        <span className="bk-cb-clip" aria-hidden="true" />
        <div className="bk-cb-sheet">
          <div className="bk-cb-head">
            <span className="bk-cb-title" id={`${id}t`}>
              {title}
            </span>
            <span className="bk-cb-count" aria-live="polite">
              {all ? say.allDone : fill(say.count, { done, total: list.length })}
            </span>
          </div>
          <ul className="bk-cb-list" aria-labelledby={`${id}t`}>
            {list.map((it, i) => (
              <li key={`${it.label}-${i}`} data-done={it.done || undefined}>
                <label className="bk-cb-item">
                  <input type="checkbox" checked={Boolean(it.done)} disabled={readOnly} onChange={() => toggle(i)} />
                  <span className="bk-cb-box" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path pathLength={1} d="M4.5 12.8c1.6 1.2 3 2.9 4.3 5.2 2.4-5.4 5.9-9.6 10.9-13.2" />
                    </svg>
                  </span>
                  <span className="bk-cb-text">
                    <span className="bk-cb-label">
                      <span>{it.label}</span>
                    </span>
                    {it.note ? <span className="bk-cb-note">{it.note}</span> : null}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
