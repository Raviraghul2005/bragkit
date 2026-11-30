"use client";

import { useEffect, useRef, useState } from "react";
import { fill, fit, root, words, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface ScratchCardLabels {
  /** Printed on the silver. */
  scratch: string;
  /** The button that scratches it all off (for keyboards and screen readers). */
  reveal: string;
  /** Announced when the prize shows; `{prize}` is filled in. */
  revealed: string;
}

const LABELS: ScratchCardLabels = { scratch: "Scratch here", reveal: "Scratch it off", revealed: "Revealed: {prize}" };

export interface ScratchCardProps extends BaseProps, ToneProps {
  /** Printed at the top of the card. Default "Scratch to win". */
  title?: string;
  /** What is under the silver. Default "20% off". */
  prize?: string;
  /** A line under the prize. */
  note?: string;
  /** Starts scratched off. The card also keeps its own state. Default `false`. */
  revealed?: boolean;
  /** How much of the silver has to be scratched off before the rest falls away, from 0.2 to 0.9. Default 0.5. */
  threshold?: number;
  /** Called once, when the prize is revealed. */
  onReveal?: (prize: string) => void;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<ScratchCardLabels>;
}

/**
 * No. 026 · Scratch Card. A scratch-off card with a silver panel. Scratch with the mouse or a finger
 * to reveal the prize; once enough is gone, the rest falls away.
 *
 * ```tsx
 * <ScratchCard title="Scratch to win" prize="Free shipping" onReveal={(p) => claim(p)} />
 * ```
 */
export function ScratchCard({
  title = "Scratch to win",
  prize = "20% off",
  note,
  revealed = false,
  threshold = 0.5,
  onReveal,
  tone = "plain",
  labels,
  ...base
}: ScratchCardProps) {
  const say = words(LABELS, labels);
  const [open, setOpen] = useState(revealed);
  const [painted, setPainted] = useState(false);
  useEffect(() => setOpen(revealed), [revealed]);
  const canvas = useRef<HTMLCanvasElement>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const told = useRef(revealed);

  const reveal = () => {
    setOpen(true);
    if (!told.current) {
      told.current = true;
      onReveal?.(prize);
    }
  };

  // Paint the silver: a brushed gradient, fine speckle and the printed words.
  useEffect(() => {
    const c = canvas.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx || open) return;
    const r = c.getBoundingClientRect();
    if (!r.width) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = Math.round(r.width * dpr);
    c.height = Math.round(r.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const g = ctx.createLinearGradient(0, 0, r.width, r.height);
    g.addColorStop(0, "#d9dade");
    g.addColorStop(0.45, "#f3f4f6");
    g.addColorStop(0.55, "#c4c6cc");
    g.addColorStop(1, "#e4e5e9");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, r.width, r.height);
    for (let i = 0; i < (r.width * r.height) / 18; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? "rgba(255,255,255,0.55)" : "rgba(90,92,100,0.18)";
      ctx.fillRect(Math.random() * r.width, Math.random() * r.height, 1, 1);
    }
    const size = Math.max(11, Math.min(14, r.height / 4.5));
    ctx.font = `600 ${size}px ui-monospace, Menlo, Consolas, monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "rgba(70,72,80,0.6)";
    ctx.fillText(say.scratch.toUpperCase(), r.width / 2, r.height / 2);
    setPainted(true);
  }, [open, say.scratch]);

  const scratch = (x: number, y: number) => {
    const c = canvas.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const r = c.getBoundingClientRect();
    const at = { x: x - r.left, y: y - r.top };
    const from = last.current ?? at;
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = Math.max(18, r.height / 3.2);
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(at.x + 0.01, at.y);
    ctx.stroke();
    ctx.globalCompositeOperation = "source-over";
    last.current = at;
  };

  // How much of the silver is gone, from a sample of the pixels.
  const cleared = () => {
    const c = canvas.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx || !c.width) return 0;
    const data = ctx.getImageData(0, 0, c.width, c.height).data;
    let gone = 0;
    let all = 0;
    for (let i = 3; i < data.length; i += 4 * 23) {
      all++;
      if (data[i] < 40) gone++;
    }
    return all ? gone / all : 0;
  };

  const limit = Math.min(0.9, Math.max(0.2, threshold));

  return (
    <div {...root("scratch-card", { ...base, tone })} data-open={open || undefined}>
      <div className="bk-sc-card">
        <span className="bk-sc-title">{title}</span>
        <div className="bk-sc-window">
          <div className="bk-sc-prize" aria-hidden={!open} style={{ "--bk-sc-fit": fit(prize, 11) } as BragStyle}>
            <strong>{prize}</strong>
            {note ? <span>{note}</span> : null}
          </div>
          {/* Before the script runs, a plain silver panel of the same size covers the prize. */}
          {!open ? (
            <>
              <span className="bk-sc-foil" data-painted={painted || undefined} aria-hidden="true">
                {say.scratch}
              </span>
              <canvas
                ref={canvas}
                className="bk-sc-canvas"
                aria-hidden="true"
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  last.current = null;
                  scratch(e.clientX, e.clientY);
                }}
                onPointerMove={(e) => {
                  if (e.buttons) scratch(e.clientX, e.clientY);
                }}
                onPointerUp={() => {
                  last.current = null;
                  if (cleared() >= limit) reveal();
                }}
              />
            </>
          ) : null}
        </div>
        <button type="button" className="bk-sc-button" onClick={reveal} hidden={open}>
          {say.reveal}
        </button>
      </div>
      <span className="bk-sr" role="status">
        {open && told.current ? fill(say.revealed, { prize }) : ""}
      </span>
    </div>
  );
}
