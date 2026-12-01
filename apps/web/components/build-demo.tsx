"use client";

import { useState, type ReactNode } from "react";
import { CorkBoard, FilingCabinet, FortuneCookie, LabelMaker, Mailbox, MarqueeSign, MenuBoard, TakeANumber } from "bragkit";
import { ThemeLamp } from "./theme-lamp";

/** A small tag naming the component a part of the sample page is made of, linking to its page. */
function Made({ slug, name }: { slug: string; name: string }) {
  return (
    <a className="bp-made" href={`/components/${slug}`}>
      {name}
    </a>
  );
}

function Part({ id, title, slug, name, children }: { id: string; title: ReactNode; slug: string; name: string; children: ReactNode }) {
  return (
    <section className="bp-part" aria-labelledby={`bp-${id}`}>
      <div className="bp-part-head">
        <h2 id={`bp-${id}`} className="bp-h2">
          {title}
        </h2>
        <Made slug={slug} name={name} />
      </div>
      {children}
    </section>
  );
}

const plans = [
  { name: "Taster", description: "Try one loaf a week.", price: 0, features: ["One loaf a week", "Pick-up only"], cta: "Join free", href: "#bp-waitlist" },
  { name: "Household", description: "Fresh bread for a family.", price: 18, features: ["Three loaves a week", "Free delivery", "Pause any time"], highlighted: true, href: "#bp-waitlist" },
  { name: "Café", description: "For cafés and offices.", price: 90, features: ["Daily delivery", "Pastries too", "One invoice"], href: "#bp-waitlist" },
];

const faq = [
  { question: "Where do you deliver?", answer: "Leeds and York for now. Tell us your town on the waitlist and we'll tell you when we reach it." },
  { question: "When does the bread arrive?", answer: "Before 7am, baked the same night by a bakery near you." },
  { question: "Can I pause a week?", answer: "Yes. Pause from the app by Thursday and that week is free." },
];

/**
 * A sample landing page for an invented bakery app, made only of Bragkit components. Every word and
 * number on it is made up; nothing is sent anywhere.
 */
export function BuildDemo() {
  const [cookie, setCookie] = useState(true);
  return (
    <div className="bp-frame">
      <MarqueeSign message="Now delivering in York" note="Join the waitlist below" onClose={() => {}} style={{ width: "100%" }} />

      <header className="bp-nav">
        <span className="bp-brand">Crumb</span>
        <nav className="bp-links" aria-label="Sample site">
          <a href="#bp-how">How it works</a>
          <a href="#bp-pricing">Pricing</a>
          <a href="#bp-faq">FAQ</a>
        </nav>
        <span className="bp-lamp">
          <ThemeLamp style={{ "--bk-scale": 0.42 }} />
          <Made slug="pull-chain" name="Pull Chain" />
        </span>
      </header>

      <section className="bp-hero" id="bp-waitlist" aria-labelledby="bp-hero-title">
        <div className="bp-hero-copy">
          <h1 id="bp-hero-title" className="bp-h1">
            Fresh bread, <em>before breakfast.</em>
          </h1>
          <p className="bp-lede">Crumb brings loaves from the bakery round the corner to your door by 7am. We open in York in spring. Take a number and we'll call you in order.</p>
          <Made slug="take-a-number" name="Take a Number" />
        </div>
        <TakeANumber next={1284} labels={{ join: "Get early access" }} />
      </section>

      <Part id="how" title="Why people wait for it" slug="label-maker" name="Label Maker">
        <LabelMaker
          items={[
            { label: "Baked last night", note: "Every loaf comes out of the oven after midnight." },
            { label: "From your street", note: "Small bakeries near you, never a factory." },
            { label: "Pause any week", note: "Away on holiday? Skip it, free." },
          ]}
        />
      </Part>

      <Part id="pricing" title="Pricing" slug="menu-board" name="Menu Board">
        <MenuBoard plans={plans} currency="GBP" locale="en-GB" footnote="Prices include delivery. Cancel any time." />
      </Part>

      <Part id="say" title="What people say" slug="cork-board" name="Cork Board">
        <CorkBoard />
      </Part>

      <Part id="faq" title="Questions" slug="filing-cabinet" name="Filing Cabinet">
        <FilingCabinet items={faq} />
      </Part>

      <Part id="news" title="News from the oven" slug="mailbox" name="Mailbox">
        <Mailbox labels={{ title: "The Crumb letter", note: "New bakeries, once a month." }} />
      </Part>

      <footer className="bp-foot">
        <span className="bp-brand">Crumb</span>
        <span>A made-up company, for this demo only.</span>
      </footer>

      {cookie ? (
        <div className="bp-cookie">
          <FortuneCookie message="Crumb uses one cookie to remember your basket." remember={false} onDone={() => setCookie(false)} />
          <Made slug="fortune-cookie" name="Fortune Cookie" />
        </div>
      ) : null}
    </div>
  );
}
