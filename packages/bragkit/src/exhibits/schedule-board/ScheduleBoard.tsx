"use client";

import { root, words, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";
import { useReveal } from "../../internal/hooks";

export interface ScheduleItem {
  /** "09:30". */
  time: string;
  title: string;
  /** Where: "Hall B". */
  place?: string;
  /** `now`, `next` or `done`, or your own short word. */
  status?: string;
}

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface ScheduleBoardLabels {
  time: string;
  session: string;
  status: string;
  now: string;
  next: string;
  done: string;
}

const LABELS: ScheduleBoardLabels = { time: "Time", session: "Session", status: "Status", now: "Now", next: "Next", done: "Done" };

export interface ScheduleBoardProps extends BaseProps, ToneProps {
  items?: ScheduleItem[];
  /** The heading on the board: "Today", "Main stage". Default "Today". */
  caption?: string;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<ScheduleBoardLabels>;
}

const DEFAULT_ITEMS: ScheduleItem[] = [
  { time: "09:30", title: "Doors and coffee", place: "Foyer", status: "done" },
  { time: "10:00", title: "Opening talk", place: "Hall A", status: "now" },
  { time: "11:15", title: "Designing for slow networks", place: "Hall B", status: "next" },
];

/**
 * No. 030 · Schedule Board. An event's programme as a departures board. The rows flip in one
 * after another; the session on now has a lit lamp.
 *
 * ```tsx
 * <ScheduleBoard caption="Main stage" items={[{ time: "10:00", title: "Opening talk", status: "now" }]} />
 * ```
 */
export function ScheduleBoard({ items = DEFAULT_ITEMS, caption = "Today", tone = "plain", labels, ...base }: ScheduleBoardProps) {
  const say = words(LABELS, labels);
  const [ref, phase] = useReveal<HTMLDivElement>();
  const word = (s?: string) => (s === "now" ? say.now : s === "next" ? say.next : s === "done" ? say.done : s ?? "");

  return (
    <div {...root("schedule-board", { ...base, tone })} ref={ref} data-phase={phase}>
      <div className="bk-sb-board">
        <div className="bk-sb-head">
          <span className="bk-sb-caption">{caption}</span>
        </div>
        <table className="bk-sb-table">
          <thead>
            <tr>
              <th scope="col">{say.time}</th>
              <th scope="col">{say.session}</th>
              <th scope="col">{say.status}</th>
            </tr>
          </thead>
          <tbody>
            {items.map((it, i) => (
              <tr key={`${it.time}-${i}`} data-status={it.status} style={{ "--bk-sb-i": i } as BragStyle}>
                <td className="bk-sb-time">{it.time}</td>
                <td className="bk-sb-what">
                  <span className="bk-sb-title">{it.title}</span>
                  {it.place ? <span className="bk-sb-place">{it.place}</span> : null}
                </td>
                <td className="bk-sb-status">
                  {it.status ? (
                    <span className="bk-sb-chip">
                      <span className="bk-sb-lamp" aria-hidden="true" />
                      {word(it.status)}
                    </span>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
