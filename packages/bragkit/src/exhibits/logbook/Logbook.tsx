"use client";

import { root, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";
import { useReveal } from "../../internal/hooks";

export interface LogEntry {
  /** As you want it typed: "30 Nov 2026". */
  date: string;
  /** The version or the headline: "v3.0". */
  title: string;
  /** What changed, one line each. */
  items?: string[];
}

const ENTRIES: LogEntry[] = [
  { date: "30 Nov", title: "v3.0", items: ["New: lamp switch for dark mode", "New: waitlist ticket machine"] },
  { date: "12 Nov", title: "v2.4", items: ["Faster first load", "Fixed the date picker on Safari"] },
  { date: "28 Oct", title: "v2.3", items: ["Team accounts"] },
];

export interface LogbookProps extends BaseProps, ToneProps {
  /** Newest first. */
  entries?: LogEntry[];
  /** How many of the newest entries type themselves in when the page comes into view. Default 1. */
  fresh?: number;
  /** The title on the page, and its heading. Default "Changelog". */
  title?: string;
  /** The title's heading level. Default 2. */
  level?: 1 | 2 | 3 | 4 | 5 | 6;
}

/**
 * No. 098 · Logbook. A changelog as a typed page in a logbook. When it comes into view the newest
 * entries type themselves in, line by line, as if on a typewriter.
 *
 * ```tsx
 * <Logbook entries={releases} fresh={1} />
 * ```
 */
export function Logbook({ entries = ENTRIES, fresh = 1, title = "Changelog", level = 2, tone = "plain", ...base }: LogbookProps) {
  const [ref, phase] = useReveal<HTMLElement>();
  const Heading = `h${level}` as "h2";
  let line = 0;

  return (
    <section {...root("logbook", { ...base, tone })} ref={ref} data-phase={phase}>
      <div className="bk-lb2-page">
        <Heading className="bk-lb2-title">{title}</Heading>
        <ol className="bk-lb2-entries">
          {entries.map((e, i) => {
            const typing = i < fresh;
            const lines = [e.title, ...(e.items ?? [])];
            const start = line;
            if (typing) line += lines.length;
            return (
              <li key={`${e.date}-${e.title}-${i}`} className="bk-lb2-entry" data-typing={typing || undefined}>
                <span className="bk-lb2-date">{e.date}</span>
                <div className="bk-lb2-body">
                  <strong className="bk-lb2-line" style={{ "--bk-lb2-l": start, "--bk-lb2-n": e.title.length } as BragStyle}>
                    {e.title}
                  </strong>
                  {e.items?.length ? (
                    <ul>
                      {e.items.map((it, k) => (
                        <li key={k} className="bk-lb2-line" style={{ "--bk-lb2-l": start + k + 1, "--bk-lb2-n": it.length } as BragStyle}>
                          {it}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
