"use client";

import { useState, type ComponentType } from "react";
import * as bragkit from "bragkit";

type Any = ComponentType<Record<string, unknown>>;

/** Turns a callback's arguments into something that prints: files by name, events by type. */
function plain(value: unknown, depth = 0): unknown {
  if (depth > 4) return "…";
  if (typeof File !== "undefined" && value instanceof File) return { file: value.name, size: value.size };
  if (value && typeof value === "object" && "nativeEvent" in (value as object)) return `[event ${(value as { type?: string }).type}]`;
  if (Array.isArray(value)) return value.map((v) => plain(v, depth + 1));
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, plain(v, depth + 1)]));
  return value;
}

/**
 * The end-to-end test bench: one component (inside a plain form when `form` is set), with every on... callback written
 * into a list (data-events) and the form's values written out on submit (data-form). Tests read
 * those to check that a person doing the real job gets the right result.
 */
export function E2EHarness({ component, handlers, props, form: inForm }: { component: string; handlers: string[]; props: Record<string, unknown>; form?: boolean }) {
  const Exhibit = (bragkit as unknown as Record<string, Any>)[component];
  const [events, setEvents] = useState<string[]>([]);
  const [form, setForm] = useState<string>("");
  const calls = Object.fromEntries(
    handlers.map((name) => [name, (...args: unknown[]) => setEvents((e) => [...e, JSON.stringify([name, ...args.map((a) => plain(a))])])]),
  );
  if (!Exhibit) return <p>Unknown component</p>;
  // Components that are whole forms (signups) cannot sit inside another form, so the form is only added when asked.
  if (!inForm)
    return (
      <main className="e2e-bench">
        <Exhibit {...calls} {...props} />
        <ol data-events="">
          {events.map((e, i) => (
            <li key={i}>{e}</li>
          ))}
        </ol>
      </main>
    );
  return (
    <main className="e2e-bench">
      <form
        data-e2e-form=""
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          const out: Array<[string, unknown]> = [];
          data.forEach((v, k) => out.push([k, typeof v === "string" ? v : (v as File).name]));
          setForm(JSON.stringify(out));
        }}
      >
        <Exhibit {...calls} {...props} />
        <button type="submit" data-e2e-submit="">
          Submit form
        </button>
      </form>
      <ol data-events="">
        {events.map((e, i) => (
          <li key={i}>{e}</li>
        ))}
      </ol>
      <output data-form="">{form}</output>
    </main>
  );
}
