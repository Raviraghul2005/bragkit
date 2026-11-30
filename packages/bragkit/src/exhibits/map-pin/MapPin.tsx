"use client";

import { useState } from "react";
import { clamp, fill, root, safeHref, words, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";
import { useReveal } from "../../internal/hooks";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface MapPinLabels {
  /** The pin's button. `{place}` is filled in. */
  drop: string;
}

const LABELS: MapPinLabels = { drop: "Drop the pin on {place} again" };

export interface MapPinProps extends BaseProps, ToneProps {
  /** The place, on the label by the pin. Default "Studio". */
  place?: string;
  /** A small line under it: an address, opening hours. */
  note?: string;
  /** Makes the label a link, for example to a map service. */
  href?: string;
  /** Where the pin sits across the map, 0 to 100. Default 46. */
  x?: number;
  /** Where the pin sits down the map, 0 to 100. Default 52. */
  y?: number;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<MapPinLabels>;
}

/**
 * No. 042 · Map Pin. A push pin on a paper map pinned to cork. The pin drops in with a bounce and
 * its label unfolds. The map is drawn, not a real one.
 *
 * ```tsx
 * <MapPin place="Our studio" note="14 Mill Lane" href="https://maps.example.com/?q=..." />
 * ```
 */
export function MapPin({ place = "Studio", note, href, x = 46, y = 52, tone = "plain", labels, ...base }: MapPinProps) {
  const say = words(LABELS, labels);
  const [ref, phase] = useReveal<HTMLDivElement>();
  const [drops, setDrops] = useState(0);
  const px = clamp(x, 8, 92);
  const py = clamp(y, 18, 88);
  // The label goes on whichever side has more room.
  const side = px > 58 ? "left" : "right";

  const label = (
    <>
      <span className="bk-mp2-place">{place}</span>
      {note ? <span className="bk-mp2-note">{note}</span> : null}
    </>
  );

  return (
    <div {...root("map-pin", { ...base, tone })} ref={ref} data-phase={phase}>
      <div className="bk-mp2-cork">
        <div className="bk-mp2-map">
          <svg className="bk-mp2-draw" viewBox="0 0 200 130" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <path className="bk-mp2-park" d="M128 12c18-4 36 4 40 18s-6 24-22 26-34-4-36-18 4-23 18-26Z" />
            <path className="bk-mp2-park" d="M14 96c10-6 26-4 30 6s-4 20-16 20-22-6-22-14 2-9 8-12Z" />
            <path className="bk-mp2-water" d="M-4 40c30 6 40 26 70 28s44-16 74-8 44 34 66 40" />
            <g className="bk-mp2-street">
              <path d="M0 18h200M0 58h200M0 98h200M30 0v130M76 0v130M122 0v130M168 0v130" />
            </g>
            <g className="bk-mp2-road">
              <path d="M-4 120C40 96 70 92 104 70s56-50 100-58" />
              <path d="M52 -4c8 40 18 76 40 134" />
            </g>
          </svg>
        </div>
        <div
          className="bk-mp2-spot"
          style={{ "--bk-mp2-x": px, "--bk-mp2-y": py } as BragStyle}
          data-side={side}
          data-drop={drops === 0 ? undefined : drops % 2 ? "a" : "b"}
        >
          <span className="bk-mp2-shadow" aria-hidden="true" />
          <button type="button" className="bk-mp2-pin" aria-label={fill(say.drop, { place })} onClick={() => setDrops((d) => d + 1)}>
            <span className="bk-mp2-head" />
            <span className="bk-mp2-needle" />
          </button>
          {href ? (
            <a className="bk-mp2-label" href={safeHref(href)}>
              {label}
            </a>
          ) : (
            <span className="bk-mp2-label">
              {label}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
