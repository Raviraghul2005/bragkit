import type { Metadata } from "next";
import { CopyPlate } from "@/components/copy-command";
import { GalleryWall } from "@/components/gallery-wall";
import { Footer } from "@/components/sections/footer";
import { Nav } from "@/components/sections/nav";
import { registry } from "@/lib/exhibits";
import "./exhibits.css";

export const metadata: Metadata = {
  title: "All components — Bragkit",
  description: "Every Bragkit component, live. Open one to change its props and copy the code.",
};

export default function Exhibits() {
  return (
    <>
      <Nav home="/" />
      <main className="wrap gw">
        <header className="gw-head">
          <span className="mono">{registry.length} components</span>
          <h1 className="h2">
            All <em>components.</em>
          </h1>
          <p className="lede">
            Everything here is live. Open a component to change its props and copy the code. The data in the demos
            is made up.
          </p>
          <div className="cta-row gw-cta">
            <CopyPlate />
            <a className="btn btn-p" href="/docs">
              Read the docs
            </a>
          </div>
        </header>
        <GalleryWall />
      </main>
      <Footer />
    </>
  );
}
