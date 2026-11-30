"use client";

import { forwardRef, useId, useState, type KeyboardEvent } from "react";
import { fill, root, words, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";
import { useControlled, type FieldProps } from "../../internal/form";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface GiftTagsLabels {
  label: string;
  placeholder: string;
  /** The remove button on a tag; `{tag}` is filled in. */
  remove: string;
  /** Announced when a tag is added; `{tag}` is filled in. */
  added: string;
  /** Announced when a tag is removed; `{tag}` is filled in. */
  removed: string;
}

const LABELS: GiftTagsLabels = { label: "Tags", placeholder: "Add a tag", remove: "Remove {tag}", added: "Added {tag}", removed: "Removed {tag}" };

export interface GiftTagsProps extends BaseProps, ToneProps, FieldProps {
  /** The tags. With it the string follows the prop; without it, it keeps its own. */
  value?: string[];
  defaultValue?: string[];
  /** Called with the tags after one is added or removed. */
  onChange?: (tags: string[]) => void;
  /** The most tags allowed. */
  max?: number;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<GiftTagsLabels>;
}

const TILT = [-5, 3, -2, 6, -4, 2, -6, 4];

/**
 * No. 093 · Gift Tags. A tag input as paper gift tags on a string. Type and press Enter (or a
 * comma): a new tag drops onto the string and swings until it settles. Each tag has its own remove
 * button; Backspace in the empty field takes the last one off.
 *
 * ```tsx
 * <GiftTags label="Skills" value={skills} onChange={setSkills} name="skills" />
 * ```
 */
export const GiftTags = forwardRef<HTMLInputElement, GiftTagsProps>(function GiftTags(
  { value, defaultValue, onChange, max, name, disabled, required, onBlur, tone = "plain", labels, ...base },
  ref,
) {
  const say = words(LABELS, labels);
  const id = useId();
  const [tags, setTags] = useControlled<string[]>(value, defaultValue, [], onChange);
  const [draft, setDraft] = useState("");
  const [newest, setNewest] = useState<string | null>(null);
  const [said, setSaid] = useState("");
  const full = typeof max === "number" && tags.length >= max;

  const add = (raw: string) => {
    const tag = raw.trim().replace(/,$/, "").trim();
    if (!tag || full) return;
    if (tags.some((t) => t.toLowerCase() === tag.toLowerCase())) {
      setDraft("");
      return;
    }
    setTags([...tags, tag]);
    setNewest(tag);
    setSaid(fill(say.added, { tag }));
    setDraft("");
  };
  const remove = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
    setSaid(fill(say.removed, { tag }));
  };
  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if ((e.key === "Enter" || e.key === ",") && !e.nativeEvent.isComposing) {
      e.preventDefault();
      add(draft);
    } else if (e.key === "Backspace" && !draft && tags.length) {
      remove(tags[tags.length - 1]);
    }
  };

  return (
    <div {...root("gift-tags", { ...base, tone })} data-disabled={disabled || undefined}>
      <label className="bk-gt-label" htmlFor={`${id}-in`}>
        {say.label}
      </label>
      <div className="bk-gt-line">
        <ul className="bk-gt-tags">
          {tags.map((t, i) => (
            <li key={t} className="bk-gt-tag" data-new={t === newest || undefined} style={{ "--bk-gt-tilt": `${TILT[i % TILT.length]}deg` } as BragStyle}>
              <span className="bk-gt-card">
                <span className="bk-gt-text">{t}</span>
                <button type="button" className="bk-gt-x" aria-label={fill(say.remove, { tag: t })} onClick={() => remove(t)} disabled={disabled}>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M5 5l6 6M11 5l-6 6" />
                  </svg>
                </button>
              </span>
            </li>
          ))}
        </ul>
        <input
          ref={ref}
          id={`${id}-in`}
          className="bk-gt-input"
          value={draft}
          placeholder={full ? "" : say.placeholder}
          disabled={disabled || full}
          required={required && tags.length === 0}
          onBlur={() => {
            if (draft.trim()) add(draft);
            onBlur?.();
          }}
          onKeyDown={onKey}
          onChange={(e) => {
            const v = e.target.value;
            if (v.includes(",")) v.split(",").slice(0, -1).forEach(add);
            setDraft(v.includes(",") ? (v.split(",").pop() ?? "") : v);
          }}
        />
      </div>
      {name ? <input type="hidden" name={name} value={tags.join(",")} /> : null}
      <span className="bk-sr" role="status">
        {said}
      </span>
    </div>
  );
});
