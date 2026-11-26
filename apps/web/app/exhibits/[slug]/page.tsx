import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExhibitRoom } from "@/components/exhibit-room";
import { ArrowRight } from "@/components/icons";
import { Footer } from "@/components/sections/footer";
import { Nav } from "@/components/sections/nav";
import { bySlug, defaultText, neighbours, registry, sharedProps, typeText, wingLabel } from "@/lib/exhibits";
import "../exhibits.css";

export function generateStaticParams() {
  return registry.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const meta = bySlug((await params).slug);
  if (!meta) return {};
  return { title: `${meta.name} — Bragkit`, description: meta.summary };
}

export default async function ExhibitPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const meta = bySlug(slug);
  if (!meta) notFound();
  const { prev, next } = neighbours(slug);

  return (
    <>
      <Nav home="/" />
      <main className="wrap xp">
        <header className="xp-head">
          <a className="mono xp-back" href="/exhibits">
            All components
          </a>
          <span className="mono">
            {wingLabel(meta.wing)}
          </span>
          <h1 className="h2">
            <em>{meta.name}</em>
          </h1>
          <p className="lede">{meta.summary}</p>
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
            <pre className="code-light">{`import { ${meta.component} } from "bragkit"\n// or only this exhibit:\nimport { ${meta.component} } from "bragkit/${meta.slug}"`}</pre>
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

        <nav className="xp-walk" aria-label="Other components">
          <a href={`/exhibits/${prev.slug}`}>
            <span className="mono">Previous</span>
            <b>{prev.name}</b>
          </a>
          <a href={`/exhibits/${next.slug}`} className="xp-walk-next">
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
