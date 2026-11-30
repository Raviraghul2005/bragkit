"use client";

import { forwardRef, useId, useState } from "react";
import { fit, root, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";
import { useControlled, type FieldProps } from "../../internal/form";

export interface PresetOption {
  /** What the form sends. */
  value: string;
  /** Printed on the key. Keep it short. */
  label: string;
}

const OPTIONS: PresetOption[] = [
  { value: "s", label: "S" },
  { value: "m", label: "M" },
  { value: "l", label: "L" },
  { value: "xl", label: "XL" },
];

export interface PresetButtonsProps extends BaseProps, ToneProps, FieldProps {
  /** Two to six keys, left to right. */
  options?: PresetOption[];
  /** The pressed key's value. With it the keys follow the prop; without it, they keep their own. */
  value?: string;
  /** The key pressed at the start when `value` is not given. Default: the first. */
  defaultValue?: string;
  /** Called with the new value. */
  onChange?: (value: string) => void;
  /** The group's name, printed over the keys and read by screen readers. Default "Size". */
  label?: string;
}

/**
 * No. 072 · Preset Buttons. A choice of one as the row of preset keys on an old radio: press one
 * and it sinks and stays down, and the one that was down pops back up. The keys are real radio
 * buttons, so arrow keys move between them and a plain form sends the value.
 *
 * ```tsx
 * <PresetButtons label="Size" options={sizes} value={size} onChange={setSize} name="size" />
 * ```
 */
export const PresetButtons = forwardRef<HTMLInputElement, PresetButtonsProps>(function PresetButtons(
  { options = OPTIONS, value, defaultValue, onChange, label = "Size", name, disabled, required, onBlur, tone = "plain", ...base },
  ref,
) {
  const id = useId();
  const list = options.slice(0, 6);
  const [chosen, setChosen] = useControlled(value, defaultValue, list[0]?.value ?? "", onChange);
  // The key that was down before, so it can pop up when another is pressed.
  const [popped, setPopped] = useState<{ key: string; n: number } | null>(null);

  return (
    <div {...root("preset-buttons", { ...base, tone })} data-disabled={disabled || undefined} style={{ ...base.style, "--bk-pb-n": list.length } as BragStyle}>
      <span className="bk-pk-label" id={`${id}-label`}>
        {label}
      </span>
      <div className="bk-pk-bezel" role="radiogroup" aria-labelledby={`${id}-label`} aria-required={required || undefined}>
        {list.map((o) => {
          const down = o.value === chosen;
          return (
            <label key={o.value} className="bk-pk-key" data-down={down || undefined}>
              <input
                ref={ref}
                type="radio"
                name={name ?? id}
                value={o.value}
                checked={down}
                disabled={disabled}
                required={required}
                onBlur={onBlur}
                onChange={() => {
                  setPopped((p) => ({ key: chosen, n: (p?.n ?? 0) + 1 }));
                  setChosen(o.value);
                }}
              />
              <span
                key={popped?.key === o.value ? `pop${popped.n}` : "k"}
                className="bk-pk-face"
                data-pop={popped?.key === o.value || undefined}
                style={{ "--bk-pk-fit": fit(o.label, 5) } as BragStyle}
              >
                {o.label}
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
});
