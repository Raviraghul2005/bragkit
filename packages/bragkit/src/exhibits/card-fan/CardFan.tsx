"use client";

import { useState } from "react";
import { root, words, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface CardFanLabels {
  /** Small, at the top of each card. */
  try: string;
  /** The group's name for screen readers. */
  group: string;
}

const LABELS: CardFanLabels = { try: "Try", group: "Suggestions" };

const CARDS = ["Plan a week of dinners", "Explain this error", "Write a kind reply", "Summarise this page"];

export interface CardFanProps extends BaseProps, ToneProps {
  /** Two to five suggestions, short. */
  suggestions?: string[];
  /** Called with the suggestion that was picked. Put it in your prompt box or send it. */
  onPick?: (suggestion: string) => void;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<CardFanLabels>;
}

/** How far card i of n turns in the fan, in degrees. */
export function fanAngle(i: number, n: number): number {
  if (n <= 1) return 0;
  const spread = Math.min(24, 8 * (n - 1));
  return Math.round((-spread / 2 + (spread * i) / (n - 1)) * 10) / 10;
}

/**
 * No. 096 · Card Fan. Prompt suggestions for an AI app as a hand of index cards, fanned out. Point
 * at a card and it rises out of the fan; pick it and it flies up and away.
 *
 * ```tsx
 * <CardFan suggestions={ideas} onPick={(text) => setPrompt(text)} />
 * ```
 */
export function CardFan({ suggestions = CARDS, onPick, tone = "plain", labels, ...base }: CardFanProps) {
  const say = words(LABELS, labels);
  const list = suggestions.slice(0, 5);
  const [picked, setPicked] = useState<{ i: number; n: number } | null>(null);

  return (
    <div {...root("card-fan", { ...base, tone })} role="group" aria-label={say.group} style={{ ...base.style, "--bk-cf-n": list.length } as BragStyle}>
      {list.map((s, i) => (
        <button
          key={`${s}-${i}`}
          type="button"
          className="bk-cf-card"
          data-picked={picked?.i === i ? picked.n : undefined}
          style={
            {
              "--bk-cf-turn": `${fanAngle(i, list.length)}deg`,
              // The fan spreads only as wide as keeps the outer cards (tilted) inside the component.
              "--bk-cf-x": `${(i - (list.length - 1) / 2) * Math.min(3.9, 6.9 / Math.max(1, list.length - 1))}em`,
              "--bk-cf-i": i,
            } as BragStyle
          }
          onClick={() => {
            setPicked((p) => ({ i, n: (p?.n ?? 0) + 1 }));
            onPick?.(s);
          }}
        >
          <span key={picked?.i === i ? picked.n : 0} className="bk-cf-face">
            <small aria-hidden="true">{say.try}</small>
            <span>{s}</span>
          </span>
        </button>
      ))}
    </div>
  );
}
