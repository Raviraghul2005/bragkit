"use client";

import { forwardRef, useEffect, useId, useRef, useState, type DragEvent } from "react";
import { fill, root, words, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";
import { mergeRefs, type FieldProps } from "../../internal/form";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface MailSlotLabels {
  /** Engraved on the flap (full finish). */
  plate: string;
  /** The main line of the drop area. */
  title: string;
  /** The part of the main line that opens the file picker. */
  choose: string;
  /** The limits line when you do not pass `hint`. {types} and {size} are filled in. */
  limits: string;
  /** The limits line when only one of the two is known. */
  limitsTypes: string;
  limitsSize: string;
  /** Up to {count} files. */
  limitsCount: string;
  /** Announced after files arrive; `{name}` and `{count}` are filled in. */
  delivered: string;
  /** A file over maxSize; `{size}` is the limit. */
  tooBig: string;
  /** A file of a type not in accept. */
  wrongType: string;
  /** Over maxFiles. `{count}` is the limit. */
  tooMany: string;
  /** The remove button on a file; `{name}` is filled in. */
  remove: string;
  /** A finished upload. */
  done: string;
}

const LABELS: MailSlotLabels = {
  plate: "Letters",
  title: "Drop files here, or",
  choose: "choose files",
  limits: "{types}, up to {size} each",
  limitsTypes: "{types}",
  limitsSize: "Up to {size} each",
  limitsCount: "Up to {count} files",
  delivered: "{count} added: {name}",
  tooBig: "Too large: the limit is {size}",
  wrongType: "This type of file is not accepted",
  tooMany: "Only {count} files can be added",
  remove: "Remove {name}",
  done: "Uploaded",
};

/** A file in the list. Pass `files` to show your own uploads (with progress); otherwise it lists the files chosen. */
export interface SlotFile {
  name: string;
  /** In bytes. */
  size?: number;
  /** 0 to 100 while uploading. */
  progress?: number;
  /** The upload failed: the reason, shown under the name. */
  error?: string;
  /** Finished uploading. */
  done?: boolean;
  /** The real file, when it came from this component. */
  file?: File;
}

export interface MailSlotProps extends BaseProps, ToneProps, FieldProps {
  /** File types, as for an input: "image/*,.pdf". Shown under the title. */
  accept?: string;
  /** Allow more than one file. Default `false`. */
  multiple?: boolean;
  /** Largest file in bytes. Larger files are listed with an error and not added. */
  maxSize?: number;
  /** Most files. Default 1, or 10 with `multiple`. */
  maxFiles?: number;
  /** The limits line under the title. Default: worked out from accept, maxSize and maxFiles. */
  hint?: string;
  /** Called with the new files that were accepted. Upload them here. */
  onFiles?: (files: File[]) => void;
  /** Called with every accepted file after any change (added or removed). */
  onChange?: (files: File[]) => void;
  /** Called when a file is removed from the list. */
  onRemove?: (file: SlotFile, index: number) => void;
  /** Your uploads, to show progress and errors. With it the list shows these instead of its own. */
  files?: SlotFile[];
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<MailSlotLabels>;
}

/** A file size in plain units: 240 KB, 3.1 MB. */
export function fileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1).replace(/\.0$/, "")} MB`;
}

/** The accept list in plain words: "image/*,.pdf" is "Images, PDF". */
export function typeWords(accept: string | undefined): string {
  if (!accept) return "";
  const names: Record<string, string> = { "image/*": "Images", "video/*": "Videos", "audio/*": "Audio", "text/*": "Text", "application/pdf": "PDF" };
  return accept
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean)
    .map((t) => names[t] ?? (t.startsWith(".") ? t.slice(1).toUpperCase() : (t.split("/")[1] ?? t).toUpperCase()))
    .filter((t, i, all) => all.indexOf(t) === i)
    .join(", ");
}

/** Whether a file matches an accept list (by extension, exact type, or "image/*"). */
export function accepts(file: { name: string; type?: string }, accept: string | undefined): boolean {
  if (!accept) return true;
  const name = file.name.toLowerCase();
  const type = (file.type ?? "").toLowerCase();
  return accept
    .split(",")
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean)
    .some((t) => (t.startsWith(".") ? name.endsWith(t) : t.endsWith("/*") ? type.startsWith(t.slice(0, -1)) : type === t));
}

function FileIcon() {
  return (
    <svg className="bk-ms-ficon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z" />
      <path d="M14 3v5h5" />
    </svg>
  );
}

/**
 * No. 074 · Mail Slot. A file upload: a drop area that says which files it takes and how big,
 * then a list of the files with their size, progress and a remove button, and an error for each
 * file turned away. The finish is a letterbox: when files arrive, the little flap in the drop area
 * swings in and a letter slides through. `finish="full"` is the front door with its brass slot.
 * Underneath is a real file input, kept in step with the list, so a plain form sends the files.
 *
 * ```tsx
 * <MailSlot accept="image/*,.pdf" maxSize={5_000_000} multiple onFiles={(files) => upload(files)} name="attachments" />
 * ```
 */
export const MailSlot = forwardRef<HTMLInputElement, MailSlotProps>(function MailSlot(
  { accept, multiple = false, maxSize, maxFiles, hint, onFiles, onChange, onRemove, files: given, name, disabled, required, onBlur, tone = "plain", labels, ...base },
  ref,
) {
  const say = words(LABELS, labels);
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const [letters, setLetters] = useState(0);
  const [own, setOwn] = useState<SlotFile[]>([]);
  const [turnedAway, setTurnedAway] = useState<SlotFile[]>([]);
  const [said, setSaid] = useState("");
  const most = Math.max(1, maxFiles ?? (multiple ? 10 : 1));
  const list = given ?? own;

  // Keep the real input's files the same as the list, so a plain form sends exactly these.
  useEffect(() => {
    if (given || !input.current || typeof DataTransfer === "undefined") return;
    try {
      const dt = new DataTransfer();
      for (const f of own) if (f.file) dt.items.add(f.file);
      input.current.files = dt.files;
    } catch {
      /* the files still reach onFiles and onChange */
    }
  }, [own, given]);

  const take = (incoming: FileList | File[] | null) => {
    const picked = Array.from(incoming ?? []);
    if (!picked.length || disabled) return;
    const ok: File[] = [];
    const away: SlotFile[] = [];
    const room = multiple ? most - own.length : 1;
    for (const f of picked) {
      if (!accepts(f, accept)) away.push({ name: f.name, size: f.size, error: say.wrongType });
      else if (maxSize && f.size > maxSize) away.push({ name: f.name, size: f.size, error: fill(say.tooBig, { size: fileSize(maxSize) }) });
      else if (ok.length >= room) away.push({ name: f.name, size: f.size, error: fill(say.tooMany, { count: most }) });
      else ok.push(f);
    }
    setTurnedAway(away);
    if (ok.length) {
      const next = multiple ? [...own, ...ok.map((file) => ({ name: file.name, size: file.size, file }))] : ok.slice(0, 1).map((file) => ({ name: file.name, size: file.size, file }));
      setOwn(next);
      setLetters((n) => n + 1);
      setSaid(fill(say.delivered, { name: ok.map((f) => f.name).join(", "), count: ok.length }));
      onFiles?.(ok);
      onChange?.(next.map((f) => f.file!).filter(Boolean));
    }
  };

  const remove = (i: number) => {
    const f = list[i];
    onRemove?.(f, i);
    if (!given) {
      const next = own.filter((_, k) => k !== i);
      setOwn(next);
      onChange?.(next.map((x) => x.file!).filter(Boolean));
    }
  };

  const drop = (e: DragEvent) => {
    e.preventDefault();
    setOver(false);
    take(e.dataTransfer.files);
  };

  const types = typeWords(accept);
  const size = maxSize ? fileSize(maxSize) : "";
  const limits =
    hint ??
    [types && size ? fill(say.limits, { types, size }) : types ? fill(say.limitsTypes, { types }) : size ? fill(say.limitsSize, { size }) : "", multiple && maxFiles ? fill(say.limitsCount, { count: most }) : ""]
      .filter(Boolean)
      .join(" · ");
  const rows = [...list.map((f, i) => ({ f, i, away: false })), ...turnedAway.map((f, i) => ({ f, i, away: true }))];

  return (
    <div {...root("mail-slot", { ...base, tone })} data-over={over || undefined} data-disabled={disabled || undefined}>
      <div
        className="bk-ms-zone"
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={drop}
      >
        <label className="bk-ms-door" htmlFor={`${id}-file`} aria-hidden="true">
          <span className="bk-ms-panel" />
          <span className="bk-ms-box">
            <span className="bk-ms-mouth" />
            <span key={`f${letters}`} className="bk-ms-flap" data-swing={letters > 0 || undefined}>
              {say.plate}
            </span>
            {letters > 0 ? <span key={letters} className="bk-ms-letter" /> : null}
          </span>
          <span className="bk-ms-knocker" />
        </label>
        <p className="bk-ms-title" id={`${id}-title`}>
          {say.title}{" "}
          <label htmlFor={`${id}-file`} className="bk-ms-choose">
            {say.choose}
          </label>
        </p>
        {limits ? (
          <p className="bk-ms-limits" id={`${id}-limits`}>
            {limits}
          </p>
        ) : null}
        <input
          ref={mergeRefs(ref, input)}
          id={`${id}-file`}
          className="bk-ms-input"
          type="file"
          name={name}
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          required={required && list.length === 0}
          aria-labelledby={`${id}-title`}
          aria-describedby={limits ? `${id}-limits` : undefined}
          onBlur={onBlur}
          onChange={(e) => {
            // Read the picked files now: the input is then set back to the list.
            take(Array.from(e.target.files ?? []));
          }}
        />
      </div>
      {rows.length ? (
        <ul className="bk-ms-files">
          {rows.map(({ f, i, away }) => {
            const error = away || f.error ? f.error : "";
            const p = typeof f.progress === "number" ? Math.max(0, Math.min(100, f.progress)) : undefined;
            return (
              <li key={`${away ? "x" : "f"}${i}-${f.name}`} className="bk-ms-file" data-error={error ? "" : undefined} data-done={f.done || undefined}>
                <FileIcon />
                <span className="bk-ms-fmain">
                  <span className="bk-ms-fname">{f.name}</span>
                  <span className="bk-ms-fmeta">
                    {[typeof f.size === "number" ? fileSize(f.size) : "", error || (f.done ? say.done : p !== undefined ? `${Math.round(p)}%` : "")].filter(Boolean).join(" · ")}
                  </span>
                  {p !== undefined && !f.done && !error ? (
                    <span className="bk-ms-bar" role="progressbar" aria-valuenow={Math.round(p)} aria-valuemin={0} aria-valuemax={100} aria-label={f.name}>
                      <span style={{ "--bk-ms-p": `${p}%` } as BragStyle} />
                    </span>
                  ) : null}
                </span>
                <button
                  type="button"
                  className="bk-ms-remove"
                  aria-label={fill(say.remove, { name: f.name })}
                  disabled={disabled}
                  onClick={() => (away ? setTurnedAway((t) => t.filter((_, k) => k !== i)) : remove(i))}
                >
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M4 4l8 8M12 4l-8 8" />
                  </svg>
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
      <p className="bk-sr" role="status">
        {said}
      </p>
    </div>
  );
});
