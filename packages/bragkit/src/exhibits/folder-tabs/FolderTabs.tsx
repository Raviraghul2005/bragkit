"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { root, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";
import { useControlled } from "../../internal/form";

export interface FolderTab {
  /** On the folder's tab. Keep it short. */
  label: string;
  /** What is in the folder. */
  content: ReactNode;
  /** The key for value and onChange. Default: the label. */
  value?: string;
}

const TABS: FolderTab[] = [
  { label: "Overview", content: "Everything you need to start, on one page." },
  { label: "Features", content: "Real form controls, page sections and AI pieces, each one an object." },
  { label: "Pricing", content: "Free and open source. MIT licence." },
];

export interface FolderTabsProps extends BaseProps, ToneProps {
  /** Two to five folders, back to front. */
  tabs?: FolderTab[];
  /** The open folder's value. With it the tabs follow the prop; without it, they keep their own. */
  value?: string;
  /** The folder open at the start. Default: the first. */
  defaultValue?: string;
  /** Called with the newly opened folder's value. */
  onChange?: (value: string) => void;
  /** The tab list's name for screen readers. */
  label?: string;
}

const keyOf = (t: FolderTab) => t.value ?? t.label;

/**
 * No. 086 · Folder Tabs. Tabs as a stack of manila folders, each tab at its own place along the
 * top. Choose one and its folder slides out of the stack and drops in front.
 *
 * The tabs pattern: a tab list, arrow keys and Home / End move between tabs and open them, and
 * the open folder is the tab panel.
 *
 * ```tsx
 * <FolderTabs tabs={[{ label: "Overview", content: <Overview /> }, { label: "Specs", content: <Specs /> }]} />
 * ```
 */
export function FolderTabs({ tabs = TABS, value, defaultValue, onChange, label, tone = "plain", ...base }: FolderTabsProps) {
  const id = useId();
  const list = tabs.slice(0, 5);
  const [open, setOpen] = useControlled(value, defaultValue, list[0] ? keyOf(list[0]) : "", onChange);
  const [pulls, setPulls] = useState(0);
  const strip = useRef<HTMLDivElement>(null);
  const index = Math.max(
    0,
    list.findIndex((t) => keyOf(t) === open),
  );

  const choose = (i: number, focus = false) => {
    const t = list[i];
    if (!t) return;
    if (keyOf(t) !== open) setPulls((n) => n + 1);
    setOpen(keyOf(t));
    if (focus) strip.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[i]?.focus();
  };

  const onKey = (e: KeyboardEvent) => {
    const n = list.length;
    const map: Record<string, number> = { ArrowRight: (index + 1) % n, ArrowLeft: (index - 1 + n) % n, Home: 0, End: n - 1 };
    if (e.key in map) {
      e.preventDefault();
      choose(map[e.key], true);
    }
  };

  const current = list[index];

  return (
    <div {...root("folder-tabs", { ...base, tone })} style={{ ...base.style, "--bk-ft-n": list.length } as BragStyle}>
      <div ref={strip} className="bk-ft-tabs" role="tablist" aria-label={label} onKeyDown={onKey}>
        {list.map((t, i) => {
          const on = i === index;
          return (
            <button
              key={keyOf(t)}
              type="button"
              role="tab"
              id={`${id}-t${i}`}
              aria-selected={on}
              aria-controls={`${id}-p`}
              tabIndex={on ? 0 : -1}
              className="bk-ft-tab"
              data-on={on || undefined}
              style={{ "--bk-ft-i": i } as BragStyle}
              onClick={() => choose(i)}
            >
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>
      <div className="bk-ft-stack">
        <span className="bk-ft-back" aria-hidden="true" />
        <span className="bk-ft-back" aria-hidden="true" />
        <div
          key={pulls}
          className="bk-ft-folder"
          id={`${id}-p`}
          role="tabpanel"
          aria-labelledby={`${id}-t${index}`}
          tabIndex={0}
          data-pull={pulls > 0 || undefined}
        >
          {current?.content}
        </div>
      </div>
    </div>
  );
}
