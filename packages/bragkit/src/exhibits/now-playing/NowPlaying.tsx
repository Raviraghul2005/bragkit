import { clamp, root, safeHref, safeSrc, words, type Variant, type BaseProps, type ToneProps } from "../../internal/base";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface NowPlayingLabels {
  side: string;
  speed: string;
  progress: string;
}

const LABELS: NowPlayingLabels = {
  side: "Side A",
  speed: "33 RPM",
  progress: "Track progress",
};

export interface NowPlayingProps extends BaseProps, ToneProps {
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<NowPlayingLabels>;
  /** The song title. Default "Untitled". */
  track?: string;
  /** Who it is by. Default "Unknown artist". */
  artist?: string;
  /** How far through the track, 0 to 1. Default 0.4. */
  progress?: number;
  /** Stops the record and the equaliser. Default `false`. */
  paused?: boolean;
  /** Makes the title a link, to the track or the album. */
  href?: string;
  /** Small heading above the title. Default "Now playing", or "Paused". */
  caption?: string;
  /** Image URL for the sleeve. Without it the sleeve is drawn in CSS from the tone. */
  cover?: string;
  /** `full` (default): the sleeve with the record. `compact`: one row, a small sleeve beside the song, for a sidebar or a footer. */
  variant?: Variant;
}

/**
 * No. 001 · Now Playing. A record sleeve with the vinyl sliding out. Static: you pass the song.
 *
 * ```tsx
 * <NowPlaying track="Baby" artist="Justin Bieber" progress={0.62} />
 * ```
 */
export function NowPlaying({
  track = "Untitled",
  artist = "Unknown artist",
  progress = 0.4,
  paused = false,
  href,
  caption,
  cover,
  tone = "lilac",
  variant = "full",
  labels,
  ...base
}: NowPlayingProps) {
  const say = words(LABELS, labels);
  const pct = Math.round(clamp(progress, 0, 1) * 100);
  const heading = caption || (paused ? "Paused" : "Now playing");

  return (
    <div
      {...root("now-playing", { ...base, tone })}
      data-paused={paused ? "" : undefined}
      data-variant={variant}
      role="group"
      aria-label={`${heading}: ${track} by ${artist}`}
    >
      <div className="bk-np-stage" aria-hidden="true">
        <div className="bk-np-slide">
          <div className="bk-np-boost">
            <div className="bk-np-disc" />
          </div>
        </div>
        <div className="bk-np-sleeve" data-cover={cover ? "" : undefined}>
          {cover ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="bk-np-cover" src={safeSrc(cover)} alt="" draggable={false} />
          ) : (
            <>
              <span className="bk-np-print">{say.side}</span>
              <span className="bk-np-print">{say.speed}</span>
            </>
          )}
        </div>
      </div>
      <div className="bk-np-meta">
        <span className="bk-label">
          <span className="bk-np-eq" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </span>
          {heading}
        </span>
        {href ? (
          <a className="bk-title bk-np-track" href={safeHref(href)}>
            {track}
          </a>
        ) : (
          <span className="bk-title bk-np-track">{track}</span>
        )}
        <span className="bk-text bk-np-artist">{artist}</span>
        <div
          className="bk-np-bar"
          role="progressbar"
          aria-label={say.progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={pct}
        >
          <span style={{ width: `${pct}%` }} />
        </div>
      </div>
    </div>
  );
}
