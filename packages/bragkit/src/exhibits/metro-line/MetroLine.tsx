"use client";

import { clamp, root, words, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface MetroLineLabels {
  /** The list's name for screen readers. */
  steps: string;
  /** Read after a finished step. */
  done: string;
}

const LABELS: MetroLineLabels = { steps: "Steps", done: "done" };

const STOPS = ["Cart", "Delivery", "Payment", "Confirm"];

export interface MetroLineProps extends BaseProps, ToneProps {
  /** The station names, in order. Two to six. */
  steps?: string[];
  /** The station the train is at, from 0. Default 1. */
  current?: number;
  /** Lets the visitor go back to a finished step by clicking its station. */
  onStep?: (index: number) => void;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<MetroLineLabels>;
}

/**
 * No. 079 · Metro Line. Steps (checkout, onboarding, a form in parts) as a metro line map. The
 * train sits at the current station; move on and it runs along the line to the next one.
 *
 * ```tsx
 * <MetroLine steps={["Cart", "Delivery", "Payment", "Confirm"]} current={step} />
 * ```
 */
export function MetroLine({ steps = STOPS, current = 1, onStep, tone = "plain", labels, ...base }: MetroLineProps) {
  const say = words(LABELS, labels);
  const list = steps.slice(0, 6);
  const n = list.length;
  const at = Math.round(clamp(current, 0, Math.max(0, n - 1)));
  const pos = (i: number) => (n <= 1 ? 50 : (100 * i) / (n - 1));

  return (
    <nav {...root("metro-line", { ...base, tone })} aria-label={say.steps} style={{ ...base.style, "--bk-ml-n": n, "--bk-ml-at": `${pos(at)}%` } as BragStyle}>
      <div className="bk-ml-map">
        <span className="bk-ml-track" aria-hidden="true">
          <span className="bk-ml-done" />
        </span>
        <span className="bk-ml-train" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <ol className="bk-ml-stops">
          {list.map((name, i) => {
            const state = i < at ? "done" : i === at ? "here" : "next";
            const body = (
              <>
                <span className="bk-ml-dot" aria-hidden="true" />
                <span className="bk-ml-name">
                  {name}
                  {state === "done" ? <span className="bk-sr">, {say.done}</span> : null}
                </span>
              </>
            );
            return (
              <li
                key={`${name}-${i}`}
                className="bk-ml-stop"
                data-state={state}
                aria-current={state === "here" ? "step" : undefined}
                style={{ left: `${pos(i)}%` }}
              >
                {onStep && state === "done" ? (
                  <button type="button" className="bk-ml-go" onClick={() => onStep(i)}>
                    {body}
                  </button>
                ) : (
                  body
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
