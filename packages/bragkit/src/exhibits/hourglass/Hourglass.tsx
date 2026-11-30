import { clamp, root, words, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface HourglassLabels {
  /** Read by screen readers, and shown under the glass when `caption` is on. */
  loading: string;
}

const LABELS: HourglassLabels = { loading: "Loading" };

export interface HourglassProps extends BaseProps, ToneProps {
  /** How far along, from 0 to 1. Leave it out for a glass that runs and turns over until you remove it. */
  progress?: number;
  /** How long one run of sand takes, in seconds, when there is no progress. Default 3. */
  duration?: number;
  /** Show the loading word under the glass. Default `false`. */
  caption?: boolean;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<HourglassLabels>;
}

/**
 * No. 089 · Hourglass. A loading indicator as an hourglass in a wooden frame. The sand runs down,
 * and when the top is empty the glass turns over and starts again. Give it progress and the sand
 * shows how far along it is instead.
 *
 * ```tsx
 * {loading && <Hourglass />}
 * <Hourglass progress={0.4} caption labels={{ loading: "Exporting" }} />
 * ```
 */
export function Hourglass({ progress, duration = 3, caption = false, tone = "plain", labels, ...base }: HourglassProps) {
  const say = words(LABELS, labels);
  const known = typeof progress === "number" && Number.isFinite(progress);
  const p = known ? clamp(progress as number, 0, 1) : 0.5;
  const seconds = Math.max(0.6, duration);

  return (
    <div
      {...root("hourglass", { ...base, tone })}
      data-mode={known ? "progress" : "loop"}
      role={known ? "progressbar" : "status"}
      aria-label={say.loading}
      aria-valuemin={known ? 0 : undefined}
      aria-valuemax={known ? 100 : undefined}
      aria-valuenow={known ? Math.round(p * 100) : undefined}
      style={{ ...base.style, "--bk-hg-p": p, "--bk-hg-dur": `${seconds}s` } as BragStyle}
    >
      <span className="bk-hg-frame" aria-hidden="true">
        <span className="bk-hg-cap" data-end="top" />
        <span className="bk-hg-post" data-side="left" />
        <span className="bk-hg-post" data-side="right" />
        <span className="bk-hg-glass">
          <span className="bk-hg-bulb" data-end="top">
            <span className="bk-hg-sand" />
          </span>
          <span className="bk-hg-bulb" data-end="bottom">
            <span className="bk-hg-pile" />
          </span>
          <span className="bk-hg-stream" />
        </span>
        <span className="bk-hg-cap" data-end="bottom" />
      </span>
      {caption ? <span className="bk-hg-caption">{say.loading}</span> : known ? null : <span className="bk-sr">{say.loading}</span>}
    </div>
  );
}
