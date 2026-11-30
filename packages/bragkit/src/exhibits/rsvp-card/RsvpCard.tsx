"use client";

import { forwardRef, useId, useState } from "react";
import { fit, root, words, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";
import { useControlled, type FieldProps } from "../../internal/form";

export interface RsvpOption {
  /** What the form sends. */
  value: string;
  /** Printed beside the box. */
  label: string;
  /** The word stamped on the card. Default: the label. */
  stamp?: string;
}

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface RsvpCardLabels {
  /** Small, above the title. */
  invited: string;
  /** Over the answers. */
  ask: string;
}

const LABELS: RsvpCardLabels = { invited: "You're invited", ask: "Kindly reply" };

const OPTIONS: RsvpOption[] = [
  { value: "yes", label: "Accept", stamp: "Attending" },
  { value: "maybe", label: "Maybe", stamp: "Maybe" },
  { value: "no", label: "Decline", stamp: "Regrets" },
];

export interface RsvpCardProps extends BaseProps, ToneProps, FieldProps {
  /** The event. Default "Summer party". */
  title?: string;
  /** When, as you want it printed. */
  date?: string;
  /** Where. */
  place?: string;
  /** The answers. Default accept, maybe and decline. */
  options?: RsvpOption[];
  /** The chosen answer's value. With it the card follows the prop; without it, it keeps its own. */
  value?: string;
  /** The answer it starts with when `value` is not given. */
  defaultValue?: string;
  /** Called with the chosen value. */
  onChange?: (value: string) => void;
  /** The title's heading level. Default 2. */
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<RsvpCardLabels>;
}

/**
 * No. 031 · RSVP Card. A printed invitation. Choosing an answer presses a rubber stamp onto the card.
 * The answers are real radio buttons: it works in a plain form (`name`) and with form libraries
 * (the ref reaches each radio button).
 *
 * ```tsx
 * <RsvpCard title="Launch party" date="Fri 12 June, 7pm" place="The Old Mill" name="rsvp" onChange={save} />
 * ```
 */
export const RsvpCard = forwardRef<HTMLInputElement, RsvpCardProps>(function RsvpCard(
  {
    title = "Summer party",
    date,
    place,
    options = OPTIONS,
    value,
    defaultValue,
    onChange,
    name,
    disabled,
    required,
    onBlur,
    level = 2,
    tone = "plain",
    labels,
    ...base
  },
  ref,
) {
  const say = words(LABELS, labels);
  const id = useId();
  const [chosen, setChosen] = useControlled(value, defaultValue, "", onChange);
  // The stamp only thumps down when the visitor chooses, not when the page loads with an answer.
  const [fresh, setFresh] = useState(false);
  const Heading = `h${level}` as "h2";
  const picked = options.find((o) => o.value === chosen);
  const stamp = picked ? (picked.stamp ?? picked.label) : "";

  return (
    <div {...root("rsvp-card", { ...base, tone })} data-disabled={disabled || undefined}>
      <div className="bk-rv-card">
        <span className="bk-rv-invited">{say.invited}</span>
        <Heading className="bk-rv-title" style={{ "--bk-rv-fit": fit(title, 14, 2) } as BragStyle}>
          {title}
        </Heading>
        {date || place ? (
          <p className="bk-rv-when">
            {date ? <span>{date}</span> : null}
            {place ? <span>{place}</span> : null}
          </p>
        ) : null}
        <span className="bk-rv-rule" aria-hidden="true" />
        <span className="bk-rv-ask" id={`${id}-ask`}>
          {say.ask}
        </span>
        <div className="bk-rv-reply">
          <div className="bk-rv-options" role="radiogroup" aria-labelledby={`${id}-ask`} aria-required={required || undefined}>
            {options.map((o) => (
              <label key={o.value} className="bk-rv-option">
                <input
                  ref={ref}
                  type="radio"
                  name={name ?? id}
                  value={o.value}
                  checked={chosen === o.value}
                  disabled={disabled}
                  required={required}
                  onBlur={onBlur}
                  onChange={() => {
                    setFresh(true);
                    setChosen(o.value);
                  }}
                />
                <span className="bk-rv-box" aria-hidden="true" />
                <span className="bk-rv-label">{o.label}</span>
              </label>
            ))}
          </div>
          {stamp ? (
            <span key={chosen} className="bk-rv-stamp" data-fresh={fresh || undefined} aria-hidden="true">
              <span className="bk-inked" style={{ "--bk-rv-sfit": fit(stamp, 9) } as BragStyle}>
                {stamp}
              </span>
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
});
