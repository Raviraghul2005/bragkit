"use client";

import { forwardRef, useId } from "react";
import { root, type BaseProps, type ToneProps } from "../../internal/base";
import { useControlled, type FieldProps } from "../../internal/form";

export interface LightSwitchProps extends BaseProps, ToneProps, FieldProps {
  /** The text beside the switch, which is also its name. Default "Notifications". */
  label?: string;
  /** A smaller line under the label. */
  description?: string;
  /** On. With it the switch follows the prop; without it, it keeps its own state. */
  checked?: boolean;
  /** On at the start when `checked` is not given. Default `false`. */
  defaultChecked?: boolean;
  /** Called with the new state. */
  onChange?: (on: boolean) => void;
  /** What a form sends when it is on (under `name`). Default "on". */
  value?: string;
}

/**
 * No. 070 · Light Switch. A toggle on a wall plate: a rocker that snaps over with weight, and a
 * small lamp in it that glows when it is on. Underneath is a real checkbox with the switch role,
 * labelled by the text beside it.
 *
 * ```tsx
 * <LightSwitch label="Email me about replies" checked={on} onChange={setOn} name="emails" />
 * ```
 */
export const LightSwitch = forwardRef<HTMLInputElement, LightSwitchProps>(function LightSwitch(
  { label = "Notifications", description, checked, defaultChecked = false, onChange, value = "on", name, disabled, required, onBlur, tone = "plain", ...base },
  ref,
) {
  const id = useId();
  const [on, setOn] = useControlled(checked, defaultChecked, false, onChange);

  return (
    <div {...root("light-switch", { ...base, tone })} data-on={on || undefined} data-disabled={disabled || undefined}>
      <span className="bk-ls-plate">
        <span className="bk-ls-screw" aria-hidden="true" />
        <span className="bk-ls-rocker" aria-hidden="true">
          <span className="bk-ls-lamp" />
        </span>
        <span className="bk-ls-screw" aria-hidden="true" />
        <input
          ref={ref}
          id={`${id}-switch`}
          className="bk-ls-input"
          type="checkbox"
          role="switch"
          name={name}
          value={value}
          checked={on}
          disabled={disabled}
          required={required}
          onBlur={onBlur}
          aria-describedby={description ? `${id}-note` : undefined}
          onChange={(e) => setOn(e.target.checked)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              if (!disabled) setOn(!on);
            }
          }}
        />
      </span>
      <span className="bk-ls-words">
        <label className="bk-ls-label" htmlFor={`${id}-switch`}>
          {label}
        </label>
        {description ? (
          <span className="bk-ls-note" id={`${id}-note`}>
            {description}
          </span>
        ) : null}
      </span>
    </div>
  );
});
