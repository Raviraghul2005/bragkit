"use client";

import { useEffect, useId, useState } from "react";
import { fit, root, words, type BaseProps, type ToneProps, type BragStyle } from "../../internal/base";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface LuggageTagLabels {
  turn: string;
  name: string;
  from: string;
  to: string;
}

const LABELS: LuggageTagLabels = { turn: "Turn the tag over", name: "Name", from: "From", to: "To" };

export interface LuggageTagProps extends BaseProps, ToneProps {
  /** Pressed into the leather on the front. Default "Travel". */
  title?: string;
  /** On the card behind the window. Default "A. Traveller". */
  name?: string;
  from?: string;
  to?: string;
  /** More lines for the card: an address, a phone number, a booking reference. */
  lines?: string[];
  /** Shows the card side. The tag also turns itself over when pressed. */
  flipped?: boolean;
  /** Called with the side now showing. */
  onFlip?: (back: boolean) => void;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<LuggageTagLabels>;
}

/**
 * No. 041 · Luggage Tag. A leather luggage tag on a strap. Press it and it swings over to show the
 * address card behind its window.
 *
 * ```tsx
 * <LuggageTag title="Lisbon" name="A. Traveller" from="Lisbon" to="Tokyo" lines={["Booking BK-1027"]} />
 * ```
 */
export function LuggageTag({
  title = "Travel",
  name = "A. Traveller",
  from,
  to,
  lines = [],
  flipped = false,
  onFlip,
  tone = "plain",
  labels,
  ...base
}: LuggageTagProps) {
  const say = words(LABELS, labels);
  const [back, setBack] = useState(flipped);
  const [turns, setTurns] = useState(0);
  const id = useId();
  useEffect(() => setBack(flipped), [flipped]);

  return (
    <div {...root("luggage-tag", { ...base, tone })} data-side={back ? "back" : "front"}>
      <span className="bk-lt2-strap" aria-hidden="true">
        <span className="bk-lt2-buckle" />
      </span>
      <div className="bk-lt2-swing" data-swing={turns === 0 ? undefined : turns % 2 ? "a" : "b"}>
        <button
          type="button"
          className="bk-lt2-tag"
          aria-pressed={back}
          aria-label={`${title}. ${say.turn}`}
          aria-describedby={id}
          onClick={() => {
            const next = !back;
            setBack(next);
            setTurns((n) => n + 1);
            onFlip?.(next);
          }}
        >
          <span className="bk-lt2-face bk-lt2-front" aria-hidden="true">
            <span className="bk-lt2-slot" />
            <span className="bk-lt2-title" style={{ "--bk-lt2-fit": fit(title, 8, 3) } as BragStyle}>
              {title}
            </span>
            {from || to ? (
              <span className="bk-lt2-route">
                {from}
                {from && to ? <span className="bk-lt2-arrow">→</span> : null}
                {to}
              </span>
            ) : null}
          </span>
          <span className="bk-lt2-face bk-lt2-back" id={id}>
            <span className="bk-lt2-slot" aria-hidden="true" />
            <span className="bk-lt2-window">
              <span className="bk-lt2-card">
                <span className="bk-lt2-field">
                  <small>{say.name}</small>
                  {name}
                </span>
                {from ? (
                  <span className="bk-lt2-field">
                    <small>{say.from}</small>
                    {from}
                  </span>
                ) : null}
                {to ? (
                  <span className="bk-lt2-field">
                    <small>{say.to}</small>
                    {to}
                  </span>
                ) : null}
                {lines.map((l, i) => (
                  <span className="bk-lt2-line" key={i}>
                    {l}
                  </span>
                ))}
              </span>
            </span>
          </span>
        </button>
      </div>
    </div>
  );
}
