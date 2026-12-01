"use client";

import { useEffect, useId, useRef, useState } from "react";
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
  /** Opens the choices by purpose. */
  settings: string;
  /** Saves the choices by purpose. */
  save: string;
  /** The fortune after saving choices. */
  saved: string;
  /** After a purpose the visitor cannot turn off. */
  always: string;
}

const LABELS: FortuneCookieLabels = {
  region: "Cookie consent",
  accept: "Accept",
  decline: "Decline",
  more: "Read more",
  accepted: "Thank you. A sweet visit is ahead of you.",
  declined: "Only the cookies the site needs, then.",
  settings: "Settings",
  save: "Save choices",
  saved: "Your choices are saved.",
  always: "Always on",
};

/** One kind of cookie the visitor can allow or not. */
export interface CookieCategory {
  id: string;
  label: string;
  description?: string;
  /** Needed for the site to work: always on, cannot be turned off. */
  required?: boolean;
}

const CATEGORIES: CookieCategory[] = [
  { id: "necessary", label: "Necessary", description: "Sign-in, your basket and this choice.", required: true },
  { id: "analytics", label: "Analytics", description: "How the site is used, so we can improve it." },
  { id: "marketing", label: "Marketing", description: "Ads that match what you looked at." },
];

/** The saved choice: which purposes were allowed, and when. */
export interface CookieConsent {
  accepted: boolean;
  choices: Record<string, boolean>;
  at: string;
}

/** The choice saved in the browser under `key`, or null. Read it before showing the banner, or anywhere you load scripts. */
export function readConsent(key = "bk-consent"): CookieConsent | null {
  try {
    const raw = typeof localStorage === "undefined" ? null : localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as CookieConsent) : null;
  } catch {
    return null;
  }
}

export interface FortuneCookieProps extends BaseProps, ToneProps {
  /** The message. Default "We use cookies to see how the site is used." */
  message?: string;
  /** A link to your cookie policy. */
  policyHref?: string;
  /** The purposes shown under Settings. Default: necessary (always on), analytics, marketing. Pass [] to hide Settings. */
  categories?: CookieCategory[];
  /** Called at once with the visitor's choice and the purposes allowed. Save it, and load scripts, here. */
  onChoice?: (accepted: boolean, choices: Record<string, boolean>) => void;
  /** Called after the cookie has cracked and the fortune has been read, about two seconds later. Hide the banner here. */
  onDone?: () => void;
  /** How long the fortune shows before onDone, in ms. Default 2200. */
  readFor?: number;
  /** Save the choice in the browser under this key, and show nothing next time. Default "bk-consent"; false to keep nothing. */
  remember?: string | false;
  /** inline (default), a bar along the bottom of the window, or a card in a bottom corner. */
  position?: "inline" | "bottom" | "bottom-left" | "bottom-right";
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<FortuneCookieLabels>;
}

/**
 * No. 067 · Fortune Cookie. A cookie banner: a short message and a link to your policy, Accept and
 * Decline (the same size, equally easy), and Settings with a switch for each purpose. The choice is
 * remembered. The finish is a fortune cookie: whatever is chosen, the cookie cracks in two and a
 * paper fortune comes out. `finish="full"` makes the cookie the centrepiece of a card.
 *
 * ```tsx
 * <FortuneCookie policyHref="/cookies" position="bottom-left" onChoice={(ok, choices) => loadScripts(choices)} />
 * ```
 */
export function FortuneCookie({
  message = "We use cookies to see how the site is used.",
  policyHref,
  categories = CATEGORIES,
  onChoice,
  onDone,
  readFor = 2200,
  remember = "bk-consent",
  position = "inline",
  tone = "plain",
  labels,
  ...base
}: FortuneCookieProps) {
  const say = words(LABELS, labels);
  const id = useId();
  const [choice, setChoice] = useState<null | boolean>(null);
  const [saved, setSaved] = useState(false);
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  const [picked, setPicked] = useState<Record<string, boolean>>(() => Object.fromEntries(categories.map((c) => [c.id, Boolean(c.required)])));
  const timer = useRef(0);
  const href = safeHref(policyHref);

  // A choice made on an earlier visit: show nothing (decided after loading, so the server and the first paint agree).
  useEffect(() => {
    if (remember && readConsent(remember)) setDone(true);
    return () => window.clearTimeout(timer.current);
  }, [remember]);

  const choose = (accepted: boolean, custom?: Record<string, boolean>) => {
    if (choice !== null) return;
    const choices = custom ?? Object.fromEntries(categories.map((c) => [c.id, accepted || Boolean(c.required)]));
    setChoice(accepted);
    setSaved(Boolean(custom));
    setOpen(false);
    onChoice?.(accepted, choices);
    if (remember) {
      try {
        localStorage.setItem(remember, JSON.stringify({ accepted, choices, at: new Date().toISOString() } satisfies CookieConsent));
      } catch {
        /* private mode: the choice still reaches onChoice */
      }
    }
    timer.current = window.setTimeout(() => {
      onDone?.();
      if (remember) setDone(true);
    }, readFor);
  };

  if (done) return null;
  const fortune = saved ? say.saved : choice === false ? say.declined : say.accepted;

  return (
    <section
      {...root("fortune-cookie", { ...base, tone })}
      aria-label={say.region}
      data-cracked={choice === null ? undefined : ""}
      data-position={position === "inline" ? undefined : position}
      data-open={open || undefined}
    >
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
          <span>{fortune}</span>
          <small>7 · 14 · 23 · 38</small>
        </span>
      </div>
      <div className="bk-fc-body">
        <p className="bk-fc-message">
          <span className="bk-fc-words">{message}</span>
          {href ? (
            <>
              {" "}
              <a href={href}>{say.more}</a>
            </>
          ) : null}
          <span className="bk-fc-fortune" aria-hidden="true">
            {choice === null ? "" : fortune}
          </span>
        </p>
        {open ? (
          <fieldset className="bk-fc-settings" id={`${id}-set`}>
            <legend className="bk-sr">{say.settings}</legend>
            {categories.map((c) => (
              <label key={c.id} className="bk-fc-cat">
                <input
                  type="checkbox"
                  role="switch"
                  checked={Boolean(picked[c.id])}
                  disabled={c.required}
                  onChange={(e) => setPicked((p) => ({ ...p, [c.id]: e.target.checked }))}
                />
                <span className="bk-fc-switch" aria-hidden="true" />
                <span className="bk-fc-cat-text">
                  <b>{c.label}</b>
                  {c.required ? <small>{say.always}</small> : null}
                  {c.description ? <span>{c.description}</span> : null}
                </span>
              </label>
            ))}
          </fieldset>
        ) : null}
        <div className="bk-fc-actions">
          <button type="button" className="bk-fc-decline" onClick={() => choose(false)} disabled={choice !== null}>
            {say.decline}
          </button>
          {open ? (
            <button type="button" className="bk-fc-accept" onClick={() => choose(Object.values(picked).every(Boolean), picked)} disabled={choice !== null}>
              {say.save}
            </button>
          ) : (
            <button type="button" className="bk-fc-accept" onClick={() => choose(true)} disabled={choice !== null}>
              {say.accept}
            </button>
          )}
          {categories.length && !open ? (
            <button type="button" className="bk-fc-more" aria-expanded={false} aria-controls={`${id}-set`} onClick={() => setOpen(true)} disabled={choice !== null}>
              {say.settings}
            </button>
          ) : null}
        </div>
      </div>
      <span className="bk-sr" role="status">
        {choice === null ? "" : fortune}
      </span>
    </section>
  );
}
