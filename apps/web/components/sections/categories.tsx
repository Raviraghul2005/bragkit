import { ExhibitView } from "../exhibit-view";
import { ArrowRight } from "../icons";
import { inCategory, registry, shownCategories } from "@/lib/exhibits";

/**
 * One candy case per category, laid out as a bento: the name, how many components, who it is for,
 * and one of its components peeking out of the case. Pointing at a case lifts the object out.
 * The object is only a picture of the category: it is inert, and the whole case links to the category.
 */
const cases: Record<string, { pick: string; also?: string; colour: string; size: "half" | "third" | "full"; scale: number }> = {
  shop: { pick: "price-tag", colour: "c-ap", size: "half", scale: 0.95 },
  events: { pick: "admission-ticket", colour: "c-li", size: "half", scale: 0.8 },
  messages: { pick: "sticky-note", colour: "c-mi", size: "third", scale: 0.75 },
  status: { pick: "kettle", colour: "c-ro", size: "third", scale: 0.75 },
  progress: { pick: "punch-card", colour: "c-ap", size: "third", scale: 0.7 },
  travel: { pick: "boarding-pass", colour: "c-li", size: "third", scale: 0.62 },
  media: { pick: "cassette", colour: "c-mi", size: "third", scale: 0.62 },
  data: { pick: "gauge", colour: "c-ro", size: "third", scale: 0.7 },
  personal: { pick: "open-for-work", also: "calling-cards", colour: "c-ap", size: "full", scale: 0.8 },
};
const order = Object.keys(cases);

/** The name with its last word and the arrow kept together, so the arrow never sits alone on a line. */
function lastWord(name: string) {
  const i = name.lastIndexOf(" ");
  return (
    <>
      {i > 0 ? name.slice(0, i + 1) : null}
      <span className="nowrap">
        {i > 0 ? name.slice(i + 1) : name}
        <ArrowRight />
      </span>
    </>
  );
}

export function Categories() {
  const groups = shownCategories().sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));

  return (
    <section className="wrap sec" id="collection">
      <div className="head">
        <div className="head-title">
          <span className="mono">{registry.length} components</span>
          <h2 className="h2">
            {groups.length === 9 ? "Nine" : groups.length} <em>categories.</em>
          </h2>
        </div>
        <p className="lede">Each component is a separate import, so your site only loads the ones you use.</p>
      </div>

      <div className="bento">
        {groups.map((g, i) => {
          const c = cases[g.slug] ?? { pick: inCategory(g.slug)[0]?.slug, colour: "c-mi", size: "third", scale: 0.7 };
          const count = inCategory(g.slug).length;
          return (
            <div key={g.slug} className={`case bento-case bento-${c.size} ${c.colour}`} data-tilt={i % 2 ? "right" : "left"}>
              <div className="bento-text">
                <span className="mono">
                  {count} {count === 1 ? "component" : "components"}
                </span>
                <h3>
                  <a className="bento-link" href={`/components/${g.slug}`}>
                    {lastWord(g.name)}
                  </a>
                </h3>
                <p>{g.line}</p>
              </div>
              {c.pick ? (
                <div className="bento-object" aria-hidden="true" inert>
                  {"also" in c && c.also ? <ExhibitView slug={c.also} scale={c.scale} theme="light" /> : null}
                  <ExhibitView slug={c.pick} scale={c.scale} theme="light" />
                </div>
              ) : null}
            </div>
          );
        })}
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
