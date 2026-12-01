import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExhibitRoom } from "@/components/exhibit-room";
import { ArrowRight } from "@/components/icons";
import { Footer } from "@/components/sections/footer";
import { Nav } from "@/components/sections/nav";
import { ExhibitView } from "@/components/exhibit-view";
import { GalleryWall } from "@/components/gallery-wall";
import {
  bySlug,
  categoryBySlug,
  categoryName,
  defaultText,
  inCategory,
  neighbours,
  registry,
  sharedProps,
  shownCategories,
  typeText,
} from "@/lib/exhibits";
import "../exhibits.css";

// One URL space for both: /components/shop is a category, /components/receipt is a component.
// A registry test keeps the two sets of names apart.
export function generateStaticParams() {
  return [...shownCategories().map((c) => ({ slug: c.slug })), ...registry.map((m) => ({ slug: m.slug }))];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cat = categoryBySlug(slug);
  if (cat) return { title: `${cat.name} components — Bragkit`, description: `${cat.line} React components that feel like real objects.` };
  const meta = bySlug(slug);
  if (!meta) return {};
  return { title: `${meta.name} — React component — Bragkit`, description: `${meta.summary} ${meta.moment}` };
}

function CategoryPage({ slug }: { slug: string }) {
  const cat = categoryBySlug(slug)!;
  const items = inCategory(slug);
  return (
    <>
      <Nav home="/" />
      <main className="wrap gw">
        <header className="ix-head">
          <a className="mono xp-back" href="/components">
            All components
          </a>
          <h1 className="h2">
            <em>{cat.name}.</em>
          </h1>
          <div className="ix-head-row">
            <p className="lede">
              {cat.line} {items.length} components. Hover and click to try them; open one to change its props and
              copy the code.
            </p>
          </div>
        </header>
        <GalleryWall only={slug} />
      </main>
      <Footer />
    </>
  );
}

export default async function ExhibitPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (categoryBySlug(slug) && inCategory(slug).length) return <CategoryPage slug={slug} />;
  const meta = bySlug(slug);
  if (!meta) notFound();
  const { prev, next } = neighbours(slug);
  const related = inCategory(meta.category).filter((m) => m.slug !== slug).slice(0, 3);
  const catShown = shownCategories().some((c) => c.slug === meta.category);

  return (
    <>
      <Nav home="/" />
      <main className="wrap xp">
        <header className="xp-head">
          <a className="mono xp-back" href="/components">
            All components
          </a>
          {catShown ? (
            <a className="mono xp-cat" href={`/components/${meta.category}`}>
              {categoryName(meta.category)}
            </a>
          ) : (
            <span className="mono">{categoryName(meta.category)}</span>
          )}
          <h1 className="h2">
            <em>{meta.name}</em>
          </h1>
          {meta.job ? <p className="xp-job">{meta.job}</p> : null}
          <p className="lede">{meta.summary}</p>
          <p className="xp-use">
            <span className="mono">Use it for</span> {meta.useFor.join(", ")}.
          </p>
          {meta.avoidFor?.length ? (
            <p className="xp-use">
              <span className="mono">Don&apos;t use it for</span> {meta.avoidFor.join(", ")}.
            </p>
          ) : null}
        </header>

        <ExhibitRoom meta={meta} />

        <section className="xp-notes">
          <div className="xp-how">
            <span className="mono">How it works</span>
            <dl>
              <dt>What it is</dt>
              <dd>{meta.object}</dd>
              <dt>On hover or tap</dt>
              <dd>{meta.moment}</dd>
              <dt>Data</dt>
              <dd>{meta.how}</dd>
            </dl>
            <pre className="code-light">{`import { ${meta.component} } from "bragkit"\n// or only this component:\nimport { ${meta.component} } from "bragkit/${meta.slug}"`}</pre>
          </div>
          <div className="xp-props">
            <span className="mono">Props</span>
            <table className="props">
              <thead>
                <tr>
                  <th scope="col">Prop</th>
                  <th scope="col">Type</th>
                  <th scope="col">Notes</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(meta.props).map(([name, spec]) => (
                  <tr key={name}>
                    <td>
                      <code>{name}</code>
                    </td>
                    <td>
                      <code>{typeText(spec)}</code>
                    </td>
                    <td>
                      {spec.description}
                      {defaultText(spec) ? ` Default ${defaultText(spec)}.` : ""}
                    </td>
                  </tr>
                ))}
                {sharedProps.map(([name, type, note]) => (
                  <tr key={name}>
                    <td>
                      <code>{name}</code>
                    </td>
                    <td>{type ? <code>{type}</code> : null}</td>
                    <td>{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {related.length ? (
          <section className="xp-related" aria-labelledby="related">
            <h2 id="related" className="mono">
              Related components
            </h2>
            <div className="xp-related-row">
              {related.map((m) => (
                <div key={m.slug} className="xp-related-card">
                  {/* The preview is a picture here: some components hold links of their own, and a
                      link cannot sit inside a link. The name below is the link, stretched over the card. */}
                  <div className="xp-related-stage" aria-hidden="true" inert>
                    <ExhibitView slug={m.slug} scale={0.8} />
                  </div>
                  <a className="xp-related-link" href={`/components/${m.slug}`}>
                    {m.name} <ArrowRight />
                  </a>
                  <span>{m.summary}</span>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        <nav className="xp-walk" aria-label="Other components">
          <a href={`/components/${prev.slug}`}>
            <span className="mono">Previous</span>
            <b>{prev.name}</b>
          </a>
          <a href={`/components/${next.slug}`} className="xp-walk-next">
            <span className="mono">Next</span>
            <b>
              {next.name} <ArrowRight />
            </b>
          </a>
        </nav>
      </main>
      <Footer />
    </>
  );
}
