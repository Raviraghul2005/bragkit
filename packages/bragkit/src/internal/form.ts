import { useEffect, useRef, useState, type MutableRefObject, type Ref } from "react";

/**
 * Props every form control takes, so it works in a plain `<form>` and with form libraries.
 * The control's `ref` goes to its native element (an input or a button), so React Hook Form's
 * `register()` can focus it and read its value; `onChange` is called with the plain value,
 * which `register()` accepts as well as an event.
 */
export interface FieldProps {
  /** The field's name in a submitted form. */
  name?: string;
  /** Switched off: it cannot be changed and is skipped when the form is sent. */
  disabled?: boolean;
  /** The form will not send until this has a value. */
  required?: boolean;
  /** Called when the control loses focus. */
  onBlur?: () => void;
}

/**
 * A value that works both ways: pass `value` and the control follows it when it changes;
 * leave it out and the control keeps its own, starting from `defaultValue`.
 * Returns the current value and a setter that also calls `onChange` when the value really changes.
 */
export function useControlled<T>(
  value: T | undefined,
  defaultValue: T | undefined,
  fallback: T,
  onChange?: (next: T) => void,
): [T, (next: T) => void] {
  const [own, setOwn] = useState<T>(() => (value !== undefined ? value : defaultValue !== undefined ? defaultValue : fallback));
  const key = value === undefined ? undefined : JSON.stringify(value);
  useEffect(() => {
    if (value !== undefined) setOwn(value);
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  const current = useRef(own);
  current.current = own;
  const set = (next: T) => {
    if (JSON.stringify(next) === JSON.stringify(current.current)) return;
    current.current = next;
    setOwn(next);
    onChange?.(next);
  };
  return [own, set];
}

/** One ref from several: a forwarded ref and the component's own. */
export function mergeRefs<T>(...refs: Array<Ref<T> | undefined>): (node: T | null) => void {
  return (node) => {
    for (const ref of refs) {
      if (typeof ref === "function") ref(node);
      else if (ref) (ref as MutableRefObject<T | null>).current = node;
    }
  };
}
