"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { root, words, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";

export interface IndexCard {
  title: string;
  text?: ReactNode;
}

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface IndexCardsLabels {
  /** Read by screen readers while loading. */
  loading: string;
}

const LABELS: IndexCardsLabels = { loading: "Loading" };

const CARDS: IndexCard[] = [
  { title: "Getting started", text: "Install the package and import the styles once." },
  { title: "Theming", text: "Set one accent colour and every object follows." },
  { title: "Forms", text: "Every control is a real input underneath." },
];

export interface IndexCardsProps extends BaseProps, ToneProps {
  /** The cards to show once loaded. */
  cards?: IndexCard[];
  /** Still loading: blank cards with pencil lines where the words will go. Default `false`. */
  loading?: boolean;
  /** How many blank cards to show while loading. Default: the number of cards, or 3. */
  count?: number;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<IndexCardsLabels>;
}

/**
 * No. 099 · Index Cards. A loading state (a skeleton) as blank ruled index cards with pencil lines
 * where the words will go. When the data arrives the words are written in, card after card.
 *
 * ```tsx
 * <IndexCards loading={!posts} cards={posts?.map((p) => ({ title: p.title, text: p.summary }))} />
 * ```
 */
export function IndexCards({ cards = CARDS, loading = false, count, tone = "plain", labels, ...base }: IndexCardsProps) {
  const say = words(LABELS, labels);
  const was = useRef(loading);
  const [arrived, setArrived] = useState(false);
  useEffect(() => {
    if (was.current && !loading) setArrived(true);
    was.current = loading;
  }, [loading]);
  const n = loading ? Math.max(1, count ?? (cards.length || 3)) : cards.length;

  return (
    <div {...root("index-cards", { ...base, tone })} aria-busy={loading || undefined} data-loading={loading || undefined} data-arrived={arrived || undefined}>
      {loading ? (
        <span className="bk-sr" role="status">
          {say.loading}
        </span>
      ) : null}
      <ul className="bk-ic-cards">
        {Array.from({ length: n }, (_, i) => {
          const c = cards[i];
          return (
            <li key={i} className="bk-ic-card" style={{ "--bk-ic-i": i } as BragStyle} aria-hidden={loading || undefined}>
              {loading || !c ? (
                <>
                  <span className="bk-ic-pencil" data-w="title" />
                  <span className="bk-ic-pencil" />
                  <span className="bk-ic-pencil" data-w="short" />
                </>
              ) : (
                <>
                  <b className="bk-ic-title">{c.title}</b>
                  {c.text ? <span className="bk-ic-text">{c.text}</span> : null}
                </>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
