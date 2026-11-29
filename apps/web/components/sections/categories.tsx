import { ArrowRight } from "../icons";
import { inCategory, registry, shownCategories } from "@/lib/exhibits";

// The order a stranger is most likely to look in.
const order = ["shop", "events", "messages", "status", "progress", "travel", "media", "data", "personal"];

/** The categories, as a short list of links. The components themselves live on /components and the category pages. */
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

      <ul className="cats-list">
        {groups.map((g) => (
          <li key={g.slug}>
            <a href={`/components/${g.slug}`}>
              <span className="cats-top">
                <span className="cats-name">{g.name}</span>
                <span className="cats-count">{inCategory(g.slug).length}</span>
                <ArrowRight />
              </span>
              <span className="cats-line">{g.line}</span>
            </a>
          </li>
        ))}
      </ul>

      <div className="browse">
        <a className="btn btn-p" href="/components">
          See all {registry.length} components
          <ArrowRight />
        </a>
      </div>
    </section>
  );
}
