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
  /** How many text lines each blank card shows. Default 2. */
  lines?: number;
  /** A picture block at the top of each card, as in a grid of posts or products. */
  media?: boolean;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<IndexCardsLabels>;
}

/**
 * No. 099 · Index Cards. A loading skeleton: grey blocks in the shape of the cards to come, with a
 * soft shimmer, then the cards themselves. The finish is an index card: a red rule along the top,
 * and when the data arrives the words are written in, card after card. `finish="full"` is ruled
 * index cards with pencil lines.
 *
 * ```tsx
 * <IndexCards loading={!posts} cards={posts?.map((p) => ({ title: p.title, text: p.summary }))} />
 * ```
 */
export function IndexCards({ cards = CARDS, loading = false, count, lines = 2, media = false, tone = "plain", labels, ...base }: IndexCardsProps) {
  const say = words(LABELS, labels);
  const was = useRef(loading);
  const [arrived, setArrived] = useState(false);
  useEffect(() => {
    if (was.current && !loading) setArrived(true);
    was.current = loading;
  }, [loading]);
  const rows = Math.max(0, Math.min(8, Math.round(lines)));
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
                  {media ? <span className="bk-ic-pencil" data-w="media" /> : null}
                  <span className="bk-ic-pencil" data-w="title" />
                  {Array.from({ length: rows }, (_, k) => (
                    <span key={k} className="bk-ic-pencil" data-w={k === rows - 1 ? "short" : undefined} />
                  ))}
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
