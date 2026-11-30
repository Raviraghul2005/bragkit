import { Fragment, type CSSProperties, type ReactNode } from "react";
import { CopyPlate } from "../copy-command";
import { ExhibitView } from "../exhibit-view";
import { Glint } from "../glint";
import { ArrowRight } from "../icons";
import { ThemeLamp } from "../theme-lamp";

interface HangProps {
  side: "left" | "right";
  /** Distance from the page edge: [minimum, offset from centre]. */
  inset: [string, number];
  drop: number;
  from: number;
  to: number;
  dur: number;
  z: number;
  /** The second copy that makes the phone rail loop: hidden from screen readers and the keyboard. */
  copy?: boolean;
  children: ReactNode;
}

/** A frame hanging from the rail on a wire, swaying slowly. */
function Hang({ side, inset, drop, from, to, dur, z, copy = false, children }: HangProps) {
  const style = {
    [side]: `max(${inset[0]}, calc(50% - ${inset[1]}px))`,
    zIndex: z,
    "--drop": `${drop}px`,
    "--a": `${from}deg`,
    "--b": `${to}deg`,
    "--dur": `${dur}s`,
  } as CSSProperties;
  return (
    <div className={copy ? "hang hang-copy" : "hang"} style={style} aria-hidden={copy || undefined} inert={copy}>
      <i className="wire" aria-hidden="true" />
      <i className="nail" aria-hidden="true" />
      {children}
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero">
      <div className="rail" aria-hidden="true" />

      <div className="hero-copy">
        <h1 className="h1 hero-h1">
          Components
          <br />
          that feel <em>real.</em>
        </h1>
        <p className="lede" style={{ maxWidth: "27em" }}>
          React components that look and move like real objects: a lamp you pull for dark mode, a lock for one-time
          codes, a ticket machine for your waitlist, a vending machine for your prices. Real inputs underneath. One
          import each.
        </p>
        <div className="cta-row">
          <CopyPlate />
          <a className="btn btn-l" href="#collection">
            Browse components
            <ArrowRight />
          </a>
        </div>
        <span className="small">Free and open source · React 18 and 19 · No account needed</span>
      </div>

      <div className="hangs">
        {/* On phones the frames slide along the rail without end: the set is drawn twice and the
            track moves by exactly one set, so the loop has no seam. The copy only shows there. */}
        <div className="hangs-track">
          {[false, true].map((copy) => (
            <Fragment key={String(copy)}>
              <Hang side="left" inset={["2%", 650]} drop={70} from={-2.2} to={1} dur={6.5} z={2} copy={copy}>
                <div className="perched">
                  <ExhibitView slug="take-a-number" scale={0.72} />
                  <div className="bird" aria-hidden="true">
                    <Glint pose="shades" size={96} sticker />
                  </div>
                </div>
              </Hang>
              <Hang side="left" inset={["4.5%", 618]} drop={470} from={1.6} to={-1.2} dur={8} z={1} copy={copy}>
                <ExhibitView slug="rubber-stamp" scale={0.85} />
              </Hang>
              <Hang side="right" inset={["4%", 600]} drop={2} from={1.2} to={-1.2} dur={7.4} z={3} copy={copy}>
                {copy ? <ExhibitView slug="pull-chain" scale={0.82} /> : <ThemeLamp style={{ "--bk-scale": 0.82 }} />}
              </Hang>
              <Hang side="right" inset={["2%", 650]} drop={360} from={-1.8} to={1.4} dur={9} z={1} copy={copy}>
                <ExhibitView slug="combination-lock" scale={0.78} props={{ label: "Code", code: "123456" }} />
              </Hang>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
