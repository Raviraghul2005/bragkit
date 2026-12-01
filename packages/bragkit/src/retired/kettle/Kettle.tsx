"use client";

import { useEffect, useId, useRef, useState } from "react";
import { root, type BaseProps, type ToneProps } from "../../internal/base";

export interface KettleProps extends BaseProps, ToneProps {
  /** Finished. The whistle flips up once and the steam stops. Default `false`. */
  done?: boolean;
  /** Said while loading. Default "Loading". */
  label?: string;
  /** Said when done. Default "Ready". */
  doneLabel?: string;
}

/**
 * No. 050 · Kettle. A loading state: a kettle on the stove. Steam rises while it works; when it is
 * done, the whistle flips up with a puff and the label changes.
 *
 * ```tsx
 * <Kettle done={!loading} label="Getting your files" doneLabel="All set" />
 * ```
 */
export function Kettle({ done = false, label = "Loading", doneLabel = "Ready", tone = "plain", ...base }: KettleProps) {
  const id = useId().replace(/:/g, "");
  // True only when it finishes while on screen, so the whistle plays then and not on a page that loads finished.
  const [whistle, setWhistle] = useState(false);
  const was = useRef(done);
  useEffect(() => {
    if (done && !was.current) setWhistle(true);
    if (!done) setWhistle(false);
    was.current = done;
  }, [done]);

  return (
    <div {...root("kettle", { ...base, tone })} data-done={done || undefined} data-whistle={whistle || undefined} role="status" aria-busy={!done}>
      <svg className="bk-kt-art" viewBox="0 0 140 120" aria-hidden="true">
        <defs>
          <linearGradient id={`${id}b`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" className="bk-kt-s1" />
            <stop offset="0.38" className="bk-kt-s2" />
            <stop offset="0.7" className="bk-kt-s3" />
            <stop offset="1" className="bk-kt-s4" />
          </linearGradient>
        </defs>
        <g className="bk-kt-steam">
          <path className="bk-kt-wisp bk-kt-w1" d="M118 30c-4-6 4-10 0-16s4-10 0-14" />
          <path className="bk-kt-wisp bk-kt-w2" d="M124 32c-4-6 4-10 0-16s4-10 0-14" />
          <path className="bk-kt-wisp bk-kt-w3" d="M112 32c-4-6 4-10 0-16s4-10 0-14" />
        </g>
        <ellipse className="bk-kt-ring" cx="62" cy="106" rx="44" ry="7" />
        <ellipse className="bk-kt-burner" cx="62" cy="104" rx="30" ry="4.4" />
        <path className="bk-kt-handle" d="M36 54C34 26 48 16 62 16s28 10 26 38" />
        <path className="bk-kt-handle-light" d="M37.5 50C36 28 49 18.5 62 18.5" />
        <path className="bk-kt-spout" fill={`url(#${id}b)`} d="M88 66c8-6 14-18 20-28l6 2c-4 14-10 28-20 36Z" />
        <path className="bk-kt-body" fill={`url(#${id}b)`} d="M30 100c-6-30 2-54 32-56 30 2 38 26 32 56Z" />
        <path className="bk-kt-shine" d="M44 54c-6 8-8 22-6 34" />
        <ellipse className="bk-kt-lid" cx="62" cy="46" rx="18" ry="4.5" />
        <circle className="bk-kt-knob" cx="62" cy="40" r="4.2" />
        <g className="bk-kt-cap">
          <rect x="106" y="34" width="10" height="6" rx="2" />
        </g>
      </svg>
      <span className="bk-kt-label">{done ? doneLabel : label}</span>
    </div>
  );
}
