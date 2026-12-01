"use client";

import { useState } from "react";
import { BrassPlate } from "bragkit";
import { ExhibitView } from "./exhibit-view";
import { codeFor, startValues, type ExhibitMeta, type PropSpec, type Values } from "@/lib/exhibits";
import { site } from "@/lib/site";

const TONES = ["apricot", "lilac", "mint", "rose", "cobalt", "plain"] as const;

/** Colour presets for the accent: plain names, chosen to look good on any of the objects. */
const PRESETS: Array<[name: string, hex: string | ""]> = [
  ["Default", ""],
  ["Ink", "#18181b"],
  ["Ocean", "#2563eb"],
  ["Forest", "#15803d"],
  ["Sunset", "#ea580c"],
  ["Berry", "#be185d"],
  ["Gold", "#ca8a04"],
];

type Row = Record<string, unknown>;

/** One field of a row in the list editor, by the type of its value. */
function FieldInput({ value: given, sample, onChange, label }: { value: unknown; sample?: unknown; onChange: (v: unknown) => void; label: string }) {
  // A key this row leaves out gets the kind of input the other rows use for it.
  const value = given === undefined ? (typeof sample === "boolean" ? false : typeof sample === "number" ? undefined : Array.isArray(sample) ? [] : given) : given;
  if (given === undefined && typeof sample === "number")
    return (
      <label className="xp-row-field">
        <span className="mono">{label}</span>
        <input type="number" value="" onChange={(e) => onChange(e.target.value === "" ? undefined : Number(e.target.value))} />
      </label>
    );
  if (typeof value === "boolean")
    return (
      <label className="xp-row-field xp-row-check">
        <input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} />
        <span className="mono">{label}</span>
      </label>
    );
  if (typeof value === "number")
    return (
      <label className="xp-row-field">
        <span className="mono">{label}</span>
        <input type="number" value={value} onChange={(e) => onChange(e.target.value === "" ? 0 : Number(e.target.value))} />
      </label>
    );
  if (Array.isArray(value) && value.every((v) => typeof v === "string"))
    return (
      <label className="xp-row-field xp-row-wide">
        <span className="mono">{label} (one per line)</span>
        <textarea rows={Math.min(6, Math.max(2, value.length))} value={(value as string[]).join("\n")} onChange={(e) => onChange(e.target.value.split("\n"))} />
      </label>
    );
  if (value !== null && typeof value === "object")
    return (
      <div className="xp-row-field xp-row-wide">
        <span className="mono">{label}</span>
        <JsonControl value={value} onChange={onChange} />
      </div>
    );
  return (
    <label className="xp-row-field">
      <span className="mono">{label}</span>
      <input type="text" value={String(value ?? "")} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

/** A list of rows (plans, items, notes) with a field for each key, and add and remove buttons. */
function ListEditor({ value, onChange, name }: { value: unknown[]; onChange: (v: unknown) => void; name: string }) {
  const strings = value.every((v) => typeof v === "string");
  if (strings)
    return (
      <textarea
        className="xp-json"
        rows={Math.min(10, Math.max(3, value.length))}
        value={(value as string[]).join("\n")}
        aria-label={`${name}, one per line`}
        onChange={(e) => onChange(e.target.value.split("\n"))}
      />
    );
  const rows = value as Row[];
  const keys = Array.from(new Set(rows.flatMap((r) => Object.keys(r ?? {}))));
  const blank = (): Row => Object.fromEntries(keys.map((k) => {
    const sample = rows.find((r) => r && k in r)?.[k];
    return [k, typeof sample === "number" ? 0 : typeof sample === "boolean" ? false : Array.isArray(sample) ? [] : typeof sample === "object" ? sample : ""];
  }));
  return (
    <div className="xp-list">
      {rows.map((row, i) => (
        <fieldset key={i} className="xp-row">
          <legend className="mono">
            {name} {i + 1}
          </legend>
          {keys.map((k) => (
            <FieldInput
              key={k}
              label={k}
              value={row?.[k]}
              sample={rows.find((r) => r && r[k] !== undefined)?.[k]}
              onChange={(v) => onChange(rows.map((r, j) => (j === i ? { ...r, [k]: v } : r)))}
            />
          ))}
          <button type="button" className="xp-row-remove" onClick={() => onChange(rows.filter((_, j) => j !== i))} aria-label={`Remove ${name} ${i + 1}`}>
            Remove
          </button>
        </fieldset>
      ))}
      <button type="button" className="xp-row-add" onClick={() => onChange([...rows, rows.length ? { ...rows[rows.length - 1] } : blank()])}>
        Add a row
      </button>
    </div>
  );
}

function JsonControl({ value, onChange }: { value: unknown; onChange: (v: unknown) => void }) {
  const [text, setText] = useState(() => JSON.stringify(value ?? [], null, 2));
  const [bad, setBad] = useState(false);
  return (
    <>
      <textarea
        className="xp-json"
        value={text}
        rows={Math.min(12, Math.max(3, text.split("\n").length))}
        spellCheck={false}
        aria-invalid={bad}
        onChange={(e) => {
          setText(e.target.value);
          try {
            onChange(JSON.parse(e.target.value));
            setBad(false);
          } catch {
            setBad(true);
          }
        }}
      />
      {bad ? <span className="xp-hint">Not valid JSON yet. The component keeps the last good value.</span> : null}
    </>
  );
}

function Control({
  name,
  spec,
  value,
  onChange,
}: {
  name: string;
  spec: PropSpec;
  value: unknown;
  onChange: (v: unknown) => void;
}) {
  if (spec.type === "function") return null;

  if (spec.type === "boolean") {
    return (
      <label className="xp-field xp-switch">
        <input type="checkbox" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} />
        <span className="mono">{name}</span>
      </label>
    );
  }

  if (spec.type === "tone") {
    return (
      <div className="xp-field" role="group" aria-label={name}>
        <span className="mono">
          {name}
          <b>{String(value ?? "")}</b>
        </span>
        <div className="xp-tones">
          {TONES.map((t) => (
            <button
              key={t}
              type="button"
              className={`xp-tone xp-tone-${t}`}
              aria-label={t}
              aria-pressed={value === t}
              onClick={() => onChange(t)}
            />
          ))}
        </div>
      </div>
    );
  }

  if (spec.type === "json" && (Array.isArray(value) || (value === undefined && /\[\]$/.test(spec.shape)))) {
    return (
      <div className="xp-field xp-wide" role="group" aria-label={name}>
        <span className="mono">{name}</span>
        <ListEditor name={name} value={Array.isArray(value) ? value : []} onChange={onChange} />
      </div>
    );
  }

  if (spec.type === "json" && value !== null && typeof value === "object") {
    const obj = value as Row;
    return (
      <div className="xp-field xp-wide" role="group" aria-label={name}>
        <span className="mono">{name}</span>
        <div className="xp-row">
          {Object.keys(obj).map((k) => (
            <FieldInput key={k} label={k} value={obj[k]} onChange={(v) => onChange({ ...obj, [k]: v })} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <label className={spec.type === "json" ? "xp-field xp-wide" : "xp-field"}>
      <span className="mono">
        {name}
        {spec.type === "number" ? <b>{String(value ?? "")}</b> : null}
      </span>
      {spec.type === "string" ? (
        <input
          type="text"
          value={String(value ?? "")}
          placeholder={spec.placeholder ?? spec.default}
          maxLength={80}
          autoComplete="off"
          spellCheck={false}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : spec.type === "number" ? (
        <input
          type="range"
          min={spec.min}
          max={spec.max}
          step={spec.step ?? 1}
          value={Number(value ?? spec.min)}
          onChange={(e) => onChange(Number(e.target.value))}
        />
      ) : spec.type === "enum" ? (
        <select value={String(value ?? "")} onChange={(e) => onChange(e.target.value)}>
          {spec.options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      ) : (
        <JsonControl value={value} onChange={onChange} />
      )}
    </label>
  );
}

/** The room for one exhibit: a live preview, a props panel built from its meta, and the code. */
export function ExhibitRoom({ meta }: { meta: ExhibitMeta }) {
  const [values, setValues] = useState<Values>(() => startValues(meta));
  // The accent colour, from a preset or the picker; and the finish, which every component takes.
  const [accent, setAccent] = useState("");
  const [finish, setFinish] = useState<string>(() => String(startValues(meta).finish ?? "subtle"));
  // "On a page": the component inside a plain sample site, to see it among other things.
  const [onPage, setOnPage] = useState(false);
  const [copied, setCopied] = useState(false);
  // Remounting replays entrances (flips, count-ups, signatures).
  const [run, setRun] = useState(0);

  const code = codeFor(meta, { ...values, finish }, { accent });
  const props = {
    ...Object.fromEntries(Object.entries(values).filter(([, v]) => v !== "" && v !== undefined)),
    finish,
    ...(accent ? { style: { "--bk-accent": accent } } : {}),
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
                  <div className="xp-site-object" key={run}>
                    <ExhibitView slug={meta.slug} props={props} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="xp-floor">
            <div className="xp-object" key={run}>
              <ExhibitView slug={meta.slug} props={props} />
            </div>
          </div>
        )}
      </div>

      <div className="xp-panel">
        <form className="xp-form" onSubmit={(e) => e.preventDefault()} aria-label={`${meta.name} props`}>
          <div className="xp-field" role="group" aria-label="Finish">
            <span className="mono">
              finish<b>{finish}</b>
            </span>
            <div className="xp-seg">
              {(["subtle", "full"] as const).map((f) => (
                <button key={f} type="button" aria-pressed={finish === f} onClick={() => setFinish(f)}>
                  {f === "subtle" ? "Subtle" : "Full"}
                </button>
              ))}
            </div>
          </div>
          <div className="xp-field" role="group" aria-label="Colour">
            <span className="mono">
              colour<b>{accent || "default"}</b>
            </span>
            <div className="xp-presets">
              {PRESETS.map(([n, hex]) => (
                <button key={n} type="button" className="xp-preset" aria-pressed={accent === hex} title={n} onClick={() => setAccent(hex)} style={{ "--xp-c": hex || "transparent" } as React.CSSProperties}>
                  <span className="bk-sr">{n}</span>
                </button>
              ))}
              <label className="xp-picker">
                <span className="bk-sr">Any colour</span>
                <input type="color" value={accent || "#2563eb"} onChange={(e) => setAccent(e.target.value)} />
              </label>
            </div>
          </div>
          {Object.entries(meta.props).filter(([name]) => name !== "finish").map(([name, spec]) => (
            <Control
              key={name}
              name={name}
              spec={spec}
              value={values[name]}
              onChange={(v) => setValues((prev) => ({ ...prev, [name]: v }))}
            />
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
