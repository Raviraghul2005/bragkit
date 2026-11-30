import { VisitorsBook } from "bragkit";
import { site } from "@/lib/site";

// Short questions people ask before installing, with straight answers.
const faq: [string, string, string][] = [
  ["Is it free?", "Yes.", "MIT licence. No account, no sign-up."],
  ["How do I install it?", `${site.install}.`, "pnpm, yarn and bun work too."],
  ["What do I need?", "React 18 or 19.", "Works with Next.js, Vite and Astro."],
  ["Can I change how it looks?", "Yes.", "Set your accent colour, font and corner radius with three CSS variables."],
  ["Is it only for portfolios?", "No.", "There are controls, form inputs, landing page sections, AI app pieces, shop, event, media and dashboard components, and toasts, loaders and error states."],
  ["Do the controls work in my forms?", "Yes.", "They are real inputs underneath, with name, value, onChange, required and a ref, so plain forms and form libraries work."],
  ["Is there a dark mode?", "Yes.", "Every component has a light and a dark theme."],
  ["Does it track anything?", "No.", "You pass the data in. The only request it makes is to load GitHub data, and only if you give it a username."],
  ["Is it accessible?", "Yes.", "Keyboard friendly, and motion stops for people who turn it off."],
  ["Can I use the name or Glint?", "Not for your own product.", "The code is MIT; the name Bragkit and Glint the magpie are the owner's. A fork needs its own name and logo."],
  ["Found a bug?", "Tell us.", "Open an issue on GitHub."],
];

export function VisitorInformation() {
  return (
    <section className="wrap sec" id="faq">
      <div className="head">
        <div className="head-title">
          <span className="mono">FAQ</span>
          <h2 className="h2">
            Good <em>to know.</em>
          </h2>
        </div>
        <p className="lede">Quick answers before you install.</p>
      </div>
      <dl className="info">
        {faq.map(([question, answer, detail]) => (
          <div key={question}>
            <dt>{question}</dt>
            <dd>
              {question === "Found a bug?" ? (
                <>
                  {answer} <a href={site.issues}>{detail}</a>
                </>
              ) : (
                <>
                  {answer} <span>{detail}</span>
                </>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function BookAndPatrons() {
  return (
    <section className="wrap sec">
      <div className="g2">
        <div className="case c-pl case-split">
          <div className="case-body">
            <span className="mono">Guestbook</span>
            <h3>Sign the guestbook.</h3>
            <p>Leave your name and a link to your site. You can add the same guestbook to your own.</p>
            <div className="book-floor">
              <VisitorsBook entries={[]} tone="plain" caption="Guestbook" style={{ "--bk-scale": 0.8 }} />
            </div>
          </div>
          <a className="btn btn-l case-cta" href={site.signBook}>
            Sign it on GitHub
          </a>
        </div>
        <div className="case c-ro case-split" id="patrons">
          <div className="case-body">
            <span className="mono">Sponsors</span>
            <h3>Support Bragkit.</h3>
            <p>Bragkit is free and open source. Sponsors will be listed here, with a link to their site.</p>
            <div className="plates">
              <span className="plate plate-sm">Your name here</span>
              <span className="plate plate-sm">Your company</span>
              <span className="plate plate-sm">Your project</span>
            </div>
          </div>
          <span className="mono case-cta">Sponsorship opens after the first release</span>
        </div>
      </div>
    </section>
  );
}
