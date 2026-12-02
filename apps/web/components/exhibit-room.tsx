"use client";

import { useMemo, useState } from "react";
import { BrassPlate } from "bragkit";
import { ExhibitView } from "./exhibit-view";
import { PanelField } from "./prop-panel";
import { codeFor, defaultValues, startValues, type ExhibitMeta, type Values } from "@/lib/exhibits";
import { fieldsFor, groupsFor, presetsFor } from "@/lib/panel";
import { site } from "@/lib/site";

/** Colour presets for the color prop: the five candy colours and a few more, all good on any object. */
const PRESETS: Array<[name: string, hex: string | ""]> = [
  ["Default", ""],
  ["Apricot", "#e2702a"],
  ["Lilac", "#6f4fe0"],
  ["Mint", "#138a63"],
  ["Rose", "#d63a78"],
  ["Cobalt", "#2742d4"],
  ["Ink", "#18181b"],
  ["Gold", "#ca8a04"],
];

/** The room for one exhibit: a live preview, a props panel built from its meta, and the code. */
export function ExhibitRoom({ meta }: { meta: ExhibitMeta }) {
  const [values, setValues] = useState<Values>(() => startValues(meta));
  // The colour (the color prop), from a preset or the picker.
  const [color, setColor] = useState("");
  // "On a page": the component inside a plain sample site, to see it among other things.
  const [onPage, setOnPage] = useState(false);
  const [copied, setCopied] = useState(false);
  // Remounting replays entrances (flips, count-ups, signatures).
  const [run, setRun] = useState(0);

  // Which example is showing, until something is changed by hand.
  const [preset, setPreset] = useState<string | null>(null);
  const fields = useMemo(() => fieldsFor(meta, startValues(meta)), [meta]);
  const groups = useMemo(() => groupsFor(meta, fields), [meta, fields]);
  const presets = presetsFor(meta.slug);
  const set = (name: string, v: unknown) => {
    setPreset(null);
    setValues((prev) => ({ ...prev, [name]: v }));
  };
  const applyPreset = (name: string) => {
    const p = presets.find((x) => x.name === name);
    if (!p) return;
    setPreset(name);
    setValues({ ...defaultValues(meta), ...p.values });
    setRun((n) => n + 1);
  };
  const reset = () => {
    setPreset(null);
    setColor("");
    setValues(startValues(meta));
    setRun((n) => n + 1);
  };

  // Starting values (defaultValue, defaultChecked…) are read once, so the preview starts again when one changes.
  const starts = JSON.stringify(Object.entries(values).filter(([k]) => /^default[A-Z]/.test(k)));
  const stageKey = `${run}-${starts}`;
  const code = codeFor(meta, values, { color });
  const props = {
    ...Object.fromEntries(Object.entries(values).filter(([, v]) => v !== "" && v !== undefined)),
    ...(color ? { color } : {}),
  };

  const copy = () => {
    try {
      navigator.clipboard?.writeText(code).catch(() => {});
    } catch {
      // The clipboard can be blocked; the code stays readable.
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div className="xp-room">
      {/* The stage follows the site's theme: the switch in the nav is the only one. */}
      <div className="xp-stage">
        <div className="xp-tools">
          <button type="button" className="xp-toggle" aria-pressed={onPage} onClick={() => setOnPage((p) => !p)}>
            On a page
          </button>
          <button type="button" className="xp-replay" onClick={() => setRun((n) => n + 1)}>
            Replay
          </button>
        </div>
        {onPage ? (
          <div className="xp-site-wrap">
            <div className="xp-site" aria-label="Sample page">
              <div className="xp-site-bar" aria-hidden="true">
                <span className="xp-site-logo" />
                <span className="xp-site-nav">
                  <i />
                  <i />
                  <i />
                </span>
              </div>
              <div className="xp-site-body">
                <div className="xp-site-text" aria-hidden="true">
                  <span className="xp-site-h" />
                  <i />
                  <i />
                  <i />
                  <i className="xp-site-short" />
                </div>
                <div className="xp-site-card">
                  <span className="xp-site-card-h">{meta.useFor[0]}</span>
                  <div className="xp-site-object" key={stageKey}>
                    <ExhibitView slug={meta.slug} props={props} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="xp-floor">
            <div className="xp-object" key={stageKey}>
              <ExhibitView slug={meta.slug} props={props} />
            </div>
          </div>
        )}
      </div>

      <div className="xp-panel">
        <form className="xp-form" onSubmit={(e) => e.preventDefault()} aria-label={`${meta.name} props`}>
          <div className="xp-panel-top">
            {presets.length ? (
              <div className="xp-examples" role="group" aria-label="Examples">
                <span className="xp-label">Examples</span>
                <span className="xp-seg">
                  {presets.map((p) => (
                    <button key={p.name} type="button" aria-pressed={preset === p.name} onClick={() => applyPreset(p.name)}>
                      {p.name}
                    </button>
                  ))}
                </span>
              </div>
            ) : null}
            <button type="button" className="xp-reset" onClick={reset}>
              Reset
            </button>
          </div>
          <div className="xp-field xp-wide" role="group" aria-label="Colour">
            <span className="xp-label">
              Colour<code>color</code>
              <b>{color || "default"}</b>
            </span>
            <div className="xp-presets">
              {PRESETS.map(([n, hex]) => (
                <button key={n} type="button" className="xp-preset" aria-pressed={color === hex} title={n} onClick={() => setColor(hex)} style={{ "--xp-c": hex || "transparent" } as React.CSSProperties}>
                  <span className="bk-sr">{n}</span>
                </button>
              ))}
              <label className="xp-picker">
                <span className="bk-sr">Any colour</span>
                <input type="color" value={color || "#2563eb"} onChange={(e) => setColor(e.target.value)} />
              </label>
            </div>
          </div>
          {groups.map((g) => (
            <details key={g.name} className="xp-group" open={g.open}>
              <summary>{g.name}</summary>
              <div className="xp-group-body">
                {g.fields.map((f) => (
                  <PanelField key={f.name} field={f} value={values[f.name]} onChange={(v) => set(f.name, v)} />
                ))}
              </div>
            </details>
          ))}
        </form>
        <div className="xp-code">
          <pre className="code-light">{code}</pre>
          <button className="btn btn-p btn-s" type="button" onClick={copy}>
            <span aria-live="polite">{copied ? "Copied" : "Copy code"}</span>
          </button>
        </div>
        <div className="xp-install">
          <BrassPlate copy={site.install} />
          <pre className="code-light">{`import "bragkit/styles.css" // once, anywhere`}</pre>
        </div>
      </div>
    </div>
  );
}
