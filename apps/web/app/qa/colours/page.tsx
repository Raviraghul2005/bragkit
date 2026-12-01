import type { Metadata } from "next";
import { ExhibitView } from "@/components/exhibit-view";
import { demoProps, registry } from "@/lib/exhibits";
import "./colours.css";

// The colour test: every component in one accent colour, light or dark, in one finish.
// A review page for the quality pass (QUALITY.md, section 5). Not linked from the site.
//   /qa/colours?c=E11D48&t=dark&f=full&only=menu-board,gauge
export const metadata: Metadata = { title: "Colour test — Bragkit", robots: { index: false } };

/** The twelve test colours from QUALITY.md. */
const TEST_COLOURS: Array<[hex: string, name: string]> = [
  ["E11D48", "red"],
  ["F97316", "orange"],
  ["FACC15", "yellow"],
  ["84CC16", "lime"],
  ["10B981", "green"],
  ["06B6D4", "cyan"],
  ["2563EB", "blue"],
  ["7C3AED", "violet"],
  ["EC4899", "pink"],
  ["78350F", "brown"],
  ["111827", "near-black"],
  ["F5F5F4", "near-white"],
];

export default async function Colours({ searchParams }: { searchParams: Promise<{ c?: string; t?: string; f?: string; only?: string }> }) {
  const q = await searchParams;
  const hex = /^[0-9a-f]{6}$/i.test(q.c ?? "") ? (q.c as string) : "";
  const theme = q.t === "dark" ? "dark" : "light";
  const finish = q.f === "full" ? "full" : "subtle";
  const only = q.only ? new Set(q.only.split(",")) : null;
  const shown = registry.filter((m) => !only || only.has(m.slug));
  const name = TEST_COLOURS.find(([h]) => h.toLowerCase() === hex.toLowerCase())?.[1] ?? (hex ? "custom" : "default");
  return (
    <main className="qa-colours" data-theme={theme}>
      <p className="mono">
        {hex ? `#${hex.toUpperCase()} ${name}` : "default colour"} · {theme} · finish {finish} · {shown.length} components
      </p>
      <nav className="mono qa-swatches">
        {TEST_COLOURS.map(([h, n]) => (
          <a key={h} href={`?c=${h}&t=${theme}&f=${finish}`} style={{ background: `#${h}` }} title={n} />
        ))}
      </nav>
      <div className="qa-grid">
        {shown.map((m) => (
          <figure key={m.slug} className="qa-cell" data-slug={m.slug}>
            <figcaption className="mono">{m.slug}</figcaption>
            <div style={hex ? ({ "--bk-accent": `#${hex}` } as React.CSSProperties) : undefined}>
              <ExhibitView slug={m.slug} props={{ ...demoProps(m), finish }} theme={theme} scale={0.8} />
            </div>
          </figure>
        ))}
      </div>
    </main>
  );
}
