"use client";

import { useState, type MouseEvent } from "react";
import { root, safeHref, words, type BaseProps, type ToneProps } from "../../internal/base";
import { prefersReducedMotion } from "../../internal/hooks";

export interface PosterLink {
  label: string;
  href: string;
}

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface MissingPosterLabels {
  caption: string;
  /** Before the address that was asked for. */
  address: string;
}

const LABELS: MissingPosterLabels = { caption: "Missing", address: "Address" };

export interface MissingPosterProps extends BaseProps, ToneProps {
  /** The big line. Default "Page not found". */
  title?: string;
  /** Under it. Default "This page has moved or no longer exists." */
  message?: string;
  /** The address that was asked for, printed on the poster: "/blog/old-post". */
  path?: string;
  /** The tear-off strips. Each one is a link. Default: one to "/" called "Home". */
  links?: PosterLink[];
  /** How many strips at least. Extra strips repeat the links, like a real poster. Default 6. */
  strips?: number;
  /** The title's heading level. Default 1: on a 404 page it is the page's main heading. */
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  /** Called when a strip is torn off, before the link opens. */
  onTear?: (link: PosterLink) => void;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<MissingPosterLabels>;
}

const DEFAULT_LINKS: PosterLink[] = [{ label: "Home", href: "/" }];

/**
 * No. 049 · Missing Poster. A 404 page as a poster stuck to the wall. The strips at the bottom are
 * links: one tears off and the link opens.
 *
 * ```tsx
 * <MissingPoster path={pathname} links={[{ label: "Home", href: "/" }, { label: "Search", href: "/search" }]} />
 * ```
 */
export function MissingPoster({
  title = "Page not found",
  message = "This page has moved or no longer exists.",
  path,
  links = DEFAULT_LINKS,
  strips = 6,
  level = 1,
  onTear,
  tone = "plain",
  labels,
  ...base
}: MissingPosterProps) {
  const say = words(LABELS, labels);
  const Heading = `h${level}` as "h1";
  const [torn, setTorn] = useState<number[]>([]);
  const list = links.length ? links : DEFAULT_LINKS;
  const count = Math.max(list.length, Math.min(10, Math.round(strips)));

  const tear = (i: number, link: PosterLink) => (e: MouseEvent<HTMLAnchorElement>) => {
    onTear?.(link);
    // A new tab or window opens as usual; the strip stays.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const href = safeHref(link.href);
    if (!href || prefersReducedMotion()) return;
    e.preventDefault();
    setTorn((t) => [...t, i]);
    window.setTimeout(() => window.location.assign(href), 420);
  };

  return (
    <div {...root("missing-poster", { ...base, tone })}>
      <div className="bk-mp-paper">
        <span className="bk-mp-tape bk-mp-tape-l" aria-hidden="true" />
        <span className="bk-mp-tape bk-mp-tape-r" aria-hidden="true" />
        <span className="bk-mp-caption">{say.caption}</span>
        <Heading className="bk-mp-title">{title}</Heading>
        <p className="bk-mp-message">{message}</p>
        {path ? (
          <p className="bk-mp-path">
            <span>{say.address}</span>
            <code>{path}</code>
          </p>
        ) : null}
        <nav className="bk-mp-strips" style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}>
          {Array.from({ length: count }, (_, i) => {
            const link = list[i % list.length];
            const copy = i >= list.length;
            return (
              <a
                key={i}
                className="bk-mp-strip"
                href={safeHref(link.href)}
                data-torn={torn.includes(i) || undefined}
                onClick={tear(i, link)}
                tabIndex={copy ? -1 : undefined}
                aria-hidden={copy || undefined}
              >
                <span>{link.label}</span>
              </a>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
