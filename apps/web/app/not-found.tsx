import type { Metadata } from "next";
import { Glint } from "@/components/glint";
import { ArrowRight } from "@/components/icons";
import { Footer } from "@/components/sections/footer";
import { Nav } from "@/components/sections/nav";

export const metadata: Metadata = { title: "Page not found — Bragkit", robots: { index: false } };

/** Any address the site does not have: Glint asleep, what happened, and two ways on. */
export default function NotFound() {
  return (
    <div id="top">
      <Nav home="/" />
      <main className="wrap nf">
        <Glint pose="asleep" size={150} priority />
        <span className="mono">404</span>
        <h1 className="h2">
          Page not <em>found.</em>
        </h1>
        <p className="lede">The address may be mistyped, or the page has moved. Every component is still on the components page.</p>
        <div className="nf-actions">
          <a className="btn btn-l" href="/components">
            See all components
            <ArrowRight />
          </a>
          <a className="btn btn-p" href="/">
            Home
          </a>
        </div>
      </main>
      <Footer />
    </div>
  );
}
