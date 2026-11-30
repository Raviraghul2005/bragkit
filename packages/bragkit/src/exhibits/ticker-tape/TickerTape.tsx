import { root, words, type BaseProps, type ToneProps } from "../../internal/base";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface TickerTapeLabels {
  /** Printed on the tape and read by screen readers while it runs. */
  thinking: string;
  /** Read when it stops. */
  done: string;
}

const LABELS: TickerTapeLabels = { thinking: "Thinking", done: "Done" };

export interface TickerTapeProps extends BaseProps, ToneProps {
  /** Running: the tape feeds out. Default `true`. */
  active?: boolean;
  /** What it is doing now, printed on the tape: "Reading your file". Default: the thinking label. */
  status?: string;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<TickerTapeLabels>;
}

/**
 * No. 081 · Ticker Tape. A "thinking" indicator for AI apps as an old stock ticker under a glass
 * dome: while it waits the type wheel spins and the paper tape feeds out with what it is doing
 * printed on it. When it stops, the tape stops.
 *
 * ```tsx
 * <TickerTape active={loading} status={step} />
 * ```
 */
export function TickerTape({ active = true, status, tone = "plain", labels, ...base }: TickerTapeProps) {
  const say = words(LABELS, labels);
  const text = (status || say.thinking).toUpperCase();
  const run = Array.from({ length: 4 }, () => text).join("  ·  ");

  return (
    <div {...root("ticker-tape", { ...base, tone })} data-active={active || undefined}>
      <span className="bk-tt-machine" aria-hidden="true">
        <span className="bk-tt-dome">
          <span className="bk-tt-wheel" />
        </span>
        <span className="bk-tt-base" />
      </span>
      <span className="bk-tt-tape" aria-hidden="true">
        <span className="bk-tt-print">
          <span>{run}</span>
          <span>{run}</span>
        </span>
      </span>
      <span className="bk-sr" role="status">
        {active ? `${status || say.thinking}…` : say.done}
      </span>
    </div>
  );
}
