"use client";

import { forwardRef, useId, useState } from "react";
import { clamp, fill, root, words, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";
import { useControlled, type FieldProps } from "../../internal/form";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface StarStickersLabels {
  /** The group's name. */
  label: string;
  /** Each star's name; `{n}` and `{max}` are filled in. */
  star: string;
}

const LABELS: StarStickersLabels = { label: "Rating", star: "{n} of {max} stars" };

const TILT = [-8, 5, -3, 7, -6, 4, -5, 6, -4, 3];

export interface StarStickersProps extends BaseProps, ToneProps, FieldProps {
  /** Stars given, from 0 to max. With it the sheet follows the prop; without it, it keeps its own. */
  value?: number;
  defaultValue?: number;
  /** Called with the new number of stars. */
  onChange?: (value: number) => void;
  /** How many stars. Default 5, from 3 to 10. */
  max?: number;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<StarStickersLabels>;
}

/**
 * No. 094 · Star Stickers. A star rating as a sheet of gold star stickers. Choose a rating and the
 * stars up to it peel off the backing one after another and stick down, a little crooked.
 *
 * ```tsx
 * <StarStickers value={rating} onChange={setRating} name="rating" />
 * ```
 */
export const StarStickers = forwardRef<HTMLInputElement, StarStickersProps>(function StarStickers(
  { value, defaultValue, onChange, max = 5, name, disabled, required, onBlur, tone = "plain", labels, ...base },
  ref,
) {
  const say = words(LABELS, labels);
  const id = useId();
  const n = Math.round(clamp(max, 3, 10));
  const [stars, setStars] = useControlled(value, defaultValue, 0, onChange);
  const v = Math.round(clamp(stars, 0, n));
  // Only stars that were stuck by this choice play the peel; the ones already down stay still.
  const [from, setFrom] = useState<number | null>(null);

  return (
    <div {...root("star-stickers", { ...base, tone })} data-disabled={disabled || undefined}>
      <span className="bk-ss-label" id={`${id}-label`}>
        {say.label}
      </span>
      <div className="bk-ss-sheet" role="radiogroup" aria-labelledby={`${id}-label`} aria-required={required || undefined}>
        {Array.from({ length: n }, (_, i) => {
          const k = i + 1;
          const stuck = k <= v;
          const fresh = from !== null && stuck && k > from;
          return (
            <label
              key={k}
              className="bk-ss-slot"
              data-stuck={stuck || undefined}
              style={{ "--bk-ss-tilt": `${TILT[i]}deg`, "--bk-ss-i": from !== null ? k - from - 1 : 0 } as BragStyle}
            >
              <input
                ref={ref}
                type="radio"
                name={name ?? id}
                value={k}
                checked={k === v}
                disabled={disabled}
                required={required}
                onBlur={onBlur}
                aria-label={fill(say.star, { n: k, max: n })}
                onChange={() => {
                  setFrom(v);
                  setStars(k);
                }}
              />
              <svg className="bk-ss-cut" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2.8l2.7 5.9 6.4.6-4.8 4.3 1.4 6.3L12 16.7l-5.7 3.2 1.4-6.3L2.9 9.3l6.4-.6z" />
              </svg>
              {stuck ? (
                <svg key={fresh ? `f${v}-${k}` : "s"} className="bk-ss-star" data-fresh={fresh || undefined} viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.8l2.7 5.9 6.4.6-4.8 4.3 1.4 6.3L12 16.7l-5.7 3.2 1.4-6.3L2.9 9.3l6.4-.6z" />
                </svg>
              ) : null}
            </label>
          );
        })}
      </div>
    </div>
  );
});
