import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExhibitView } from "@/components/exhibit-view";
import { bySlug, demoProps, registry } from "@/lib/exhibits";
import "../../components/exhibits.css";

// The contact sheet: one component at three scales, in light and dark, and in a 320px column.
// A review page for the quality bar. It is not linked from the site.
export const metadata: Metadata = { title: "Contact sheet — Bragkit", robots: { index: false } };

export function generateStaticParams() {
  return registry.map((m) => ({ slug: m.slug }));
}

// Three values of --bk-scale: smaller, normal, bigger.
const sizes = [0.8, 1, 1.25] as const;

export default async function Sheet({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ p?: string }>;
}) {
  const { slug } = await params;
  const meta = bySlug(slug);
  if (!meta) notFound();
  // ?p={"sent":true} shows another state of the component, for review.
  const { p } = await searchParams;
  // Only the component's own data props are taken from the link: no style, class or id, and nothing
  // the component does not list. So a crafted link can change the words, never the page.
  let extra: Record<string, unknown> = {};
  try {
    const given = p && p.length < 4000 ? (JSON.parse(p) as unknown) : {};
    if (given && typeof given === "object" && !Array.isArray(given)) {
      extra = Object.fromEntries(
        Object.entries(given).filter(([key]) => key in meta.props && meta.props[key].type !== "function" && !["style", "className", "id"].includes(key)),
      );
    }
  } catch {}
  const props = { ...demoProps(meta), ...extra };

  return (
    <main className="sheet">
      <p className="mono">
        No. {meta.number} · {meta.name} · contact sheet
      </p>
      {(["light", "dark"] as const).map((theme) => (
        <section key={theme} className="sheet-row" data-theme={theme} id={theme}>
          {sizes.map((size) => (
            <div className="sheet-cell" key={size}>
              <span className="mono">
                {theme} · scale {size}
              </span>
              <ExhibitView slug={slug} scale={size} props={props} theme={theme} />
            </div>
          ))}
        </section>
      ))}
      {/* Question 9: on a stranger's site. Another font, their accent, smaller corners, a grey page. */}
      {(["light", "dark"] as const).map((theme) => (
        <section key={`s-${theme}`} className="sheet-row sheet-stranger" data-theme={theme} id={`stranger-${theme}`}>
          <div className="sheet-cell">
            <span className="mono">{theme} · another site: accent #0f766e, system font, radius 4px</span>
            <div style={{ "--bk-accent": "#0f766e", "--bk-font-sans": "Georgia, 'Times New Roman', serif", "--bk-radius": "4px" } as React.CSSProperties}>
              <ExhibitView slug={slug} props={props} theme={theme} />
            </div>
          </div>
          <div className="sheet-cell">
            <span className="mono">{theme} · accent #7c3aed, Segoe UI, radius 1.4em</span>
            <div style={{ "--bk-accent": "#7c3aed", "--bk-font-sans": "'Segoe UI', system-ui, sans-serif", "--bk-radius": "1.4em" } as React.CSSProperties}>
              <ExhibitView slug={slug} props={props} theme={theme} />
            </div>
          </div>
        </section>
      ))}
      <section className="sheet-row sheet-narrow" data-theme="light" id="narrow">
        <div className="sheet-cell sheet-320">
          <span className="mono">320px wide</span>
          <ExhibitView slug={slug} props={props} theme="light" />
        </div>
      </section>
    </main>
  );
}
