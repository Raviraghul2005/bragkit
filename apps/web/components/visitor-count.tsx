"use client";

import { useEffect, useId, useRef, useSyncExternalStore } from "react";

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

/**
 * The watching eye: closed while the count loads, it opens when the number arrives. Then it follows the
 * pointer, blinks now and then (sometimes twice) and glances around when the pointer rests. Open and
 * still is its resting state, so with reduced motion it is simply an open eye.
 */
function Eye({ awake }: { awake: boolean }) {
  const ref = useRef<SVGSVGElement>(null);
  // The nav and the phone menu can both show an eye, so each clip shape gets its own id.
  const clip = `vc-eye-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  useEffect(() => {
    const svg = ref.current;
    if (!awake || !svg || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let lastMove = 0;
    let target: { x: number; y: number } | null = null;
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));

    // Where the iris sits, in the eye's own units: at most 3 across and 1.6 up or down.
    const look = (x: number, y: number) => {
      svg.style.setProperty("--eye-x", `${x.toFixed(2)}px`);
      svg.style.setProperty("--eye-y", `${y.toFixed(2)}px`);
    };

    const follow = () => {
      frame = 0;
      if (!target) return;
      const box = svg.getBoundingClientRect();
      const dx = target.x - (box.left + box.width / 2);
      const dy = target.y - (box.top + box.height / 2);
      const reach = Math.min(1, Math.hypot(dx, dy) / 240);
      const angle = Math.atan2(dy, dx);
      look(Math.cos(angle) * 3 * reach, Math.sin(angle) * 1.6 * reach);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      target = { x: e.clientX, y: e.clientY };
      lastMove = performance.now();
      if (!frame) frame = requestAnimationFrame(follow);
    };

    const blink = () => {
      svg.classList.remove("is-blink");
      void svg.getBoundingClientRect();
      svg.classList.add("is-blink");
    };

    // Blinks come at uneven times, like a real eye; one in five is a double blink.
    const scheduleBlink = () =>
      later(() => {
        blink();
        if (Math.random() < 0.2) later(blink, 260);
        scheduleBlink();
      }, 2600 + Math.random() * 4200);

    // With the pointer still (or on a phone), it looks somewhere else now and then, then back.
    const scheduleGlance = () =>
      later(() => {
        if (performance.now() - lastMove > 2500) {
          const a = Math.random() * Math.PI * 2;
          look(Math.cos(a) * 2.6, Math.sin(a) * 1.4);
          later(() => {
            if (performance.now() - lastMove > 2500) look(0, 0);
          }, 900 + Math.random() * 700);
        }
        scheduleGlance();
      }, 3200 + Math.random() * 2800);

    window.addEventListener("pointermove", onMove, { passive: true });
    scheduleBlink();
    scheduleGlance();
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
    };
  }, [awake]);

  return (
    <svg ref={ref} className="vc-eye" data-awake={awake || undefined} viewBox="0 0 24 16" width={22} height={15} aria-hidden="true">
      <clipPath id={clip}>
        <path d="M2 8c3-4.6 6.3-6.4 10-6.4S19 3.4 22 8c-3 4.6-6.3 6.4-10 6.4S5 12.6 2 8Z" />
      </clipPath>
      <g className="vc-eye-lid">
        <g clipPath={`url(#${clip})`}>
          <g className="vc-eye-look">
            <circle className="vc-eye-iris" cx="12" cy="8" r="4.2" />
            <circle className="vc-eye-pupil" cx="12" cy="8" r="1.9" />
            <circle className="vc-eye-glint" cx="13.4" cy="6.6" r="0.9" />
          </g>
        </g>
        <path className="vc-eye-line" d="M2 8c3-4.6 6.3-6.4 10-6.4S19 3.4 22 8c-3 4.6-6.3 6.4-10 6.4S5 12.6 2 8Z" />
      </g>
    </svg>
  );
}

/** The pill in the nav: the watching eye, the number and the word "visitors". */
export function VisitorPill({ variant = "bar" }: { variant?: "bar" | "sheet" }) {
  const s = useVisitors();
  if (s.status === "none") return null;
  const ready = s.status === "ready";
  const label = ready ? `${full.format(s.count)} ${s.count === 1 ? "visitor" : "visitors"} so far` : "Loading visitor count";

  if (variant === "sheet") {
    if (!ready) return null;
    return (
      <p className="vc-sheet">
        <Eye awake />
        <span>
          <b>{full.format(s.count)}</b> {s.count === 1 ? "visitor" : "visitors"} so far
        </span>
      </p>
    );
  }

  return (
    <span className="vc" data-ready={ready || undefined} role="status" aria-label={label} title={label}>
      <Eye awake={ready} />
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
