"use client";

import { forwardRef, useEffect, useId, useState, type FormEvent } from "react";
import { fill, fit, root, safeHref, words, type BaseProps, type BragStyle, type ToneProps } from "../../internal/base";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface TakeANumberLabels {
  /** On the machine. */
  sign: string;
  /** The email field's label. */
  email: string;
  placeholder: string;
  /** The button. */
  join: string;
  /** The button while waiting for your server. */
  joining: string;
  /** Above the number on the ticket. */
  ticket: string;
  /** Under the ticket; `{number}` is filled in. */
  done: string;
  /** When your onJoin throws. */
  error: string;
}

const LABELS: TakeANumberLabels = {
  sign: "Take a number",
  email: "Email",
  placeholder: "you@example.com",
  join: "Join the waitlist",
  joining: "Printing your ticket…",
  ticket: "Your number",
  done: "You're number {number} in line. We'll email you.",
  error: "That didn't work. Please try again.",
};

export interface TakeANumberProps extends BaseProps, ToneProps {
  /**
   * Called with the email when the form is sent. Return the visitor's place in line (or a promise
   * of it) and the ticket shows that number. Throw to show the error line.
   */
  onJoin?: (email: string) => number | void | Promise<number | void>;
  /** The number to print when onJoin returns none, such as your current count plus one. Default 1. */
  next?: number;
  /** Show a ticket already taken, with this number (for a visitor who joined before). */
  ticket?: number;
  /** The email field's name in the form. Default "email". */
  name?: string;
  /** Send the form to this address instead of handling it in the page (a plain HTML form post). */
  action?: string;
  /** How numbers are written. Default "en-US". */
  locale?: string;
  disabled?: boolean;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<TakeANumberLabels>;
}

/**
 * No. 065 · Take a Number. A waitlist signup on a deli ticket machine. Send your email and a
 * numbered ticket pops out of the slot with your place in line.
 *
 * ```tsx
 * <TakeANumber onJoin={async (email) => (await api.join(email)).position} />
 * ```
 */
export const TakeANumber = forwardRef<HTMLInputElement, TakeANumberProps>(function TakeANumber(
  { onJoin, next = 1, ticket, name = "email", action, locale = "en-US", disabled, tone = "plain", labels, ...base },
  ref,
) {
  const say = words(LABELS, labels);
  const id = useId();
  const post = safeHref(action);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">(ticket ? "done" : "idle");
  const [number, setNumber] = useState<number | undefined>(ticket);
  const [fresh, setFresh] = useState(false);
  useEffect(() => {
    if (ticket) {
      setNumber(ticket);
      setState("done");
    }
  }, [ticket]);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    if (post) return; // a plain form post: let the browser send it
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get(name) ?? "");
    setState("sending");
    try {
      const got = await onJoin?.(email);
      setNumber(typeof got === "number" && Number.isFinite(got) ? got : next);
      setFresh(true);
      setState("done");
    } catch {
      setState("error");
    }
  };

  const shown = number === undefined ? "" : number.toLocaleString(locale);

  return (
    <div {...root("take-a-number", { ...base, tone })} data-state={state}>
      <div className="bk-tn-machine" aria-hidden="true">
        <span className="bk-tn-dome">
          <span className="bk-tn-sign">{say.sign}</span>
          <span className="bk-tn-slot" />
        </span>
        <span className="bk-tn-tongue" />
        {state === "done" ? (
          <span className="bk-tn-ticket" data-fresh={fresh || undefined} style={{ "--bk-tn-fit": fit(shown, 4) } as BragStyle}>
            <small>{say.ticket}</small>
            <b>{shown}</b>
          </span>
        ) : null}
      </div>
      {state === "done" ? (
        <p className="bk-tn-done" role="status">
          {fill(say.done, { number: shown })}
        </p>
      ) : (
        <form className="bk-tn-form" action={post} method={post ? "post" : undefined} onSubmit={submit}>
          <label className="bk-sr" htmlFor={`${id}-email`}>
            {say.email}
          </label>
          <input
            ref={ref}
            id={`${id}-email`}
            className="bk-tn-input"
            type="email"
            name={name}
            required
            autoComplete="email"
            placeholder={say.placeholder}
            disabled={disabled || state === "sending"}
          />
          <button className="bk-tn-button" type="submit" disabled={disabled || state === "sending"}>
            {state === "sending" ? say.joining : say.join}
          </button>
          <p className="bk-tn-error" role="alert">
            {state === "error" ? say.error : ""}
          </p>
        </form>
      )}
    </div>
  );
});
