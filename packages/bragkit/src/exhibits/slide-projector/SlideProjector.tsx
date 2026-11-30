"use client";

import { useState, type KeyboardEvent } from "react";
import { fill, root, safeSrc, words, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";
import { useControlled } from "../../internal/form";

export interface Slide {
  /** Under the screen, and the picture's description. */
  caption: string;
  /** A picture. Without one, the slide shows a drawn scene. */
  src?: string;
}

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface SlideProjectorLabels {
  previous: string;
  next: string;
  /** `{n}`, `{total}` and `{caption}` are filled in. */
  position: string;
  /** The gallery's name. */
  label: string;
}

const LABELS: SlideProjectorLabels = { previous: "Previous slide", next: "Next slide", position: "Slide {n} of {total}: {caption}", label: "Slides" };

const SLIDES: Slide[] = [{ caption: "Summer, 1974" }, { caption: "The lake house" }, { caption: "Road trip west" }, { caption: "First snow" }];

export interface SlideProjectorProps extends BaseProps, ToneProps {
  slides?: Slide[];
  /** The slide shown, from 0. With it the projector follows the prop; without it, it keeps its own. */
  value?: number;
  defaultValue?: number;
  /** Called with the new slide's index. */
  onChange?: (index: number) => void;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<SlideProjectorLabels>;
}

/**
 * No. 101 · Slide Projector. A gallery as a carousel slide projector throwing pictures on a
 * screen. Press next: the screen blinks dark, the tray turns a notch and the next slide clacks in.
 *
 * ```tsx
 * <SlideProjector slides={photos.map((p) => ({ caption: p.title, src: p.url }))} />
 * ```
 */
export function SlideProjector({ slides = SLIDES, value, defaultValue, onChange, tone = "plain", labels, ...base }: SlideProjectorProps) {
  const say = words(LABELS, labels);
  const n = slides.length;
  const [i, setI] = useControlled(value, defaultValue, 0, onChange);
  const at = n ? ((Math.round(i) % n) + n) % n : 0;
  const [dir, setDir] = useState<0 | 1 | -1>(0);
  const go = (step: 1 | -1) => {
    if (n < 2) return;
    setDir(step);
    setI((at + step + n) % n);
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    }
  };
  const slide = slides[at];
  const src = safeSrc(slide?.src);

  return (
    <section
      {...root("slide-projector", { ...base, tone })}
      aria-roledescription="carousel"
      aria-label={say.label}
      onKeyDown={onKey}
      style={{ ...base.style, "--bk-sp-turn": `${(at * 360) / Math.max(1, n)}deg` } as BragStyle}
    >
      <div className="bk-sp-screen">
        <div key={at} className="bk-sp-slide" data-dir={dir || undefined}>
          {src ? <img src={src} alt={slide.caption} /> : <span className="bk-sp-scene" data-scene={at % 4} role="img" aria-label={slide?.caption} />}
        </div>
      </div>
      <p className="bk-sp-caption" aria-live="polite">
        <span className="bk-sr">{slide ? fill(say.position, { n: at + 1, total: n, caption: slide.caption }) : ""}</span>
        <span aria-hidden="true">{slide?.caption}</span>
      </p>
      <div className="bk-sp-projector">
        <span className="bk-sp-beam" aria-hidden="true" />
        <span className="bk-sp-tray" aria-hidden="true" />
        <button type="button" className="bk-sp-btn" aria-label={say.previous} onClick={() => go(-1)} disabled={n < 2}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M10 3 5 8l5 5" />
          </svg>
        </button>
        <span className="bk-sp-body" aria-hidden="true">
          <span className="bk-sp-lens" />
          <span className="bk-sp-count">
            {at + 1}/{n}
          </span>
        </span>
        <button type="button" className="bk-sp-btn" aria-label={say.next} onClick={() => go(1)} disabled={n < 2}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M6 3l5 5-5 5" />
          </svg>
        </button>
      </div>
    </section>
  );
}
