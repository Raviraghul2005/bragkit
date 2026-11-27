"use client";

import { useEffect, useRef, useState } from "react";
import { ExhibitView } from "./exhibit-view";
import { Glint } from "./glint";
import { ArrowRight, Search } from "./icons";
import { registry, wingLabel, wings } from "@/lib/exhibits";
import { site } from "@/lib/site";

type Filter = "All" | (typeof wings)[number]["name"];

// Components that need more room across. They take two columns on wide screens.
const wide = new Set(["tech-stack", "contribution-almanac"]);

/**
 * The live preview. Every tile is the same height; a component taller than the tile is drawn a
 * little smaller so it fits, rather than being cut off or stretching the row.
 */
function Stage({ slug }: { slug: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const fit = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const s = stage.current;
    const f = fit.current;
    if (!s || !f) return;
    const measure = () => {
      const cs = getComputedStyle(s);
      const room = s.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      const h = f.offsetHeight; // the layout height, before the scale
      f.style.setProperty("--fit", String(h > room ? Math.max(0.5, room / h) : 1));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(s);
    ro.observe(f);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="ix-stage" ref={stage}>
      <div className="ix-fit" ref={fit}>
        <ExhibitView slug={slug} />
      </div>
    </div>
  );
}

function matches(slug: string, needle: string) {
  if (!needle) return true;
  const m = registry.find((r) => r.slug === slug);
  if (!m) return false;
  return [m.name, m.slug, m.summary, wingLabel(m.wing), m.object, m.moment, m.how].join(" ").toLowerCase().includes(needle);
}

/** Every component in the registry, live, in an even grid. Filter by category or search by name. */
export function GalleryWall() {
  const [wing, setWing] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const [ready, setReady] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  // A shared link keeps its category and search: /exhibits?c=East&q=clock
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const c = p.get("c");
    if (c && wings.some((w) => w.name === c)) setWing(c as Filter);
    setQuery(p.get("q") ?? "");
    setReady(true);
  }, []);

  // Only after the link has been read, so the first render does not wipe it.
  useEffect(() => {
    if (!ready) return;
    const p = new URLSearchParams();
    if (wing !== "All") p.set("c", wing);
    if (query.trim()) p.set("q", query.trim());
    const next = `${window.location.pathname}${p.size ? `?${p}` : ""}`;
    window.history.replaceState(null, "", next);
  }, [ready, wing, query]);

  // Press / anywhere to jump to the search box.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      const typing = t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
      if (e.key === "/" && !typing) {
        e.preventDefault();
        input.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const needle = query.trim().toLowerCase();
  const found = registry.filter((m) => matches(m.slug, needle));
  const shown = found.filter((m) => wing === "All" || m.wing === wing);

  return (
    <>
      <div className="ix-bar">
        <div className="gw-seg" role="group" aria-label="Filter by category">
          {(["All", ...wings.map((w) => w.name)] as Filter[]).map((name) => (
            <button key={name} type="button" aria-pressed={wing === name} onClick={() => setWing(name)}>
              {name === "All" ? "All" : wingLabel(name)}
              <span>{name === "All" ? found.length : found.filter((m) => m.wing === name).length}</span>
            </button>
          ))}
        </div>
        <label className="ix-search">
          <Search />
          <input
            ref={input}
            type="search"
            placeholder="Search components"
            aria-label="Search components"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setQuery("");
            }}
          />
          <kbd aria-hidden="true">/</kbd>
        </label>
      </div>

      {/* The counts are on the category buttons; this line is for screen readers. */}
      <p className="sr-only" aria-live="polite">
        {shown.length} {shown.length === 1 ? "component" : "components"} shown
      </p>

      {shown.length ? (
        <div className="ix-grid">
          {shown.map((meta) => (
            <article className={wide.has(meta.slug) ? "ix-card ix-wide" : "ix-card"} key={meta.slug}>
              <Stage slug={meta.slug} />
              <a className="ix-open" href={`/exhibits/${meta.slug}`} tabIndex={-1} aria-hidden="true">
                Open <ArrowRight />
              </a>
              <div className="ix-cap">
                <h2>
                  <a href={`/exhibits/${meta.slug}`}>
                    {meta.name}
                    <ArrowRight />
                  </a>
                </h2>
                <span className="mono">{wingLabel(meta.wing)}</span>
              </div>
            </article>
          ))}

          <article className="ix-card ix-suggest">
            <div className="ix-stage">
              <Glint pose="pearl" size={88} />
              <p>Tell us what you would like to show on your site.</p>
            </div>
            <div className="ix-cap">
              <h2>
                <a href={site.suggestExhibit}>
                  Suggest a component
                  <span className="sr-only"> (opens GitHub)</span>
                </a>
              </h2>
              <span className="mono">GitHub</span>
            </div>
          </article>
        </div>
      ) : (
        <div className="ix-empty">
          <Glint pose="asleep" size={96} />
          <p>No component matches “{query.trim()}”.</p>
          <button
            type="button"
            className="btn btn-p btn-s"
            onClick={() => {
              setQuery("");
              setWing("All");
              input.current?.focus();
            }}
          >
            Clear search
          </button>
        </div>
      )}
    </>
  );
}
