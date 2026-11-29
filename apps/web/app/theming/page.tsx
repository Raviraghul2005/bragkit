import type { Metadata } from "next";
import { Footer } from "@/components/sections/footer";
import { Nav } from "@/components/sections/nav";
import { ThemingLab } from "@/components/theming-lab";
import "../components/exhibits.css";

export const metadata: Metadata = {
  title: "Make it match your site — Bragkit",
  description: "Set three CSS variables, an accent colour, a font and a corner radius, and every Bragkit component follows your brand.",
};

export default function Theming() {
  return (
    <>
      <Nav home="/" />
      <main className="wrap gw">
        <header className="ix-head">
          <span className="mono">Theming</span>
          <h1 className="h2">
            Make it match <em>your site.</em>
          </h1>
          <div className="ix-head-row">
            <p className="lede">
              Three CSS variables carry across every component: your accent colour, your font and your corner
              radius. Pick them here, watch the components change, then copy the CSS.
            </p>
          </div>
        </header>
        <ThemingLab />

        <section className="lab-notes">
          <div>
            <h2 className="mono">Where to put it</h2>
            <p>
              On <code>:root</code> for the whole site, or on any element to change only what is inside it. One
              component takes the same variables through its <code>style</code> prop:{" "}
              <code>{`style={{ "--bk-accent": "#e11d48" }}`}</code>.
            </p>
          </div>
          <div>
            <h2 className="mono">What each one does</h2>
            <p>
              <code>--bk-accent</code> is the one strong colour in a component: a sale price, a stamp, a lamp, a
              band. <code>--bk-font-sans</code> sets every word; titles follow it unless you also set{" "}
              <code>--bk-font-display</code>. <code>--bk-radius</code> is the base corner; each object rounds by a
              share of it, so <code>0</code> makes everything square.
            </p>
          </div>
          <div>
            <h2 className="mono">Colours and dark mode</h2>
            <p>
              The <code>tone</code> prop picks one of five colours for the object itself (apricot, lilac, mint,
              rose, cobalt) or <code>plain</code>. Dark mode follows <code>data-theme=&quot;dark&quot;</code> on any
              parent, or the <code>theme</code> prop. Materials such as paper, brass and leather keep their colour in
              the dark, like real objects under a lamp.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
