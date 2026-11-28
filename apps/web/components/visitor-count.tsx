"use client";

import { useSyncExternalStore } from "react";

/**
 * How many people have visited the site. Each browser is counted once: the first visit asks the
 * server to count it, later visits only read the number. Until the number arrives the pill keeps
 * its place with a quiet placeholder; if there is no number (no store connected) it is not shown.
 */

type State = { status: "loading" } | { status: "ready"; count: number } | { status: "none" };

let state: State = { status: "loading" };
let started = false;
const listeners = new Set<() => void>();

function set(next: State) {
  state = next;
  listeners.forEach((l) => l());
}

function load() {
  if (started) return;
  started = true;
  let seen = false;
  try {
    seen = localStorage.getItem("bk-visited") === "1";
  } catch {}
  fetch("/api/visitors", { method: seen ? "GET" : "POST" })
    .then((r) => (r.ok ? r.json() : null))
    .then((data: { count: number | null } | null) => {
      if (typeof data?.count === "number") {
        try {
          localStorage.setItem("bk-visited", "1");
        } catch {}
        set({ status: "ready", count: data.count });
      } else set({ status: "none" });
    })
    .catch(() => set({ status: "none" }));
}

function subscribe(l: () => void) {
  listeners.add(l);
  load();
  return () => listeners.delete(l);
}

const server: State = { status: "loading" };

export function useVisitors() {
  return useSyncExternalStore(subscribe, () => state, () => server);
}

const full = new Intl.NumberFormat("en-US");

/** 1284 → "1.3k", for the compact pill on small screens. */
function compact(n: number) {
  if (n < 1000) return String(n);
  if (n < 1_000_000) return `${(n / 1000).toFixed(n < 10_000 ? 1 : 0).replace(/\.0$/, "")}k`;
  return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, "")}m`;
}

/** The count as digits that roll up into place, one after another. */
function Digits({ text }: { text: string }) {
  return (
    <span className="vc-digits" aria-hidden="true">
      {text.split("").map((ch, i) => (
        <span key={`${i}-${ch}`} className={/\d/.test(ch) ? "vc-d" : "vc-sep"} style={{ animationDelay: `${i * 45}ms` }}>
          {ch}
        </span>
      ))}
    </span>
  );
}

/** The pill in the nav: a live dot, the number and the word "visitors". */
export function VisitorPill({ variant = "bar" }: { variant?: "bar" | "sheet" }) {
  const s = useVisitors();
  if (s.status === "none") return null;
  const ready = s.status === "ready";
  const label = ready ? `${full.format(s.count)} ${s.count === 1 ? "visitor" : "visitors"} so far` : "Loading visitor count";

  if (variant === "sheet") {
    if (!ready) return null;
    return (
      <p className="vc-sheet">
        <span className="dot" aria-hidden="true" />
        <span>
          <b>{full.format(s.count)}</b> {s.count === 1 ? "visitor" : "visitors"} so far
        </span>
      </p>
    );
  }

  return (
    <span className="vc" data-ready={ready || undefined} role="status" aria-label={label} title={label}>
      <span className="dot" aria-hidden="true" />
      {ready ? (
        <>
          <span className="vc-num vc-full">
            <Digits text={full.format(s.count)} />
          </span>
          <span className="vc-num vc-short">
            <Digits text={compact(s.count)} />
          </span>
        </>
      ) : (
        <span className="vc-wait" aria-hidden="true" />
      )}
      <span className="vc-word" aria-hidden="true">
        visitors
      </span>
    </span>
  );
}
