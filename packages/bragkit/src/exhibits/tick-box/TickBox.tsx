"use client";

import { forwardRef, useId, useState } from "react";
import { root, type BaseProps, type ToneProps } from "../../internal/base";
import { useControlled, type FieldProps } from "../../internal/form";

export interface TickBoxProps extends BaseProps, ToneProps, FieldProps {
  /** The words beside the box, which are also its name. Default "I agree to the terms". */
  label?: string;
  /** A smaller line under it. */
  description?: string;
  /** Ticked. With it the box follows the prop; without it, it keeps its own state. */
  checked?: boolean;
  defaultChecked?: boolean;
  /** Called with the new state. */
  onChange?: (checked: boolean) => void;
  /** What a form sends when it is ticked (under `name`). Default "on". */
  value?: string;
}

/**
 * No. 097 · Tick Box. A checkbox as the box on a paper form: tick it and a pen stroke draws the
 * tick in, in one quick flick; untick it and the ink lifts away.
 *
 * ```tsx
 * <TickBox label="I agree to the terms" name="terms" required />
 * ```
 */
export const TickBox = forwardRef<HTMLInputElement, TickBoxProps>(function TickBox(
  {
    label = "I agree to the terms",
    description,
    checked,
    defaultChecked = false,
    onChange,
    value = "on",
    name,
    disabled,
    required,
    onBlur,
    tone = "plain",
    ...base
  },
  ref,
) {
  const id = useId();
  const [on, setOn] = useControlled(checked, defaultChecked, false, onChange);
  const [fresh, setFresh] = useState(false);

  return (
    <div {...root("tick-box", { ...base, tone })} data-on={on || undefined} data-fresh={fresh || undefined} data-disabled={disabled || undefined}>
      <span className="bk-tb-box">
        <input
          ref={ref}
          id={`${id}-box`}
          className="bk-tb-input"
          type="checkbox"
          name={name}
          value={value}
          checked={on}
          disabled={disabled}
          required={required}
          onBlur={onBlur}
          aria-describedby={description ? `${id}-note` : undefined}
          onChange={(e) => {
            setFresh(true);
            setOn(e.target.checked);
          }}
        />
        <svg className="bk-tb-tick" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4.5 12.5c2 1.4 3.4 3.2 4.6 5.6C11.8 11 15.6 6.3 20.5 3.5" />
        </svg>
      </span>
      <span className="bk-tb-words">
        <label className="bk-tb-label" htmlFor={`${id}-box`}>
          {label}
        </label>
        {description ? (
          <span className="bk-tb-note" id={`${id}-note`}>
            {description}
          </span>
        ) : null}
      </span>
    </div>
  );
});
