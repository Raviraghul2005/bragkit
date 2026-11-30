"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { clamp, fill, fit, root, words, type Variant, type BaseProps, type ToneProps, type BragStyle } from "../../internal/base";
import { prefersReducedMotion } from "../../internal/hooks";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface AdmissionTicketLabels {
  caption: string;
  admit: string;
  date: string;
  time: string;
  place: string;
  seat: string;
  /** The ticket number. `{number}` is filled in. */
  no: string;
  /** The stub's button, for keyboards and screen readers. */
  tear: string;
  /** Said once the stub is torn off. */
  torn: string;
}

const LABELS: AdmissionTicketLabels = {
  caption: "Admission",
  admit: "Admit one",
  date: "Date",
  time: "Doors",
  place: "Place",
  seat: "Seat",
  no: "No. {number}",
  tear: "Tear off the stub",
  torn: "Stub torn off",
};

export interface AdmissionTicketProps extends BaseProps, ToneProps {
  /** The event. Default "Spring Meetup". */
  title?: string;
  /** Printed as you write it: "12 April 2027". */
  date?: string;
  time?: string;
  place?: string;
  seat?: string;
  /** The ticket number. Default "000184". */
  number?: string;
  /** Starts torn, or tears it when it turns true. The ticket also tears itself when the stub is pulled. */
  torn?: boolean;
  /** Called when a visitor tears the stub off. */
  onTear?: () => void;
  /** `full` (default): the ticket and its stub. `compact`: the stub alone, for a wallet or a list of tickets. */
  variant?: Variant;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<AdmissionTicketLabels>;
}

/** How far the stub must be pulled, as a share of its width, before it tears. */
const TEAR_AT = 0.45;

/**
 * No. 027 · Admission Ticket. A paper ticket with a perforated stub. Drag the stub, or press it,
 * and it tears off along the perforation.
 *
 * ```tsx
 * <AdmissionTicket title="Spring Meetup" date="12 April 2027" onTear={checkIn} />
 * ```
 */
export function AdmissionTicket({
  title = "Spring Meetup",
  date = "12 April 2027",
  time = "18:30",
  place = "Hall B",
  seat,
  number = "000184",
  torn = false,
  onTear,
  tone = "plain",
  variant = "full",
  labels,
  ...base
}: AdmissionTicketProps) {
  const say = words(LABELS, labels);
  const [isTorn, setTorn] = useState(torn);
  // True only when this visitor tore it, so a ticket that starts torn does not play the fall.
  const [fell, setFell] = useState(false);
  const stub = useRef<HTMLButtonElement>(null);
  const drag = useRef<{ x: number; w: number; pull: number; moved: boolean } | null>(null);
  useEffect(() => setTorn(torn), [torn]);

  const setPull = (p: number) => stub.current?.style.setProperty("--bk-tk-pull", p.toFixed(3));

  const tear = () => {
    if (isTorn) return;
    setTorn(true);
    setFell(true);
    onTear?.();
  };

  const down = (e: PointerEvent<HTMLButtonElement>) => {
    if (isTorn || e.button !== 0 || prefersReducedMotion()) return;
    drag.current = { x: e.clientX, w: e.currentTarget.offsetWidth || 80, pull: 0, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.dataset.drag = "";
  };
  const move = (e: PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 4) d.moved = true;
    d.pull = clamp(dx / (d.w * 1.3), 0, 1);
    setPull(d.pull);
  };
  const up = (e: PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    drag.current = null;
    delete e.currentTarget.dataset.drag;
    if (!d) return;
    if (d.pull >= TEAR_AT) tear();
    else {
      setPull(0);
      if (d.moved) e.currentTarget.dataset.dragged = "";
    }
  };

  return (
    <div {...root("admission-ticket", { ...base, tone })} data-torn={isTorn || undefined} data-variant={variant}>
      <div className="bk-tk-ticket">
        <div className="bk-tk-main">
          <span className="bk-label">{say.caption}</span>
          <span className="bk-tk-title">{title}</span>
          <dl className="bk-tk-facts">
            {date ? (
              <div>
                <dt>{say.date}</dt>
                <dd>{date}</dd>
              </div>
            ) : null}
            {time ? (
              <div>
                <dt>{say.time}</dt>
                <dd>{time}</dd>
              </div>
            ) : null}
            {place ? (
              <div>
                <dt>{say.place}</dt>
                <dd>{place}</dd>
              </div>
            ) : null}
          </dl>
        </div>
        <button
          ref={stub}
          type="button"
          className="bk-tk-stub"
          data-fell={fell || undefined}
          disabled={isTorn}
          aria-label={say.tear}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          onClick={(e) => {
            // A drag that did not go far enough springs back; it is not a press.
            if (e.currentTarget.dataset.dragged !== undefined) {
              delete e.currentTarget.dataset.dragged;
              return;
            }
            tear();
          }}
        >
          <span className="bk-tk-admit" aria-hidden="true">
            {say.admit}
          </span>
          {seat ? (
            <span className="bk-tk-seat" aria-hidden="true" style={{ "--bk-tk-fit": fit(seat, 4, 2) } as BragStyle}>
              <small>{say.seat}</small>
              {seat}
            </span>
          ) : null}
          <span className="bk-tk-no" aria-hidden="true">
            {fill(say.no, { number })}
          </span>
        </button>
      </div>
      <span className="bk-sr" aria-live="polite">
        {isTorn ? say.torn : ""}
      </span>
    </div>
  );
}
