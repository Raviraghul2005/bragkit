"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { root, safeHref, safeSrc, type BaseProps, type ToneProps } from "../../internal/base";

export interface FilmFrame {
  /** Under the frame, and the picture's description. */
  caption: string;
  /** A picture. Without one, the frame shows a drawn scene. */
  src?: string;
  /** Makes the frame a link. */
  href?: string;
}

const FRAMES: FilmFrame[] = [
  { caption: "Harbour at dawn" },
  { caption: "Market day" },
  { caption: "The long road" },
  { caption: "City lights" },
  { caption: "Low tide" },
];

export interface FilmStripProps extends BaseProps, ToneProps {
  frames?: FilmFrame[];
  /** A name for the strip, for screen readers. Default "Photos". */
  label?: string;
  /** Called with the frame under the light, after the strip settles. */
  onFrameChange?: (index: number) => void;
}

/**
 * No. 056 · Film Strip. A strip of colour film on a light box: a gallery you pull through. Drag it
 * (or swipe, scroll or use the arrow keys) and the frame under the light lifts up, bright.
 *
 * ```tsx
 * <FilmStrip frames={photos.map((p) => ({ caption: p.title, src: p.url }))} />
 * ```
 */
export function FilmStrip({ frames = FRAMES, label = "Photos", onFrameChange, tone = "plain", ...base }: FilmStripProps) {
  const track = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(0);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const told = useRef(0);

  // The frame nearest the middle of the strip is the one under the light.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let timer = 0;
    const measure = () => {
      const mid = el.scrollLeft + el.clientWidth / 2;
      const items = Array.from(el.querySelectorAll<HTMLElement>(".bk-fs-frame"));
      let best = 0;
      items.forEach((f, i) => {
        const c = f.offsetLeft + f.offsetWidth / 2;
        const b = items[best].offsetLeft + items[best].offsetWidth / 2;
        if (Math.abs(c - mid) < Math.abs(b - mid)) best = i;
      });
      setLit(best);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (best !== told.current) {
          told.current = best;
          onFrameChange?.(best);
        }
      }, 160);
    };
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    return () => {
      el.removeEventListener("scroll", measure);
      window.clearTimeout(timer);
    };
  }, [frames.length, onFrameChange]);

  const go = (i: number) => {
    const el = track.current;
    const f = el?.querySelectorAll<HTMLElement>(".bk-fs-frame")[i];
    if (!el || !f) return;
    el.scrollTo({ left: f.offsetLeft + f.offsetWidth / 2 - el.clientWidth / 2, behavior: "smooth" });
  };

  const onKey = (e: KeyboardEvent) => {
    const map: Record<string, number> = { ArrowRight: lit + 1, ArrowLeft: lit - 1, Home: 0, End: frames.length - 1 };
    if (e.key in map && e.target === e.currentTarget) {
      e.preventDefault();
      go(Math.max(0, Math.min(frames.length - 1, map[e.key])));
    }
  };

  return (
    <div {...root("film-strip", { ...base, tone })}>
      <div className="bk-fs-box">
        <div
          ref={track}
          className="bk-fs-track"
          tabIndex={0}
          role="region"
          aria-label={label}
          onKeyDown={onKey}
          onPointerDown={(e) => {
            if (e.pointerType !== "mouse" || e.button !== 0) return;
            drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft, moved: false };
          }}
          onPointerMove={(e) => {
            const d = drag.current;
            if (!d) return;
            const dx = e.clientX - d.x;
            if (Math.abs(dx) > 4 && !d.moved) {
              d.moved = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              e.currentTarget.dataset.dragging = "";
            }
            if (d.moved) e.currentTarget.scrollLeft = d.left - dx;
          }}
          onPointerUp={(e) => {
            const d = drag.current;
            drag.current = null;
            const el = e.currentTarget;
            delete el.dataset.dragging;
            if (d?.moved) {
              el.dataset.justDragged = "";
              window.setTimeout(() => delete el.dataset.justDragged, 0);
              go(lit);
            }
          }}
          onClickCapture={(e) => {
            // A drag that ends on a link must not open it.
            if (e.currentTarget.dataset.justDragged) e.preventDefault();
          }}
        >
          <ul className="bk-fs-strip">
            {frames.map((f, i) => {
              const src = safeSrc(f.src);
              const href = safeHref(f.href);
              const picture = src ? (
                <img src={src} alt={f.caption} draggable={false} loading="lazy" />
              ) : (
                <span className="bk-fs-scene" data-scene={i % 5} role="img" aria-label={f.caption} />
              );
              return (
                <li key={i} className="bk-fs-frame" data-lit={i === lit || undefined}>
                  <span className="bk-fs-pane">{href ? <a href={href}>{picture}</a> : picture}</span>
                  <span className="bk-fs-cap" aria-hidden="true">
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    {f.caption}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
