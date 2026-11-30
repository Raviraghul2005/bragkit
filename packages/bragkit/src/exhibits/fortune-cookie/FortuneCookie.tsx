"use client";

import { useEffect, useRef, useState } from "react";
import { root, safeHref, words, type BaseProps, type ToneProps } from "../../internal/base";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface FortuneCookieLabels {
  /** The banner's name for screen readers. */
  region: string;
  accept: string;
  decline: string;
  /** The link to your policy. */
  more: string;
  /** The fortune after accepting. */
  accepted: string;
  /** The fortune after declining. */
  declined: string;
}

const LABELS: FortuneCookieLabels = {
  region: "Cookie consent",
  accept: "Accept",
  decline: "Decline",
  more: "Read more",
  accepted: "Thank you. A sweet visit is ahead of you.",
  declined: "Only the cookies the site needs, then.",
};

export interface FortuneCookieProps extends BaseProps, ToneProps {
  /** The message. Default "We use cookies to see how the site is used." */
  message?: string;
  /** A link to your cookie policy. */
  policyHref?: string;
  /** Called at once with the visitor's choice. Save it here. */
  onChoice?: (accepted: boolean) => void;
  /** Called after the cookie has cracked and the fortune has been read, about two seconds later. Hide the banner here. */
  onDone?: () => void;
  /** How long the fortune shows before onDone, in ms. Default 2200. */
  readFor?: number;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<FortuneCookieLabels>;
}

/**
 * No. 067 · Fortune Cookie. A cookie consent card. Accept or decline: either way the cookie cracks
 * in two and a paper fortune unrolls from it, so both choices are equally easy and equally nice.
 *
 * ```tsx
 * {!consent && <FortuneCookie policyHref="/cookies" onChoice={saveConsent} onDone={() => setShown(false)} />}
 * ```
 */
export function FortuneCookie({
  message = "We use cookies to see how the site is used.",
  policyHref,
  onChoice,
  onDone,
  readFor = 2200,
  tone = "plain",
  labels,
  ...base
}: FortuneCookieProps) {
  const say = words(LABELS, labels);
  const [choice, setChoice] = useState<null | boolean>(null);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const href = safeHref(policyHref);

  const choose = (accepted: boolean) => {
    if (choice !== null) return;
    setChoice(accepted);
    onChoice?.(accepted);
    timer.current = window.setTimeout(() => onDone?.(), readFor);
  };

  return (
    <section {...root("fortune-cookie", { ...base, tone })} aria-label={say.region} data-cracked={choice === null ? undefined : ""}>
      <div className="bk-fc-cookie" aria-hidden="true">
        <svg className="bk-fc-half" data-side="left" viewBox="0 0 60 80">
          <path className="bk-fc-bake" d="M60 14C34 14 10 32 8 56c-1 7 5 11 11 7 11-7 25-15 41-17z" />
          <path className="bk-fc-toast" d="M8 56c-1 7 5 11 11 7 11-7 25-15 41-17" />
          <path className="bk-fc-edge" d="M57 16C36 17 15 32 11 52" />
          <path className="bk-fc-fold" d="M58 19c-6 9-6 18 0 26" />
        </svg>
        <svg className="bk-fc-half" data-side="right" viewBox="60 0 60 80">
          <path className="bk-fc-bake" d="M60 14c26 0 50 18 52 42 1 7-5 11-11 7-11-7-25-15-41-17z" />
          <path className="bk-fc-toast" d="M112 56c1 7-5 11-11 7-11-7-25-15-41-17" />
          <path className="bk-fc-edge" d="M63 16c21 1 42 16 46 36" />
          <path className="bk-fc-fold" d="M62 19c6 9 6 18 0 26" />
        </svg>
        <span className="bk-fc-slip">
          <span>{choice === false ? say.declined : say.accepted}</span>
          <small>7 · 14 · 23 · 38</small>
        </span>
      </div>
      <p className="bk-fc-message">
        {message}
        {href ? (
          <>
            {" "}
            <a href={href}>{say.more}</a>
          </>
        ) : null}
      </p>
      <div className="bk-fc-actions">
        <button type="button" className="bk-fc-decline" onClick={() => choose(false)} disabled={choice !== null}>
          {say.decline}
        </button>
        <button type="button" className="bk-fc-accept" onClick={() => choose(true)} disabled={choice !== null}>
          {say.accept}
        </button>
      </div>
      <span className="bk-sr" role="status">
        {choice === null ? "" : choice ? say.accepted : say.declined}
      </span>
    </section>
  );
}
