"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ExhibitView } from "./exhibit-view";
import { Glint } from "./glint";
import { ArrowRight, Search } from "./icons";
import { categoryName, registry, shownCategories, type ExhibitMeta } from "@/lib/exhibits";
import { site } from "@/lib/site";

type Filter = string; // "all" or a category slug

// Components that need more room across. They take two columns on wide screens.
const wide = new Set(["tech-stack", "contribution-almanac"]);

/**
 * The live preview. Every tile is the same height; a component taller or wider than the tile is
 * drawn a little smaller so it fits, rather than being cut off or stretching the row.
 */
function Stage({ slug }: { slug: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const fit = useRef<HTMLDivElement>(null);

  // Before the browser paints, so the first frame already has the right size.
  useLayoutEffect(() => {
    const s = stage.current;
    const f = fit.current;
    if (!s || !f) return;
    const measure = () => {
      const cs = getComputedStyle(s);
      const room = s.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      const h = f.offsetHeight; // the layout height, before the scale
      // The component keeps its natural width inside the tile; too wide, it is drawn smaller too.
      const child = f.firstElementChild as HTMLElement | null;
      const w = child ? Math.max(child.offsetWidth, child.scrollWidth) : 0;
      const roomW = f.clientWidth;
      const byH = h > room ? room / h : 1;
      const byW = w > roomW ? roomW / w : 1;
      f.style.setProperty("--fit", String(Math.max(0.5, Math.min(byH, byW))));
      // Shown only once it has its size, so it never flashes in big first.
      f.dataset.fit = "";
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
  // Every word must match somewhere: "code input" finds the one-time code input.
  const hay = [m.job ?? "", ...(m.keywords ?? []), m.name, m.slug, m.summary, categoryName(m.category), m.category, m.object, ...m.useFor].join(" ").toLowerCase();
  return needle.split(/\s+/).filter(Boolean).every((w) => hay.includes(w));
}

/** One component in the grid: the live preview and its name. */
function Card({ meta, showCategory = false }: { meta: ExhibitMeta; showCategory?: boolean }) {
  return (
    <article className={wide.has(meta.slug) ? "ix-card ix-wide" : "ix-card"}>
      <Stage slug={meta.slug} />
      <a className="ix-open" href={`/components/${meta.slug}`} tabIndex={-1} aria-hidden="true">
        Open <ArrowRight />
      </a>
      <div className="ix-cap">
        <h3>
          <a href={`/components/${meta.slug}`}>
            {meta.name}
            <ArrowRight />
          </a>
        </h3>
        {meta.job ? <span className="ix-job">{meta.job}</span> : null}
        {showCategory ? <span className="mono">{categoryName(meta.category)}</span> : null}
      </div>
    </article>
  );
}

/**
 * Every component in the registry, live, grouped by category. Filter by category or search by name,
 * category or use. `only` shows one category and hides the filter row (the category pages).
 */
export function GalleryWall({ only }: { only?: string } = {}) {
  const [wing, setWing] = useState<Filter>(only ?? "all");
  const [query, setQuery] = useState("");
  const [ready, setReady] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  // A shared link keeps its category and search: /components?c=shop&q=ticket
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const c = p.get("c");
    if (!only && c && shownCategories().some((g) => g.slug === c)) setWing(c);
    setQuery(p.get("q") ?? "");
    setReady(true);
  }, []);

  // Only after the link has been read, so the first render does not wipe it.
  useEffect(() => {
    if (!ready) return;
    const p = new URLSearchParams();
    if (wing !== "all" && !only) p.set("c", wing);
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
  const groups = shownCategories();
  // Categories with fewer than four components are not shown on their own yet: they sit under "More".
  const groupOf = (m: ExhibitMeta) => (groups.some((g) => g.slug === m.category) ? m.category : "more");
  const shown = found.filter((m) => wing === "all" || groupOf(m) === wing);
  const sections =
    wing === "all" && !needle
      ? [...groups.map((g) => ({ slug: g.slug, name: g.name, line: g.line })), { slug: "more", name: "More components", line: "Newer components, in categories that are still filling up." }]
          .map((g) => ({ ...g, items: shown.filter((m) => groupOf(m) === g.slug) }))
          .filter((g) => g.items.length)
      : [{ slug: "", name: "", line: "", items: shown }];

  const moreCount = registry.filter((m) => groupOf(m) === "more").length;
  const nav = [{ slug: "all", name: "All components" }, ...groups, ...(moreCount ? [{ slug: "more", name: "More" }] : [])];
  const countOf = (slug: string) => (slug === "all" ? found.length : found.filter((m) => groupOf(m) === slug).length);
  const pick = (slug: string) => {
    setWing(slug);
    // Back to the top of the list, so a new category starts at its first row.
    const top = (input.current?.closest(".ix-shell") as HTMLElement | null)?.getBoundingClientRect().top;
    if (top !== undefined && top < 0) window.scrollBy({ top: top - 96, behavior: "smooth" });
  };

  return (
    <div className="ix-shell">
      <aside className="ix-side">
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
        <nav className="ix-cats" aria-label="Categories">
          {nav.map((g) =>
            only ? (
              <a
                key={g.slug}
                href={g.slug === "all" ? "/components" : `/components/${g.slug}`}
                aria-current={g.slug === only ? "page" : undefined}
              >
                {g.name}
                <span>{g.slug === "all" ? registry.length : registry.filter((m) => groupOf(m) === g.slug).length}</span>
              </a>
            ) : (
              <button key={g.slug} type="button" aria-pressed={wing === g.slug} onClick={() => pick(g.slug)}>
                {g.name}
                <span>{countOf(g.slug)}</span>
              </button>
            ),
          )}
        </nav>
      </aside>

      <div className="ix-main">
      {/* The counts are on the category list; this line is for screen readers. */}
      <p className="sr-only" aria-live="polite">
        {shown.length} {shown.length === 1 ? "component" : "components"} shown
      </p>

      {shown.length ? (
        <>
          {sections.map((sec) => (
            <section className="ix-sec" key={sec.slug || "found"} aria-labelledby={sec.slug ? `sec-${sec.slug}` : undefined}>
              {sec.name ? (
                <header className="ix-sec-head">
                  <h2 id={`sec-${sec.slug}`}>
                    {sec.slug === "more" ? sec.name : <a href={`/components/${sec.slug}`}>{sec.name}</a>}
                    <span className="mono">{sec.items.length}</span>
                  </h2>
                  <p>{sec.line}</p>
                </header>
              ) : null}
              <div className="ix-grid">
                {sec.items.map((meta) => (
                  <Card meta={meta} key={meta.slug} showCategory={!sec.name} />
                ))}
              </div>
            </section>
          ))}
        <div className="ix-grid ix-grid-end">
          <article className="ix-card ix-suggest">
            <div className="ix-stage">
              <Glint pose="pearl" size={88} />
              <p>Tell us what you would like to show on your site.</p>
            </div>
            <div className="ix-cap">
              <h3>
                <a href={site.suggestExhibit}>
                  Suggest a component
                  <span className="sr-only"> (opens GitHub)</span>
                </a>
              </h3>
              <span className="mono">GitHub</span>
            </div>
          </article>
        </div>
        </>
      ) : (
        <div className="ix-empty">
          <Glint pose="asleep" size={96} />
          <p>No component matches “{query.trim()}”.</p>
          <button
            type="button"
            className="btn btn-p btn-s"
            onClick={() => {
              setQuery("");
              setWing(only ?? "all");
              input.current?.focus();
            }}
          >
            Clear search
          </button>
        </div>
      )}
      </div>
    </div>
  );
}
