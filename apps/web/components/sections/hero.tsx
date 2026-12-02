import { Fragment, type CSSProperties, type ReactNode } from "react";
import { CopyPlate } from "../copy-command";
import { ExhibitView } from "../exhibit-view";
import { Glint } from "../glint";
import { ArrowRight } from "../icons";
import { ThemeLamp } from "../theme-lamp";

interface HangProps {
  side: "left" | "right";
  /** What it hangs by, as the real object does: a string, a lanyard or a lamp's cable. */
  by: "string" | "lanyard" | "cable";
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

/**
 * An object hanging from the rail, swaying slowly. A string or a cable is drawn from the rail down to
 * the object's own; a lanyard is the object's own, made long enough to reach the rail.
 */
function Hang({ side, inset, by, drop, from, to, dur, z, copy = false, children }: HangProps) {
  const style = {
    [side]: `max(${inset[0]}, calc(50% - ${inset[1]}px))`,
    zIndex: z,
    "--drop": `${drop}px`,
    "--a": `${from}deg`,
    "--b": `${to}deg`,
    "--dur": `${dur}s`,
  } as CSSProperties;
  return (
    <div className={`hang hang-by-${by}${copy ? " hang-copy" : ""}`} style={style} aria-hidden={copy || undefined} inert={copy}>
      {by === "string" || by === "cable" ? <i className="wire" aria-hidden="true" /> : null}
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
          codes, a ticket machine for your waitlist, a letter board for your prices. Real inputs underneath. One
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
              <Hang side="left" by="lanyard" inset={["2%", 650]} drop={26} from={-2} to={1.2} dur={6.5} z={2} copy={copy}>
                <div className="perched">
                  <ExhibitView slug="name-badge" scale={0.74} />
                  <div className="bird" aria-hidden="true">
                    <Glint pose="shades" size={92} sticker />
                  </div>
                </div>
              </Hang>
              <Hang side="left" by="string" inset={["4.5%", 600]} drop={440} from={1.6} to={-1.2} dur={8} z={1} copy={copy}>
                <ExhibitView slug="price-tag" scale={0.86} />
              </Hang>
              <Hang side="right" by="cable" inset={["4%", 600]} drop={2} from={1.2} to={-1.2} dur={7.4} z={3} copy={copy}>
                {copy ? <ExhibitView slug="pull-chain" scale={0.82} /> : <ThemeLamp style={{ "--bk-scale": 0.82 }} />}
              </Hang>
              <Hang side="right" by="string" inset={["2%", 660]} drop={350} from={-1.8} to={1.4} dur={9} z={1} copy={copy}>
                <ExhibitView slug="open-for-work" scale={0.8} />
              </Hang>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
