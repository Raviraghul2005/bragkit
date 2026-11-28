"use client";

import { useEffect, useId, useRef, useState } from "react";
import { VisitorPill } from "./visitor-count";

const icon = {
  viewBox: "0 0 24 24",
  width: 20,
  height: 20,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

/** The nav links on phones: a menu button that opens them in a panel under the bar. */
export function NavMenu({ links }: { links: Array<{ label: string; href: string }> }) {
  const [open, setOpen] = useState(false);
  const panel = useId();
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <div className="nav-menu" ref={root}>
      <button
        type="button"
        className="nav-burger"
        aria-expanded={open}
        aria-controls={panel}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? (
          <svg {...icon}>
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        ) : (
          <svg {...icon}>
            <path d="M4 8h16M4 16h16" />
          </svg>
        )}
      </button>
      <nav id={panel} className="nav-sheet" aria-label="Main" hidden={!open}>
        <VisitorPill variant="sheet" />
        {links.map((l) => (
          <a key={l.label} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
            <svg {...icon} width={16} height={16}>
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        ))}
      </nav>
    </div>
  );
}
