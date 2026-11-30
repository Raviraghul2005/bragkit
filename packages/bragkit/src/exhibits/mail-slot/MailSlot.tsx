"use client";

import { forwardRef, useId, useRef, useState, type DragEvent } from "react";
import { fill, root, words, type BaseProps, type ToneProps } from "../../internal/base";
import { mergeRefs, type FieldProps } from "../../internal/form";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface MailSlotLabels {
  /** Engraved on the flap. */
  plate: string;
  /** Under the door. */
  hint: string;
  /** The link-like part of the hint that opens the file picker. */
  choose: string;
  /** After a drop; `{name}` and `{count}` are filled in. */
  delivered: string;
  /** When a file is larger than maxSize; `{name}` is filled in. */
  tooBig: string;
}

const LABELS: MailSlotLabels = {
  plate: "Letters",
  hint: "Drop a file through the slot, or",
  choose: "choose one",
  delivered: "Delivered: {name}",
  tooBig: "{name} is too large.",
};

export interface MailSlotProps extends BaseProps, ToneProps, FieldProps {
  /** File types, as for an input: "image/*,.pdf". */
  accept?: string;
  /** Allow more than one file. Default `false`. */
  multiple?: boolean;
  /** Largest file in bytes. Larger files are turned away with a message. */
  maxSize?: number;
  /** Called with the files that came through. Upload them here. */
  onFiles?: (files: File[]) => void;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<MailSlotLabels>;
}

/** A file size in plain units: 240 KB, 3.1 MB. */
export function fileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

/**
 * No. 074 · Mail Slot. A file upload as the letterbox in a front door. Drop a file on the door (or
 * choose one): the flap swings in and the letter, with the file's name on it, slides through.
 * Underneath is a real file input, so it works in a plain form and with form libraries.
 *
 * ```tsx
 * <MailSlot accept="image/*,.pdf" maxSize={5_000_000} onFiles={(files) => upload(files)} name="attachment" />
 * ```
 */
export const MailSlot = forwardRef<HTMLInputElement, MailSlotProps>(function MailSlot(
  { accept, multiple = false, maxSize, onFiles, name, disabled, required, onBlur, tone = "plain", labels, ...base },
  ref,
) {
  const say = words(LABELS, labels);
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const [letters, setLetters] = useState(0);
  const [last, setLast] = useState<{ name: string; size: number } | null>(null);
  const [error, setError] = useState("");

  const take = (list: FileList | null) => {
    const files = Array.from(list ?? []);
    if (!files.length) return;
    const big = maxSize ? files.find((f) => f.size > maxSize) : undefined;
    if (big) {
      setError(fill(say.tooBig, { name: big.name }));
      return;
    }
    setError("");
    setLast({ name: files.length > 1 ? `${files.length} files` : files[0].name, size: files.reduce((s, f) => s + f.size, 0) });
    setLetters((n) => n + 1);
    onFiles?.(files);
  };

  const drop = (e: DragEvent) => {
    e.preventDefault();
    setOver(false);
    if (disabled) return;
    const files = e.dataTransfer.files;
    // Put the dropped files in the real input too, so a plain form sends them.
    try {
      if (input.current && files.length) input.current.files = files;
    } catch {
      /* older browsers: the files still reach onFiles */
    }
    take(files);
  };

  return (
    <div
      {...root("mail-slot", { ...base, tone })}
      data-over={over || undefined}
      data-disabled={disabled || undefined}
      onDragOver={(e) => {
        e.preventDefault();
        if (!disabled) setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={drop}
    >
      <label className="bk-ms-door" htmlFor={`${id}-file`}>
        <span className="bk-ms-panel" aria-hidden="true" />
        <span className="bk-ms-box" aria-hidden="true">
          <span className="bk-ms-mouth" />
          <span key={`f${letters}`} className="bk-ms-flap" data-swing={letters > 0 || undefined}>
            {say.plate}
          </span>
          {letters > 0 && last ? (
            <span key={letters} className="bk-ms-letter">
              <span>{last.name}</span>
            </span>
          ) : null}
        </span>
        <span className="bk-ms-knocker" aria-hidden="true" />
      </label>
      <p className="bk-ms-hint">
        {say.hint}{" "}
        <label htmlFor={`${id}-file`} className="bk-ms-choose">
          {say.choose}
        </label>
      </p>
      <input
        ref={mergeRefs(ref, input)}
        id={`${id}-file`}
        className="bk-ms-input"
        type="file"
        name={name}
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        required={required}
        onBlur={onBlur}
        onChange={(e) => take(e.target.files)}
      />
      <p className="bk-ms-status" role="status">
        {error || (last ? `${fill(say.delivered, { name: last.name, count: letters })} · ${fileSize(last.size)}` : "")}
      </p>
    </div>
  );
});
