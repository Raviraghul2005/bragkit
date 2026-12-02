"use client";

import { forwardRef, useId, useState, type FormEvent } from "react";
import { root, safeHref, words, type BaseProps } from "../../internal/base";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface MailboxLabels {
  /** Over the form. */
  title: string;
  /** Under the title. */
  note: string;
  /** The email field's label. */
  email: string;
  placeholder: string;
  subscribe: string;
  /** While your onSubscribe runs. */
  sending: string;
  /** After it worked. */
  done: string;
  /** When your onSubscribe throws. */
  error: string;
  /** The link to your privacy policy, after the note. */
  privacy: string;
}

const LABELS: MailboxLabels = {
  title: "Get the newsletter",
  note: "One email a month. No spam.",
  email: "Email",
  placeholder: "you@example.com",
  subscribe: "Subscribe",
  sending: "Posting…",
  done: "You're on the list. The flag is up.",
  error: "That didn't go through. Please try again.",
  privacy: "Privacy policy",
};

export interface MailboxProps extends BaseProps {
  /** The title over the form. Default "Get the newsletter" (also `labels.title`). Pass "" for none. */
  title?: string;
  /** The line under the title: what you send and how often. Default "One email a month. No spam." */
  note?: string;
  /** Called with the email when the form is sent. Throw (or reject) to show the error line. */
  onSubscribe?: (email: string) => void | Promise<void>;
  /** Show it already subscribed: the flag up. */
  subscribed?: boolean;
  /** The email field's name. Default "email". */
  name?: string;
  /** Send the form to this address instead (a plain form post). */
  action?: string;
  disabled?: boolean;
  /** A link to your privacy policy, shown after the note. */
  privacyHref?: string;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<MailboxLabels>;
}

/**
 * No. 076 · Mailbox. A newsletter signup: an email field, one button, a line on what you send and
 * a link to your privacy policy, a success message and an error that keeps what was typed. The
 * object is a mailbox: subscribe and a letter slides in and the small mailbox by the title raises
 * its red flag.
 *
 * ```tsx
 * <Mailbox onSubscribe={(email) => api.subscribe(email)} />
 * ```
 */
export const Mailbox = forwardRef<HTMLInputElement, MailboxProps>(function Mailbox(
  { onSubscribe, subscribed = false, name = "email", action, disabled, privacyHref, title, note, labels, ...base },
  ref,
) {
  const say = { ...words(LABELS, labels), ...(title === undefined ? {} : { title }), ...(note === undefined ? {} : { note }) };
  const id = useId();
  const post = safeHref(action);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">(subscribed ? "done" : "idle");
  const [posted, setPosted] = useState(false);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    if (post) return;
    e.preventDefault();
    const email = String(new FormData(e.currentTarget).get(name) ?? "");
    setState("sending");
    try {
      await onSubscribe?.(email);
      setPosted(true);
      setState("done");
    } catch {
      setState("error");
    }
  };

  const up = state === "done";

  return (
    <div {...root("mailbox", base)} data-up={up || undefined} data-posted={posted || undefined}>
      <div className="bk-mx-scene" aria-hidden="true">
        {posted ? <span className="bk-mx-letter" /> : null}
        <span className="bk-mx-box">
          <span className="bk-mx-door" />
          <span className="bk-mx-flag">
            <span />
          </span>
        </span>
      </div>
      <div className="bk-mx-words">
        {say.title ? (
          <span className="bk-mx-title" id={`${id}-title`}>
            {say.title}
          </span>
        ) : null}
      </div>
      {up ? (
        <p className="bk-mx-done" role="status">
          {say.done}
        </p>
      ) : (
        <form className="bk-mx-form" action={post} method={post ? "post" : undefined} onSubmit={submit} aria-labelledby={say.title ? `${id}-title` : undefined} aria-label={say.title ? undefined : say.subscribe}>
          <label className="bk-sr" htmlFor={`${id}-email`}>
            {say.email}
          </label>
          <input
            ref={ref}
            id={`${id}-email`}
            className="bk-mx-input"
            type="email"
            name={name}
            required
            autoComplete="email"
            placeholder={say.placeholder}
            disabled={disabled || state === "sending"}
            aria-invalid={state === "error" || undefined}
            aria-describedby={`${id}-note${state === "error" ? ` ${id}-err` : ""}`}
          />
          <button type="submit" className="bk-mx-button" disabled={disabled || state === "sending"}>
            {state === "sending" ? say.sending : say.subscribe}
          </button>
          <p className="bk-mx-error" id={`${id}-err`} role="alert">
            {state === "error" ? say.error : ""}
          </p>
        </form>
      )}
      {say.note || privacyHref ? (
        <p className="bk-mx-note" id={`${id}-note`}>
          {say.note}
          {safeHref(privacyHref) ? (
            <>
              {say.note ? " " : ""}
              <a href={safeHref(privacyHref)}>{say.privacy}</a>
            </>
          ) : null}
        </p>
      ) : null}
    </div>
  );
});
