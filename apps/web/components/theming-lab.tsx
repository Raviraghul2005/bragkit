"use client";

import { useState, type CSSProperties } from "react";
import { ExhibitView } from "./exhibit-view";

const accents = [
  { name: "None", value: "" },
  { name: "Rose", value: "#e11d48" },
  { name: "Teal", value: "#0f766e" },
  { name: "Violet", value: "#7c3aed" },
  { name: "Orange", value: "#ea580c" },
  { name: "Blue", value: "#2563eb" },
];

const fonts = [
  { name: "Archivo", value: "", css: "" },
  { name: "System", value: "system", css: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif' },
  { name: "Serif", value: "serif", css: 'Georgia, "Times New Roman", serif' },
  { name: "Rounded", value: "rounded", css: 'ui-rounded, "SF Pro Rounded", "Nunito", system-ui, sans-serif' },
  { name: "Mono", value: "mono", css: 'ui-monospace, "SF Mono", Menlo, Consolas, monospace' },
];

const DEFAULT_RADIUS = 0.75;

const preview = ["price-tag", "boarding-pass", "clipboard", "gauge", "coupon", "envelope"];

/** "Make it match your site": pick an accent, a font and a corner radius; six components restyle. */
export function ThemingLab() {
  const [accent, setAccent] = useState("#e11d48");
  const [font, setFont] = useState("serif");
  const [radius, setRadius] = useState(0.35);
  const [dark, setDark] = useState(false);
  const [copied, setCopied] = useState(false);

  const fontCss = fonts.find((f) => f.value === font)?.css ?? "";
  const vars: Record<string, string> = {};
  if (accent) vars["--bk-accent"] = accent;
  if (fontCss) vars["--bk-font-sans"] = fontCss;
  if (radius !== DEFAULT_RADIUS) vars["--bk-radius"] = `${radius}em`;

  const css = Object.keys(vars).length
    ? `/* After import "bragkit/styles.css" */\n:root {\n${Object.entries(vars)
        .map(([k, v]) => `  ${k}: ${v};`)
        .join("\n")}\n}`
    : `/* The defaults: nothing to add. */`;

  const copy = () => {
    navigator.clipboard?.writeText(css).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div className="lab">
      <div className="lab-controls">
        <fieldset className="lab-field">
          <legend className="mono">Accent colour</legend>
          <div className="lab-swatches">
            {accents.map((a) => (
              <button
                key={a.name}
                type="button"
                className="lab-swatch"
                aria-pressed={accent === a.value}
                aria-label={a.name}
                title={a.name}
                style={{ "--sw": a.value || "transparent" } as CSSProperties}
                data-none={a.value ? undefined : ""}
                onClick={() => setAccent(a.value)}
              />
            ))}
            <label className="lab-pick">
              <span className="sr-only">Any colour</span>
              <input type="color" value={accent || "#18181b"} onChange={(e) => setAccent(e.target.value)} />
            </label>
          </div>
        </fieldset>

        <fieldset className="lab-field">
          <legend className="mono">Font</legend>
          <div className="lab-seg">
            {fonts.map((f) => (
              <button key={f.name} type="button" aria-pressed={font === f.value} onClick={() => setFont(f.value)} style={{ fontFamily: f.css || undefined }}>
                {f.name}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="lab-field">
          <legend className="mono">Corner radius</legend>
          <div className="lab-range">
            <input
              type="range"
              min={0}
              max={1.6}
              step={0.05}
              value={radius}
              aria-label="Corner radius in em"
              onChange={(e) => setRadius(Number(e.target.value))}
            />
            <output>{radius.toFixed(2)}em</output>
          </div>
        </fieldset>

        <fieldset className="lab-field">
          <legend className="mono">Page</legend>
          <div className="lab-seg">
            <button type="button" aria-pressed={!dark} onClick={() => setDark(false)}>
              Light
            </button>
            <button type="button" aria-pressed={dark} onClick={() => setDark(true)}>
              Dark
            </button>
          </div>
        </fieldset>

        <div className="lab-code">
          <pre>{css}</pre>
          <button type="button" className="btn btn-l btn-s" onClick={copy}>
            <span aria-live="polite">{copied ? "Copied" : "Copy CSS"}</span>
          </button>
        </div>
      </div>

      <div className="lab-stage" data-theme={dark ? "dark" : "light"} style={{ ...(vars as CSSProperties), fontFamily: fontCss || undefined }}>
        {preview.map((slug) => (
          <div className="lab-cell" key={slug}>
            <ExhibitView slug={slug} scale={0.8} />
          </div>
        ))}
      </div>
    </div>
  );
}
