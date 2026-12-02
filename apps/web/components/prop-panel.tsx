"use client";

import { SAMPLE_IMAGES, words, type FieldUI, type Kind, type ResolvedField } from "@/lib/panel";

type Row = Record<string, unknown>;

/** The kind of control for a value with no config, from the value itself. */
function kindOf(value: unknown, ui: FieldUI | undefined, key: string): Kind {
  if (ui?.kind) return ui.kind;
  if (ui?.options) return "choice";
  if (typeof value === "boolean") return "boolean";
  if (typeof value === "number") return "number";
  if (Array.isArray(value)) return value.every((v) => typeof v === "string") ? "strings" : "list";
  if (value !== null && typeof value === "object") return "object";
  if (/^(cover|src|image|avatar|photo|picture|logo)$/.test(key)) return "image";
  if (/(^href$|Href$|^url$)/.test(key)) return "url";
  return typeof value === "string" && value.length > 48 ? "long" : "text";
}

/** A blank item like the others in a list: empty words, zero numbers, off switches. */
function blankLike(rows: unknown[]): unknown {
  const sample = rows.find((r) => r != null);
  if (typeof sample === "string") return "";
  if (sample == null || typeof sample !== "object" || Array.isArray(sample)) return "";
  const keys = Array.from(new Set(rows.flatMap((r) => (r && typeof r === "object" ? Object.keys(r) : []))));
  return Object.fromEntries(
    keys.map((k) => {
      const v = rows.find((r) => r && typeof r === "object" && (r as Row)[k] !== undefined) as Row | undefined;
      const s = v?.[k];
      return [k, typeof s === "number" ? 0 : typeof s === "boolean" ? false : Array.isArray(s) ? [] : ""];
    }),
  );
}

function NumberInput({ value, onChange, min, max, step = 1, label }: { value: unknown; onChange: (v: unknown) => void; min?: number; max?: number; step?: number; label: string }) {
  const n = typeof value === "number" && Number.isFinite(value) ? value : undefined;
  const clamp = (v: number) => Math.min(max ?? Infinity, Math.max(min ?? -Infinity, Math.round(v / step) * step));
  const tidy = (v: number) => Number(clamp(v).toFixed(4));
  return (
    <span className="xp-num">
      <button type="button" aria-label={`Less ${label.toLowerCase()}`} disabled={n !== undefined && min !== undefined && n <= min} onClick={() => onChange(tidy((n ?? min ?? 0) - step))}>
        −
      </button>
      <input
        type="number"
        inputMode="decimal"
        value={n ?? ""}
        min={min}
        max={max}
        step={step}
        aria-label={label}
        onChange={(e) => onChange(e.target.value === "" ? undefined : Number(e.target.value))}
        onBlur={(e) => e.target.value !== "" && onChange(tidy(Number(e.target.value)))}
      />
      <button type="button" aria-label={`More ${label.toLowerCase()}`} disabled={n !== undefined && max !== undefined && n >= max} onClick={() => onChange(tidy((n ?? min ?? 0) + step))}>
        +
      </button>
    </span>
  );
}

function Choice({ value, options, onChange, label }: { value: unknown; options: readonly string[]; onChange: (v: unknown) => void; label: string }) {
  if (options.length <= 4)
    return (
      <span className="xp-seg" role="group" aria-label={label}>
        {options.map((o) => (
          <button key={o} type="button" aria-pressed={value === o || (o === "" && value == null)} onClick={() => onChange(o === "" ? undefined : o)}>
            {o === "" ? "None" : o}
          </button>
        ))}
      </span>
    );
  return (
    <select value={value == null ? "" : String(value)} aria-label={label} onChange={(e) => onChange(e.target.value || undefined)}>
      {value == null ? <option value="">—</option> : null}
      {options.map((o) => (
        <option key={o} value={o}>
          {o === "" ? "None" : o}
        </option>
      ))}
    </select>
  );
}

/** "2026-12-31T18:00:00.000Z" → "2026-12-31T18:00" for a datetime-local field, in local time. */
function toLocalInput(value: unknown): string {
  if (typeof value !== "string" || !value) return "";
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value)) return value;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}

/** One value, with the control its kind calls for. */
export function Field({ kind, value, onChange, ui, label, name }: { kind: Kind; value: unknown; onChange: (v: unknown) => void; ui?: FieldUI; label: string; name: string }) {
  switch (kind) {
    case "boolean":
      return (
        <label className="xp-switch">
          <input type="checkbox" role="switch" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} />
          <span>{value ? "On" : "Off"}</span>
          <span className="bk-sr">{label}</span>
        </label>
      );
    case "amount":
      // A number, or words where there is no number ("Custom"): numbers stay numbers in the code.
      return (
        <input
          type="text"
          inputMode="decimal"
          value={String(value ?? "")}
          placeholder={ui?.placeholder ?? "12 or Custom"}
          aria-label={label}
          onChange={(e) => onChange(e.target.value.trim() !== "" && Number.isFinite(Number(e.target.value)) ? Number(e.target.value) : e.target.value)}
        />
      );
    case "number":
      return <NumberInput value={value} onChange={onChange} min={ui?.min} max={ui?.max} step={ui?.step} label={label} />;
    case "multi": {
      // Several of a few: a button each, on or off, kept in the options' order.
      const on = Array.isArray(value) ? (value as string[]) : [];
      const all = ui?.options ?? [];
      return (
        <span className="xp-seg" role="group" aria-label={label}>
          {all.map((o) => (
            <button key={o} type="button" aria-pressed={on.includes(o)} onClick={() => onChange(all.filter((x) => (x === o ? !on.includes(o) : on.includes(x))))}>
              {o}
            </button>
          ))}
        </span>
      );
    }
    case "choice":
      return <Choice value={value} options={ui?.options ?? []} onChange={onChange} label={label} />;
    case "long":
      return <textarea rows={3} value={String(value ?? "")} placeholder={ui?.placeholder} aria-label={label} onChange={(e) => onChange(e.target.value)} />;
    case "date":
      return <input type="date" value={typeof value === "string" ? value.slice(0, 10) : ""} aria-label={label} onChange={(e) => onChange(e.target.value || undefined)} />;
    case "month":
      return <input type="month" value={typeof value === "string" ? value.slice(0, 7) : ""} aria-label={label} onChange={(e) => onChange(e.target.value || undefined)} />;
    case "time":
      return <input type="time" value={typeof value === "string" ? value : ""} aria-label={label} onChange={(e) => onChange(e.target.value || undefined)} />;
    case "datetime":
      return (
        <input
          type="datetime-local"
          value={toLocalInput(value)}
          aria-label={label}
          onChange={(e) => onChange(e.target.value ? new Date(e.target.value).toISOString() : undefined)}
        />
      );
    case "image":
      return (
        <span className="xp-image">
          <input type="url" value={String(value ?? "")} placeholder="https://…" aria-label={`${label} address`} onChange={(e) => onChange(e.target.value)} />
          <span className="xp-samples" role="group" aria-label={`Sample pictures for ${label.toLowerCase()}`}>
            <button type="button" className="xp-sample xp-sample-none" aria-pressed={!value} onClick={() => onChange("")}>
              None
            </button>
            {SAMPLE_IMAGES.map((img) => (
              <button key={img.src} type="button" className="xp-sample" aria-pressed={value === img.src} title={img.name} onClick={() => onChange(img.src)} style={{ backgroundImage: `url(${img.src})` }}>
                <span className="bk-sr">{img.name}</span>
              </button>
            ))}
          </span>
        </span>
      );
    case "url":
      return <input type="url" value={String(value ?? "")} placeholder={ui?.placeholder ?? "https://…"} aria-label={label} onChange={(e) => onChange(e.target.value)} />;
    case "strings":
    case "list":
      return <ListEditor name={name} value={Array.isArray(value) ? value : []} onChange={onChange} ui={ui} label={label} />;
    case "object": {
      const obj = (value && typeof value === "object" ? value : {}) as Row;
      if (ui?.each) {
        // Named groups, each a list: rename, remove or add a group.
        const each = ui.each;
        const word = each.item ?? "Group";
        const entries = Object.entries(obj);
        const rebuild = (next: Array<[string, unknown]>) => onChange(Object.fromEntries(next));
        return (
          <span className="xp-list">
            {entries.map(([k, v], i) => (
              <details key={i} className="xp-row" open={entries.length <= 1 || undefined}>
                <summary className="xp-row-head">
                  <span className="xp-row-name">
                    {word} · <span>{k}</span>
                  </span>
                  <span className="xp-row-tools">
                    <button type="button" aria-label={`Remove ${word.toLowerCase()} ${k}`} onClick={() => rebuild(entries.filter((_, j) => j !== i))}>
                      ×
                    </button>
                  </span>
                </summary>
                <span className="xp-object-fields">
                  <span className="xp-sub xp-sub-wide">
                    <span className="xp-sub-label" aria-hidden="true">
                      Name
                    </span>
                    <input type="text" value={k} aria-label={`${word} name`} onChange={(e) => rebuild(entries.map((en, j) => (j === i ? [e.target.value, en[1]] : en)))} />
                  </span>
                  <span className="xp-sub xp-sub-wide">
                    <Field kind="list" value={v} ui={each} label={k} name={k} onChange={(nv) => rebuild(entries.map((en, j) => (j === i ? [en[0], nv] : en)))} />
                  </span>
                </span>
              </details>
            ))}
            <button type="button" className="xp-row-add" onClick={() => rebuild([...entries, [`${word} ${entries.length + 1}`, []]])}>
              Add {word.toLowerCase()}
            </button>
          </span>
        );
      }
      const keys = Array.from(new Set([...Object.keys(ui?.fields ?? {}), ...Object.keys(obj)])).filter((k) => ui?.fields?.[k]?.kind !== "hidden");
      return (
        <span className="xp-object-fields">
          {keys.map((k) => {
            const f = ui?.fields?.[k];
            const fk = kindOf(obj[k], f, k);
            return (
              <div key={k} className={`xp-sub${fk === "list" || fk === "strings" || fk === "long" || fk === "image" ? " xp-sub-wide" : ""}`}>
                <span className="xp-sub-label" aria-hidden="true">
                  {f?.label ?? words(k)}
                </span>
                <Field kind={fk} value={obj[k]} ui={f} label={f?.label ?? words(k)} name={k} onChange={(v) => onChange({ ...obj, [k]: v })} />
              </div>
            );
          })}
        </span>
      );
    }
    case "hidden":
      return null;
    default:
      return <input type="text" value={String(value ?? "")} placeholder={ui?.placeholder} aria-label={label} autoComplete="off" onChange={(e) => onChange(e.target.value)} />;
  }
}

/** A list: each item edited in place, with buttons to move it up or down, remove it, and add one. */
function ListEditor({ value, onChange, ui, label, name }: { value: unknown[]; onChange: (v: unknown) => void; ui?: FieldUI; label: string; name: string }) {
  const item = ui?.item ?? (label.endsWith("s") ? label.slice(0, -1) : "Item");
  const move = (i: number, by: number) => {
    const next = value.slice();
    const [it] = next.splice(i, 1);
    next.splice(i + by, 0, it);
    onChange(next);
  };
  return (
    <div className="xp-list">
      {value.map((item0, i) => {
        let row = item0;
        const tools = (
          <span className="xp-row-tools">
            <button type="button" aria-label={`Move ${item.toLowerCase()} ${i + 1} up`} disabled={i === 0} onClick={() => move(i, -1)}>
              ↑
            </button>
            <button type="button" aria-label={`Move ${item.toLowerCase()} ${i + 1} down`} disabled={i === value.length - 1} onClick={() => move(i, 1)}>
              ↓
            </button>
            <button type="button" aria-label={`Remove ${item.toLowerCase()} ${i + 1}`} onClick={() => onChange(value.filter((_, j) => j !== i))}>
              ×
            </button>
          </span>
        );
        const put = (v: unknown) => onChange(value.map((r, j) => (j === i ? v : r)));
        // A list that takes plain words or items ("1 site" or { text, included }) is edited as items.
        if (typeof row === "string" && ui?.fromString) row = { [ui.fromString]: row };
        if (row == null || typeof row !== "object")
          return (
            <div key={i} className="xp-row xp-row-flat">
              <Field kind={typeof row === "number" ? "number" : "text"} value={row} label={`${item} ${i + 1}`} name={name} onChange={put} />
              {tools}
            </div>
          );
        // An item with fields folds away, showing its name, so a long list stays easy to scan.
        const title = Object.values(row as Row).find((v) => typeof v === "string" && v.trim());
        return (
          <details key={i} className="xp-row" open={value.length <= 2 || undefined}>
            <summary className="xp-row-head">
              <span className="xp-row-name">
                {item} {i + 1}
                {title ? <span> · {String(title).slice(0, 40)}</span> : null}
              </span>
              {tools}
            </summary>
            <Field kind="object" value={row} ui={ui} label={`${item} ${i + 1}`} name={name} onChange={put} />
          </details>
        );
      })}
      <button type="button" className="xp-row-add" onClick={() => onChange([...value, ui?.blank !== undefined ? structuredClone(ui.blank) : blankLike(value)])}>
        Add {item.toLowerCase()}
      </button>
    </div>
  );
}

/** One prop in the panel: its label, its control, and a one-line hint. */
export function PanelField({ field, value, onChange }: { field: ResolvedField; value: unknown; onChange: (v: unknown) => void }) {
  const wide = ["long", "list", "strings", "object", "image"].includes(field.kind);
  return (
    <div className={`xp-field${wide ? " xp-wide" : ""}`}>
      <span className="xp-label" aria-hidden="true">
        {field.label}
        <code>{field.name}</code>
      </span>
      <Field kind={field.kind} value={value} onChange={onChange} ui={field} label={field.label} name={field.name} />
      {field.hint ? <span className="xp-hint">{field.hint}</span> : null}
    </div>
  );
}
