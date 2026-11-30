import type { ReactNode } from "react";
import { clamp, root, safeHref, safeSrc, words, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";

/** A book that stands beside the one you are reading. */
export interface ShelfBook {
  title: string;
  author?: string;
  /** The colour of its cloth, as any CSS colour. Default: a quiet colour for its place. */
  color?: string;
}

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface CurrentlyReadingLabels {
  progress: string;
  by: string;
  read: string;
}

const LABELS: CurrentlyReadingLabels = {
  progress: "Reading progress",
  by: "by",
  read: "read",
};

export interface CurrentlyReadingProps extends BaseProps, ToneProps {
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<CurrentlyReadingLabels>;
  /** The book's title. Default "Untitled". */
  title?: string;
  /** Who wrote it. */
  author?: string;
  /** How far through, 0 to 1. Default 0. The ribbon marks the place. */
  progress?: number;
  /** A picture of the front cover, as an image URL. Without it the cover is plain cloth with the title. */
  cover?: string;
  /** The colour of the spine and cloth cover, as any CSS colour. Default: from the tone. */
  color?: string;
  /** Books that stand beside it, such as ones you have finished. Up to four; their titles go on the spines. */
  shelf?: readonly ShelfBook[];
  /** Makes the book a link, to the book or to your notes on it. */
  href?: string;
  /** Small heading. Default "Currently reading". */
  caption?: string;
}

/** Places beside the book: two on the left, two on the right. */
const SHELF_MAX = 4;

function Neighbour({ n, book }: { n: string; book?: ShelfBook }) {
  if (!book) return <span className="bk-cr-prop" data-n={n} />;
  return (
    <span
      className="bk-cr-prop"
      data-n={n}
      data-named=""
      title={book.author ? `${book.title}, ${book.author}` : book.title}
      style={book.color ? ({ "--bk-cr-prop": book.color } as BragStyle) : undefined}
    >
      <span className="bk-cr-prop-title">{book.title}</span>
    </span>
  );
}

/**
 * No. 007 · Currently Reading. A book on a shelf, spine out. Hover it and it tilts out to show its cover.
 *
 * ```tsx
 * <CurrentlyReading title="The Soul of a New Machine" author="Tracy Kidder" progress={0.62} cover="/covers/soul.jpg" />
 * ```
 */
export function CurrentlyReading({
  title = "Untitled",
  author,
  progress = 0,
  cover,
  color,
  shelf = [],
  href,
  caption = "Currently reading",
  tone = "plain",
  style,
  labels,
  ...base
}: CurrentlyReadingProps) {
  const say = words(LABELS, labels);
  const pct = Math.round(clamp(progress, 0, 1) * 100);
  const others = shelf.filter((b) => b && b.title).slice(0, SHELF_MAX);
  const book: ReactNode = (
    <>
      <span className="bk-cr-spine">
        <span className="bk-cr-spine-title">{title}</span>
      </span>
      <span className="bk-cr-cover" data-art={cover ? "" : undefined}>
        {cover ? (
          <img className="bk-cr-art" src={safeSrc(cover)} alt="" loading="lazy" decoding="async" draggable={false} />
        ) : (
          <>
            <span className="bk-cr-cover-title">{title}</span>
            {author ? <span className="bk-cr-cover-author">{author}</span> : null}
          </>
        )}
        {/* The ribbon hangs down the cover as far as you have read. */}
        <span className="bk-cr-ribbon" style={{ height: `${Math.max(8, pct)}%` }} />
      </span>
    </>
  );

  return (
    <div
      {...root("currently-reading", { ...base, tone })}
      style={(color ? { "--bk-accent": color, ...style } : style) as BragStyle | undefined}
      role="group"
      aria-label={`${caption}: ${title}${author ? ` ${say.by} ${author}` : ""}, ${pct}% ${say.read}`}
    >
      <div className="bk-cr-row" aria-hidden={href ? undefined : true}>
        <Neighbour n="1" book={others[0]} />
        <Neighbour n="2" book={others[1]} />
        {href ? (
          <a className="bk-cr-book" href={safeHref(href)} aria-label={`${title}${author ? ` ${say.by} ${author}` : ""}`}>
            {book}
          </a>
        ) : (
          <span className="bk-cr-book">{book}</span>
        )}
        <Neighbour n="3" book={others[2]} />
        <Neighbour n="4" book={others[3]} />
        {/* Two books lying flat at the end of the row. */}
        <span className="bk-cr-pile">
          <span />
          <span />
        </span>
      </div>
      <div className="bk-cr-plank" aria-hidden="true" />
      <div className="bk-cr-meta">
        <span className="bk-label">{caption}</span>
        <span className="bk-title bk-cr-title">{title}</span>
        {author ? <span className="bk-text">{author}</span> : null}
        {others.length > 0 ? (
          <span className="bk-sr">Also on the shelf: {others.map((b) => (b.author ? `${b.title} by ${b.author}` : b.title)).join(", ")}.</span>
        ) : null}
        <div className="bk-cr-progress">
          <div
            className="bk-cr-bar"
            role="progressbar"
            aria-label={say.progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={pct}
          >
            <span style={{ width: `${pct}%` }} />
          </div>
          <span className="bk-cr-pct">{pct}%</span>
        </div>
      </div>
    </div>
  );
}
