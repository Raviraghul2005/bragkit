"use client";

import { useEffect, useRef, useState } from "react";
import { root, words, type BaseProps, type ToneProps } from "../../internal/base";
import { useReveal } from "../../internal/hooks";
import { glyph, type Glyph } from "../../internal/glyphs";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface AchievementMedalLabels {
  locked: string;
  unlocked: string;
}

const LABELS: AchievementMedalLabels = { locked: "Locked", unlocked: "Unlocked" };

export interface AchievementMedalProps extends BaseProps, ToneProps {
  /** Default "Seven-day streak". */
  title?: string;
  /** What it is for: "Practise seven days in a row". */
  note?: string;
  /** Earned. Turning it true spins the medal round once. Default `true`. */
  unlocked?: boolean;
  /** Struck on the medal: one of the built-in icons. Default "flame". */
  icon?: Glyph;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<AchievementMedalLabels>;
}

/**
 * No. 024 · Achievement Medal. A medal on a ribbon. Locked it is dull pewter; when it is unlocked
 * it spins round on its ribbon and lands brass, face up.
 *
 * ```tsx
 * <AchievementMedal title="Seven-day streak" icon="flame" unlocked={streak >= 7} />
 * ```
 */
export function AchievementMedal({
  title = "Seven-day streak",
  note,
  unlocked = true,
  icon = "flame",
  tone = "plain",
  labels,
  ...base
}: AchievementMedalProps) {
  const say = words(LABELS, labels);
  const [ref, phase] = useReveal<HTMLDivElement>();
  // Counts unlocks seen on this page, so each one replays the spin.
  const [spins, setSpins] = useState(0);
  const was = useRef(unlocked);
  useEffect(() => {
    if (unlocked && !was.current) setSpins((n) => n + 1);
    was.current = unlocked;
  }, [unlocked]);

  const spin = unlocked ? (spins > 0 ? (spins % 2 ? "a" : "b") : phase === "run" ? "a" : undefined) : undefined;

  return (
    <div {...root("achievement-medal", { ...base, tone })} ref={ref} data-unlocked={unlocked || undefined}>
      <div className="bk-am-hang" data-spin={spin}>
        <span className="bk-am-ribbon" aria-hidden="true">
          <span className="bk-am-tail bk-am-tail-l" />
          <span className="bk-am-tail bk-am-tail-r" />
        </span>
        <span className="bk-am-ring" aria-hidden="true" />
        <span className="bk-am-medal" aria-hidden="true">
          <span className="bk-am-face">
            <svg viewBox="0 0 24 24">
              <path d={glyph(icon)} />
            </svg>
          </span>
        </span>
      </div>
      <div className="bk-am-text">
        <span className="bk-am-state">{unlocked ? say.unlocked : say.locked}</span>
        <span className="bk-am-title">{title}</span>
        {note ? <span className="bk-am-note">{note}</span> : null}
      </div>
    </div>
  );
}
