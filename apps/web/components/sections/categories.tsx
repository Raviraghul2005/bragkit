"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { ExhibitView } from "../exhibit-view";
import { ArrowRight } from "../icons";
import { bySlug, inCategory, registry, shownCategories } from "@/lib/exhibits";

// Three components per category that read well side by side at a small size.
const picks: Record<string, string[]> = {
  shop: ["price-tag", "coupon", "receipt"],
  events: ["admission-ticket", "countdown-clock", "name-badge"],
  messages: ["sticky-note", "envelope", "typewriter"],
  status: ["missing-poster", "clipboard", "kettle"],
  progress: ["punch-card", "badge-board", "progress-jar"],
  travel: ["boarding-pass", "map-pin", "luggage-tag"],
  media: ["cassette", "record-player", "now-playing"],
  data: ["gauge", "tally-counter", "head-count"],
  personal: ["open-for-work", "currently-reading", "calling-cards"],
};

/** The categories, as tabs. Each shows its line and three live components. */
export function Categories() {
  const order = Object.keys(picks);
  const groups = shownCategories().sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));
  const [active, setActive] = useState(groups[0]?.slug ?? "shop");
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const group = groups.find((g) => g.slug === active) ?? groups[0];
  const items = (picks[group.slug] ?? inCategory(group.slug).map((m) => m.slug)).slice(0, 3).flatMap((s) => {
    const meta = bySlug(s);
    return meta ? [meta] : [];
  });

  // Arrow keys move between tabs, as in any tab list.
  const onKey = (e: KeyboardEvent, i: number) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (i + step + groups.length) % groups.length;
    setActive(groups[next].slug);
    tabs.current[next]?.focus();
  };

  return (
    <section className="wrap sec" id="collection">
      <div className="head">
        <div className="head-title">
          <span className="mono">{registry.length} components</span>
          <h2 className="h2">
            For shops, events,
            <br />
            apps and <em>portfolios.</em>
          </h2>
        </div>
        <p className="lede">
          Pick a category to try some of its components. Each one is a separate import, so your site only loads
          the ones you use.
        </p>
      </div>

      <div className="cats-tabs" role="tablist" aria-label="Categories">
        {groups.map((g, i) => (
          <button
            key={g.slug}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`cat-tab-${g.slug}`}
            aria-selected={g.slug === group.slug}
            aria-controls="cat-panel"
            tabIndex={g.slug === group.slug ? 0 : -1}
            onClick={() => setActive(g.slug)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {g.name}
            <span>{inCategory(g.slug).length}</span>
          </button>
        ))}
      </div>

      <div className="cats-panel" role="tabpanel" id="cat-panel" aria-labelledby={`cat-tab-${group.slug}`}>
        <div className="cats-line">
          <p>{group.line}</p>
          <a className="btn btn-p btn-s" href={`/components/${group.slug}`}>
            All {inCategory(group.slug).length} in {group.name.toLowerCase()}
            <ArrowRight />
          </a>
        </div>
        <div className="cats-row" key={group.slug}>
          {items.map((meta) => (
            <div className="cats-item" key={meta.slug}>
              <div className="cats-stage">
                <ExhibitView slug={meta.slug} scale={0.8} />
              </div>
              <a className="cats-name" href={`/components/${meta.slug}`}>
                {meta.name}
                <ArrowRight />
              </a>
              <span className="cats-sum">{meta.summary}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="browse">
        <a className="btn btn-p" href="/components">
          See all {registry.length} components
          <ArrowRight />
        </a>
      </div>
    </section>
  );
}
