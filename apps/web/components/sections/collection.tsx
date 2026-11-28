import { ExhibitView } from "../exhibit-view";
import { ArrowRight } from "../icons";
import { bySlug, registry, categoryName } from "@/lib/exhibits";

// Six highlights, in hanging order. The full list is at /components.
const highlights: Array<{ slug: string; tone: string; span: string }> = [
  { slug: "now-playing", tone: "c-ap", span: "s2" },
  { slug: "status-card", tone: "c-li", span: "s2" },
  { slug: "open-for-work", tone: "c-pl", span: "s2" },
  { slug: "currently-reading", tone: "c-ro", span: "s2" },
  { slug: "visitors-book", tone: "c-mi", span: "s2" },
  { slug: "head-count", tone: "c-pl", span: "s2" },
];

export function Collection() {
  const shown = highlights.flatMap((h) => {
    const meta = bySlug(h.slug);
    return meta ? [{ ...h, meta }] : [];
  });

  return (
    <section className="wrap sec" id="collection">
      <div className="head">
        <div className="head-title">
          <span className="mono">Components</span>
          <h2 className="h2">
            Hover them,
            <br />
            <em>tap them.</em>
          </h2>
        </div>
        <p className="lede">
          Every component reacts when someone hovers or taps it. Each one is a separate import, so your site only
          loads the ones you use.
        </p>
      </div>

      <div className="bento">
        {shown.map(({ slug, tone, span, meta }) => (
          <div className={`case ${tone} ${span} hl`} key={slug}>
            <span className="mono">{categoryName(meta.category)}</span>
            <h3>
              <a href={`/components/${slug}`}>{meta.name}</a>
            </h3>
            <p>{meta.summary}</p>
            <div className="hl-floor">
              <ExhibitView slug={slug} />
            </div>
          </div>
        ))}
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
