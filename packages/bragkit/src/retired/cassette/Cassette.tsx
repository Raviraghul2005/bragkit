"use client";

import { useEffect, useState } from "react";
import { clamp, fill, root, words, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface CassetteLabels {
  /** The button, when paused. `{title}` is filled in. */
  play: string;
  /** The button, when playing. `{title}` is filled in. */
  pause: string;
  playing: string;
  paused: string;
}

const LABELS: CassetteLabels = { play: "Play {title}", pause: "Pause {title}", playing: "Playing", paused: "Paused" };

export interface CassetteProps extends BaseProps, ToneProps {
  /** Written on the label. Default "Summer mix". */
  title?: string;
  /** A second line on the label: the artist, the show, the episode. */
  note?: string;
  /** The side, in the box on the left of the label. Default "A". */
  side?: string;
  /** How far through, from 0 to 1. The tape moves from the left reel to the right. Default 0.35. */
  progress?: number;
  /** The reels turn. The cassette also turns itself on and off when pressed. Default `false`. */
  playing?: boolean;
  /** Called with the new state when it is pressed. */
  onToggle?: (playing: boolean) => void;
  /** Shown under the cassette, beside the state: "12:40 / 45:00". */
  time?: string;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<CassetteLabels>;
}

/**
 * No. 053 · Cassette. A cassette tape. Press it and the reels turn; the tape on each reel follows
 * the progress.
 *
 * ```tsx
 * <Cassette title="Summer mix" note="Side A" progress={0.4} playing={isPlaying} onToggle={setPlaying} />
 * ```
 */
export function Cassette({
  title = "Summer mix",
  note,
  side = "A",
  progress = 0.35,
  playing = false,
  onToggle,
  time,
  tone = "plain",
  labels,
  ...base
}: CassetteProps) {
  const say = words(LABELS, labels);
  const [on, setOn] = useState(playing);
  useEffect(() => setOn(playing), [playing]);
  const p = clamp(progress, 0, 1);

  return (
    <div {...root("cassette", { ...base, tone })} data-playing={on || undefined}>
      <button
        type="button"
        className="bk-cs-tape"
        aria-pressed={on}
        aria-label={fill(on ? say.pause : say.play, { title })}
        onClick={() => {
          const next = !on;
          setOn(next);
          onToggle?.(next);
        }}
        style={{ "--bk-cs-p": p } as BragStyle}
      >
        <span className="bk-cs-screw bk-cs-s1" aria-hidden="true" />
        <span className="bk-cs-screw bk-cs-s2" aria-hidden="true" />
        <span className="bk-cs-screw bk-cs-s3" aria-hidden="true" />
        <span className="bk-cs-screw bk-cs-s4" aria-hidden="true" />
        <span className="bk-cs-label" aria-hidden="true">
          <span className="bk-cs-side">{side}</span>
          <span className="bk-cs-words">
            <span className="bk-cs-title">{title}</span>
            {note ? <span className="bk-cs-note">{note}</span> : null}
          </span>
          <span className="bk-cs-window">
            <span className="bk-cs-pack bk-cs-left" />
            <span className="bk-cs-pack bk-cs-right" />
            <span className="bk-cs-hub bk-cs-hub-l" />
            <span className="bk-cs-hub bk-cs-hub-r" />
          </span>
        </span>
        <span className="bk-cs-foot" aria-hidden="true">
          <span className="bk-cs-hole" />
          <span className="bk-cs-hole" />
        </span>
      </button>
      <span className="bk-cs-state">
        <span className="bk-cs-lamp" aria-hidden="true" />
        {on ? say.playing : say.paused}
        {time ? <span className="bk-cs-time">{time}</span> : null}
      </span>
    </div>
  );
}
