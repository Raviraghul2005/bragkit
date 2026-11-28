import type { Metadata } from "next";
import { CopyPlate } from "@/components/copy-command";
import { GalleryWall } from "@/components/gallery-wall";
import { Footer } from "@/components/sections/footer";
import { Nav } from "@/components/sections/nav";
import { registry } from "@/lib/exhibits";
import "./exhibits.css";

export const metadata: Metadata = {
  title: "All components — Bragkit",
  description: "Every Bragkit component, live and grouped by category: tickets, receipts, gauges, door signs and more. Open one to change its props and copy the code.",
};

export default function Exhibits() {
  return (
    <>
      <Nav home="/" />
      <main className="wrap gw">
        <header className="ix-head">
          <span className="mono">Components</span>
          <h1 className="h2">
            All <em>components.</em>
          </h1>
          <div className="ix-head-row">
            <p className="lede">
              React components that feel like real objects. Everything here is live: hover and click to try it.
              Open one to change its props and copy the code. The data in the demos is made up.
            </p>
            <div className="cta-row ix-cta">
              <CopyPlate />
              <a className="btn btn-p" href="/docs">
                Read the docs
              </a>
            </div>
          </div>
        </header>
        <GalleryWall />
      </main>
      <Footer />
    </>
  );
}
