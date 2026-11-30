import type { Metadata } from "next";
import { BuildDemo } from "@/components/build-demo";
import { Footer } from "@/components/sections/footer";
import { Nav } from "@/components/sections/nav";
import "./build.css";

export const metadata: Metadata = {
  title: "Build a page — Bragkit",
  description: "A sample landing page made only of Bragkit components: a lamp for dark mode, a waitlist ticket machine, a vending-machine price list, a filing-cabinet FAQ, a mailbox newsletter and a fortune-cookie banner.",
};

export default function Build() {
  return (
    <>
      <Nav home="/" />
      <main className="wrap bp-page">
        <header className="ix-head">
          <span className="mono">Build a page</span>
          <h1 className="h2">
            One page, <em>all objects.</em>
          </h1>
          <p className="lede">
            A sample landing page for a made-up bakery app, built only from Bragkit components. Everything works: pull
            the lamp to switch the whole site to dark, take a waitlist number, choose a plan, open the FAQ drawers. The
            small tags name each component; nothing you type is sent anywhere.
          </p>
        </header>
        <BuildDemo />
      </main>
      <Footer />
    </>
  );
}
