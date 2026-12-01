import type { Metadata } from "next";
import { Footer } from "@/components/sections/footer";
import { Nav } from "@/components/sections/nav";
import { categories, codeFor, defaultText, inCategory, sharedProps, typeText } from "@/lib/exhibits";
import { site } from "@/lib/site";
import "../components/exhibits.css";

export const metadata: Metadata = {
  title: "Docs — Bragkit",
  description:
    "Install Bragkit, add the stylesheet, add a component. Theming, size, translation, your own data, and the props of every component, by category.",
};

const setup = `${site.install}

// once, anywhere (your root layout is a good place)
import "bragkit/styles.css"

// then add a component
import { PriceTag } from "bragkit"

<PriceTag label="Linen shirt" price={48} was={64} />`;

const theming = `/* Three variables carry across every component. */
:root {
  --bk-accent: #e11d48;            /* the one strong colour */
  --bk-font-sans: "Inter", sans-serif; /* every word, titles too */
  --bk-radius: 0.4em;              /* the base corner; 0 is square */
}

/* Titles get their own font only if you want one. */
:root { --bk-font-display: "Fraunces", serif; }

/* On one component, through style. */
<Coupon style={{ "--bk-accent": "#0f766e" }} />

/* Dark: data-theme="dark" on any parent, or theme="dark" | "auto". */
<html data-theme="dark">`;

const size = `/* Bigger or smaller: one variable. 1 is the normal size. */
<Gauge style={{ "--bk-scale": 0.8 }} />

.sidebar .bk { --bk-scale: 0.85; }

/* A different layout, where a component has one. */
<NowPlaying variant="compact" track="Baby" artist="Justin Bieber" />
<AdmissionTicket variant="compact" seat="C14" />
<BoardingPass variant="compact" from="LIS" to="NRT" />`;

const wordsCode = `<PunchCard
  title="Zehn Kaffee"
  reward="Der zehnte geht auf uns"
  labels={{
    caption: "Treuekarte",
    punch: "Loch {n} von {total} stanzen",
    status: "{value} von {total} gestanzt",
    done: "Belohnung bereit",
  }}
/>`;

const dataCode = `// It keeps its own state and tells you,
// so you can save what changed.
<PunchCard value={visits} onChange={saveVisits} />

// Or you hold the state and it follows.
const [playing, setPlaying] = useState(false)
<RecordPlayer
  playing={playing}
  onToggle={setPlaying}
  progress={time / length}
/>`;

const formsCode = `import { Controller, useForm } from "react-hook-form";
import { CombinationLock, LightSwitch, Rolodex, TickBox } from "bragkit";

// Each control is a real input underneath, so a plain form works:
<form action="/signup" method="post">
  <TickBox name="terms" label="I agree to the terms" required />
  <Rolodex name="city" label="City" options={cities} />
  <button>Sign up</button>
</form>

// With React Hook Form, use Controller: value, onChange and ref line up.
const { control, handleSubmit } = useForm();
<form onSubmit={handleSubmit(save)}>
  <Controller name="emails" control={control} render={({ field }) => (
    <LightSwitch label="Email me" checked={field.value} onChange={field.onChange} ref={field.ref} />
  )} />
  <Controller name="code" control={control} rules={{ required: true }} render={({ field }) => (
    <CombinationLock value={field.value} onChange={field.onChange} ref={field.ref} />
  )} />
</form>`;

const primitives = `import {
  Case, Placard, Plinth, Hang, BrassPlate, Medal, LiveDot,
} from "bragkit"

<Hang drop={80} sway={2}>
  <Case tone="mint">
    <Placard number="070" title="My own" medium="React" />
  </Case>
</Hang>

<Plinth><Medal>1.2k</Medal></Plinth>
<BrassPlate copy="npm i my-thing" />
<LiveDot>Live</LiveDot>`;

const primitiveRows: Array<[string, string]> = [
  ["Case", "The candy gradient card with a tinted shadow and a lit top edge. Takes tone."],
  ["Placard", "A small label card. Takes number, title, medium and note."],
  ["Plinth", "Stands any child on a contact shadow. The child lifts when hovered."],
  ["Hang", "Hangs any child from a brass nail on a wire. Takes drop, sway and duration."],
  ["BrassPlate", "The engraved brass button. Give it copy and it copies that text when pressed."],
  ["Medal", "The small brass chip for a count."],
  ["LiveDot", "The breathing green dot with a word beside it. For live data only."],
];

const shown = categories.filter((c) => inCategory(c.slug).length);

export default function Docs() {
  return (
    <>
      <Nav home="/" />
      <main className="wrap">
        <div className="docs-hero">
          <span className="mono">Docs</span>
          <h1 className="h2">
            Getting <em>started.</em>
          </h1>
          <p className="lede">
            Install the package, import the stylesheet once, then add a component. Everything works from props, with no
            account and no API keys, in React 18 and 19, on the server or in the browser. To try the props live, open{" "}
            <a href="/components">any component</a>.
          </p>
          <pre className="code-light">{setup}</pre>
        </div>

        <nav className="docs-jump" aria-label="On this page">
          <a href="#theming">Theming</a>
          <a href="#size">Size and layout</a>
          <a href="#words">Words</a>
          <a href="#data">Your data</a>
          <a href="#forms">Forms</a>
          <a href="#shared">Shared props</a>
          <a href="#primitives">Primitives</a>
          {shown.map((c) => (
            <a key={c.slug} href={`#cat-${c.slug}`}>
              {c.name}
            </a>
          ))}
        </nav>

        <section className="docs-widget" id="theming">
          <div className="docs-copy">
            <span className="mono">Make it match your site</span>
            <h2>Theming</h2>
            <p>
              Every colour, font, corner and shadow is a CSS variable starting with --bk-, so nothing collides with your
              own styles. Three of them carry your brand across every component: --bk-accent, --bk-font-sans and
              --bk-radius. Try them on the <a href="/theming">theming page</a>.
            </p>
            <p>
              Most components default to tone=&quot;plain&quot;, which is neutral and uses your accent. The five tones
              (apricot, lilac, mint, rose, cobalt) colour the whole object. Paper, brass and leather keep their colour in
              the dark, like real objects under a lamp. Motion stops for visitors who ask for less of it, and every
              component then shows its finished state.
            </p>
          </div>
          <pre className="code-light">{theming}</pre>
        </section>

        <section className="docs-widget" id="size">
          <div className="docs-copy">
            <span className="mono">Size and layout</span>
            <h2>One scale, and a compact layout where it helps</h2>
            <p>
              Every length inside a component is in em, so one CSS variable sizes the whole object: --bk-scale, where 1
              is normal. There is no size prop, because small, medium and large would only be the same object zoomed.
            </p>
            <p>
              A few components have a second layout, chosen with variant: &quot;full&quot; (the default) or
              &quot;compact&quot;. Now Playing becomes one row, Admission Ticket becomes the stub alone, Boarding Pass
              keeps the band and the route. Each component&apos;s props table says if it has one.
            </p>
          </div>
          <pre className="code-light">{size}</pre>
        </section>

        <section className="docs-widget" id="words">
          <div className="docs-copy">
            <span className="mono">Translation</span>
            <h2>Words</h2>
            <p>
              Anything a component writes that is not your data comes from a prop with an English default, so you can
              translate it. Components with several fixed words take labels: pass only the keys you want to change.
              Holes in curly brackets, such as {"{n}"} and {"{total}"}, are filled in for you.
            </p>
          </div>
          <pre className="code-light">{wordsCode}</pre>
        </section>

        <section className="docs-widget" id="data">
          <div className="docs-copy">
            <span className="mono">Your data</span>
            <h2>Props in, callbacks out</h2>
            <p>
              Components take plain props and never fetch anything on their own (the Contribution Almanac has an
              optional helper for a free public service). Interactive ones keep their own state and call you back
              (onChange, onToggle, onTear, onSend, onCopy), so you can save what the visitor did. Pass the value as a
              prop and the component follows it.
            </p>
          </div>
          <pre className="code-light">{dataCode}</pre>
        </section>

        <section className="docs-widget" id="forms">
          <div className="docs-copy">
            <span className="mono">Controls and forms</span>
            <h2>Real inputs underneath</h2>
            <p>
              The controls and inputs (Pull Chain, Light Switch, Fader, Preset Buttons, Gear Shift, Tick Box,
              Combination Lock, Padlock, Mail Slot, Rolodex, Wall Calendar, Gift Tags, Star Stickers and the rest) are
              built on real inputs, or on the full ARIA pattern with a hidden input where no native one fits. They take
              name, value or defaultValue, onChange, disabled and required, and forward their ref to the input.
            </p>
            <p>
              So they send their value in a plain form, and work with form libraries: with React Hook Form, wrap them
              in Controller (onChange gets the plain value, and the ref reaches the input for focus on errors). Keys
              follow the platform: arrows on sliders, radios and tabs,
              Space and Enter on switches. Every target is at least 44 pixels, and with reduced motion the change still
              happens at once.
            </p>
          </div>
          <pre className="code-light">{formsCode}</pre>
        </section>

        <section className="docs-widget" id="shared">
          <div className="docs-copy">
            <span className="mono">On every component</span>
            <h2>Shared props</h2>
            <p>Besides these, most components take tone, and the ones with fixed words take labels.</p>
          </div>
          <table className="props">
            <tbody>
              {sharedProps.map(([name, type, note]) => (
                <tr key={name}>
                  <td>
                    <code>{name}</code>
                  </td>
                  <td>{type ? <code>{type}</code> : null}</td>
                  <td>{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="docs-widget" id="primitives">
          <div className="docs-copy">
            <span className="mono">Building blocks</span>
            <h2>Primitives</h2>
            <p>The parts the components are made of, for building your own in the same style.</p>
            <table className="props">
              <tbody>
                {primitiveRows.map(([name, note]) => (
                  <tr key={name}>
                    <td>
                      <code>{name}</code>
                    </td>
                    <td>{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <pre className="code-light">{primitives}</pre>
        </section>

        {shown.map((c) => (
          <div key={c.slug}>
            <header className="docs-cat" id={`cat-${c.slug}`}>
              <h2 className="h3">{c.name}</h2>
              <p>{c.line}</p>
            </header>
            {inCategory(c.slug).map((meta) => (
              <section className="docs-widget" key={meta.slug} id={meta.slug}>
                <div className="docs-copy">
                  <span className="mono">No. {meta.number}</span>
                  <h3>{meta.name}</h3>
                  <p>
                    {meta.object} {meta.how}
                  </p>
                  <pre className="code-light">{codeFor(meta, meta.example)}</pre>
                  <a className="btn btn-p btn-s docs-open" href={`/components/${meta.slug}`}>
                    Open it
                  </a>
                </div>
                <table className="props">
                  <thead>
                    <tr>
                      <th scope="col">Prop</th>
                      <th scope="col">Type</th>
                      <th scope="col">Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(meta.props).map(([name, spec]) => (
                      <tr key={name}>
                        <td>
                          <code>{name}</code>
                        </td>
                        <td>
                          <code>{typeText(spec)}</code>
                        </td>
                        <td>
                          {spec.description}
                          {defaultText(spec) ? ` Default ${defaultText(spec)}.` : ""}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
            ))}
          </div>
        ))}
      </main>
      <Footer />
    </>
  );
}
