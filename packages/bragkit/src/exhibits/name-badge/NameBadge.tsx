"use client";

import { useState } from "react";
import { fit, root, type BaseProps, type ToneProps, type BragStyle } from "../../internal/base";
import { tiltToward, untilt } from "../../internal/hooks";

export interface NameBadgeProps extends BaseProps, ToneProps {
  /** The first name, printed large. Default "Sam". */
  name?: string;
  /** The rest of the name, under it. */
  surname?: string;
  /** A job or a role: "Designer". */
  role?: string;
  company?: string;
  /** The event, in the band at the top. Default "Spring Meetup 2027". */
  event?: string;
  /** The kind of pass, in the strip at the bottom: "Speaker", "Attendee", "Crew". */
  kind?: string;
}

/**
 * No. 028 · Name Badge. A conference badge in a clear sleeve on a lanyard. It tilts toward the
 * pointer and swings when tapped.
 *
 * ```tsx
 * <NameBadge name="Sam" surname="Rivera" role="Designer" company="Northwind" kind="Speaker" />
 * ```
 */
export function NameBadge({
  name = "Sam",
  surname,
  role,
  company,
  event = "Spring Meetup 2027",
  kind = "Attendee",
  tone = "plain",
  ...base
}: NameBadgeProps) {
  const [swings, setSwings] = useState(0);

  return (
    <div {...root("name-badge", { ...base, tone })}>
      <span className="bk-nb-lanyard" aria-hidden="true">
        <span className="bk-nb-strap bk-nb-strap-l" />
        <span className="bk-nb-strap bk-nb-strap-r" />
      </span>
      <div
        className="bk-nb-swing"
        data-swing={swings === 0 ? undefined : swings % 2 ? "a" : "b"}
        onPointerDown={() => setSwings((n) => n + 1)}
      >
        <span className="bk-nb-clip" aria-hidden="true" />
        <div
          className="bk-nb-sleeve"
          onPointerMove={(e) => e.pointerType === "mouse" && tiltToward(e.currentTarget, e, 8)}
          onPointerLeave={(e) => untilt(e.currentTarget)}
        >
          <div className="bk-nb-card">
            <span className="bk-nb-event">{event}</span>
            <span className="bk-nb-who">
              <span className="bk-nb-name" style={{ "--bk-nb-fit": fit(name, 8, 2) } as BragStyle}>
                {name}
              </span>
              {surname ? <span className="bk-nb-surname">{surname}</span> : null}
            </span>
            {role || company ? (
              <span className="bk-nb-work">
                {role ? <span>{role}</span> : null}
                {company ? <span className="bk-nb-company">{company}</span> : null}
              </span>
            ) : null}
            {kind ? <span className="bk-nb-kind">{kind}</span> : null}
          </div>
          <span className="bk-nb-glare" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
