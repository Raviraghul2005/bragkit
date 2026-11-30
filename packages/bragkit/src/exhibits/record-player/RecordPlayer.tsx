"use client";

import { useEffect, useState } from "react";
import { clamp, cssUrl, fill, root, words, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface RecordPlayerLabels {
  /** The start button, when stopped. `{title}` is filled in. */
  play: string;
  /** The start button, when playing. `{title}` is filled in. */
  pause: string;
  speed: string;
}

const LABELS: RecordPlayerLabels = { play: "Play {title}", pause: "Stop {title}", speed: "33" };

export interface RecordPlayerProps extends BaseProps, ToneProps {
  /** Printed on the record's label. Default "Late Night". */
  title?: string;
  artist?: string;
  /** An image for the record's centre label. Without it, the label is plain with the title. */
  cover?: string;
  /** How far through, from 0 to 1. The tonearm moves in from the edge of the record. Default 0.25. */
  progress?: number;
  /** The platter spins and the arm is on the record. The player also starts and stops itself when pressed. Default `false`. */
  playing?: boolean;
  /** Called with the new state when the start button is pressed. */
  onToggle?: (playing: boolean) => void;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<RecordPlayerLabels>;
}

/**
 * No. 054 · Record Player. A turntable. Press start: the tonearm swings onto the record and the
 * platter spins.
 *
 * ```tsx
 * <RecordPlayer title="Late Night" artist="The Quiet Hours" playing={on} onToggle={setOn} />
 * ```
 */
export function RecordPlayer({
  title = "Late Night",
  artist,
  cover,
  progress = 0.25,
  playing = false,
  onToggle,
  tone = "plain",
  labels,
  ...base
}: RecordPlayerProps) {
  const say = words(LABELS, labels);
  const [on, setOn] = useState(playing);
  useEffect(() => setOn(playing), [playing]);

  return (
    <div {...root("record-player", { ...base, tone })} data-playing={on || undefined} style={{ ...base.style, "--bk-rp-p": clamp(progress, 0, 1) } as BragStyle}>
      <div className="bk-rp-deck">
        <span className="bk-rp-platter" aria-hidden="true">
          <span className="bk-rp-record">
            <span className="bk-rp-label" style={cssUrl(cover) ? { backgroundImage: cssUrl(cover) } : undefined}>
              {cssUrl(cover) ? null : <span className="bk-rp-label-title">{title}</span>}
            </span>
          </span>
          <span className="bk-rp-sheen" />
          <span className="bk-rp-spindle" />
        </span>
        <span className="bk-rp-arm-base" aria-hidden="true" />
        <span className="bk-rp-arm" aria-hidden="true">
          <span className="bk-rp-weight" />
          <span className="bk-rp-head" />
        </span>
        <span className="bk-rp-rest" aria-hidden="true" />
        <button
          type="button"
          className="bk-rp-start"
          aria-pressed={on}
          aria-label={fill(on ? say.pause : say.play, { title })}
          onClick={() => {
            const next = !on;
            setOn(next);
            onToggle?.(next);
          }}
        />
        <span className="bk-rp-speed" aria-hidden="true">
          {say.speed}
        </span>
      </div>
      <div className="bk-rp-caption">
        <span className="bk-rp-title">{title}</span>
        {artist ? <span className="bk-rp-artist">{artist}</span> : null}
      </div>
    </div>
  );
}
