import { CopyButton } from "../copy-command";
import { Glint } from "../glint";

const meta = [
  ["Price", "Free"],
  ["Licence", "MIT"],
  ["Works with", "React 18, 19"],
  ["Setup", "3 lines"],
];

export function GoldenTicket() {
  return (
    <section className="wrap sec sec-ticket">
      <div className="ticket">
        {/* The brass, notches and all; its shadow follows the notches. */}
        <span className="t-paper" aria-hidden="true">
          <span />
        </span>
        <div className="t-clip" aria-hidden="true">
          <span className="shine" />
        </div>
        <div className="t-perch" aria-hidden="true">
          <Glint pose="shades" size={190} sticker />
        </div>
        <div className="t-main">
          <span className="t-mono">Get started</span>
          <h2 className="t-h">
            Add it to
            <br />
            <em>your site.</em>
          </h2>
          <dl className="t-meta">
            {meta.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="t-stub">
          <div style={{ display: "grid", gap: 6 }}>
            <span className="t-mono">Install</span>
            <span className="t-no">One command</span>
          </div>
          <div style={{ display: "grid", gap: 10 }}>
            <CopyButton />
            <a className="btn btn-ghost btn-block" href="#collection">
              Browse components
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
