import { CopyPlate } from "../copy-command";
import { Glint } from "../glint";
import { Check } from "../icons";

const facts = [
  "Typed props with autocomplete",
  "Your site only loads the components you import",
  "Change colours, fonts and sizes with CSS variables",
];

export function Developers() {
  return (
    <section className="wrap sec" id="developers">
      <div className="case c-co dev-case">
        <div className="g2 room-grid">
          <div className="stack-col" style={{ gap: 20 }}>
            <span className="mono">For developers</span>
            <h2 className="h2">
              Set up in <em>three lines.</em>
            </h2>
            <p className="dev-lede">
              Import the stylesheet once, then the components you want. Everything works from props: no API keys,
              no account, no server.
            </p>
            <ul className="facts">
              {facts.map((f) => (
                <li key={f}>
                  <Check />
                  {f}
                </li>
              ))}
            </ul>
            <div className="cta-row" style={{ marginTop: 12, justifyContent: "flex-start" }}>
              <CopyPlate />
              <a className="btn btn-p" href="/components">
                See all components
              </a>
            </div>
          </div>
          <div className="code-col">
            <div className="perch" aria-hidden="true">
              <Glint pose="shades" size={160} sticker />
            </div>
            <pre className="code">
              <em>import</em> {"{ NowPlaying, ContributionAlmanac, LocalTime }"} <em>from</em> {'"bragkit"'}
              {"\n"}
              <em>import</em> {'"bragkit/styles.css"'}
              {"\n\n"}
              <em>export default function</em> {"About() {\n  "}
              <em>return</em>
              {" (\n    <section>\n      "}
              <mark>{'<NowPlaying track="Baby" artist="Justin Bieber" />'}</mark>
              {"\n      "}
              <mark>{'<ContributionAlmanac user="octocat" />'}</mark>
              {"\n      "}
              <mark>{'<LocalTime zone="Europe/Lisbon" />'}</mark>
              {"\n    </section>\n  )\n}"}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
