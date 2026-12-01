"use client";

import { forwardRef, useEffect, useState } from "react";
import { root, words, type BaseProps, type ToneProps } from "../../internal/base";

export type BreakerStatus = "tripped" | "retrying" | "on";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface CircuitBreakerLabels {
  /** The switch, when tripped. */
  retry: string;
  /** While your retry runs. */
  retrying: string;
  /** When it works again. */
  on: string;
  /** On the flag of a tripped switch. */
  tripped: string;
}

const LABELS: CircuitBreakerLabels = { retry: "Flip it back to try again", retrying: "Trying again…", on: "Back on", tripped: "Tripped" };

export interface CircuitBreakerProps extends BaseProps, ToneProps {
  /** What went wrong, in plain words. Default "Something went wrong". */
  title?: string;
  /** A line under the title. */
  message?: string;
  /** Set it from your retry: "retrying" while it runs, "on" if it worked, "tripped" if it failed again. Default "tripped". */
  status?: BreakerStatus;
  /** Called when the visitor flips the switch back up. Retry here. */
  onRetry?: () => void;
  /** The title's heading level. Default 2. */
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<CircuitBreakerLabels>;
}

/**
 * No. 090 · Circuit Breaker. An error state with a retry, as a tripped breaker in a fuse box. Flip
 * the switch back up to try again: it snaps up and the lamp blinks while it tries; if it fails
 * again, it trips back down with a clack.
 *
 * ```tsx
 * <CircuitBreaker message="We couldn't load your orders." status={status} onRetry={() => reload()} />
 * ```
 */
export const CircuitBreaker = forwardRef<HTMLButtonElement, CircuitBreakerProps>(function CircuitBreaker(
  { title = "Something went wrong", message, status = "tripped", onRetry, level = 2, tone = "plain", labels, ...base },
  ref,
) {
  const say = words(LABELS, labels);
  const [state, setState] = useState<BreakerStatus>(status);
  const [trips, setTrips] = useState(0);
  useEffect(() => {
    setState((was) => {
      if (status === "tripped" && was !== "tripped") setTrips((t) => t + 1);
      return status;
    });
  }, [status]);
  const Heading = `h${level}` as "h2";
  const up = state !== "tripped";

  return (
    <div {...root("circuit-breaker", { ...base, tone })} data-state={state}>
      <div className="bk-cb2-box">
        <span className="bk-cb2-screw" aria-hidden="true" />
        <span className="bk-cb2-screw" aria-hidden="true" />
        <span className="bk-cb2-unit">
          <span className="bk-cb2-lamp" aria-hidden="true" />
          <button
            ref={ref}
            type="button"
            className="bk-cb2-switch"
            aria-label={state === "tripped" ? `${say.tripped}. ${say.retry}` : state === "retrying" ? say.retrying : say.on}
            aria-pressed={up}
            disabled={state === "retrying"}
            onClick={() => {
              if (state !== "tripped") return;
              setState("retrying");
              onRetry?.();
            }}
          >
            <span key={trips} className="bk-cb2-lever" data-trip={trips > 0 && !up ? "" : undefined} aria-hidden="true">
              {up ? null : <span className="bk-cb2-flag">{say.tripped}</span>}
            </span>
          </button>
        </span>
      </div>
      <div className="bk-cb2-words">
        <Heading className="bk-cb2-title">{state === "on" ? say.on : title}</Heading>
        {message && state !== "on" ? <p className="bk-cb2-message">{message}</p> : null}
        <p className="bk-cb2-hint" role="status">
          {state === "tripped" ? say.retry : state === "retrying" ? say.retrying : ""}
        </p>
      </div>
    </div>
  );
});
