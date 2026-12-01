"use client";

import { useEffect, useRef, useState } from "react";
import { root, words, type BaseProps, type ToneProps } from "../../internal/base";
import { tiltToward, untilt } from "../../internal/hooks";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface BankCardLabels {
  /** The card's button. */
  turn: string;
  validThru: string;
  cardholder: string;
  security: string;
  /** Small print on the back. */
  back: string;
}

const LABELS: BankCardLabels = {
  turn: "Turn the card over",
  validThru: "Valid thru",
  cardholder: "Cardholder",
  security: "Security code",
  back: "This card is for display. Keep your real card details private.",
};

export interface BankCardProps extends BaseProps, ToneProps {
  /** The card number. Only the last four digits are shown, unless `masked` is false. Default "4821". */
  number?: string;
  /** Show every digit you pass. Default `true` (hide all but the last four). */
  masked?: boolean;
  name?: string;
  /** "08/29". */
  expiry?: string;
  /** Your own name for the card or the bank, top left. Default "Debit". */
  issuer?: string;
  /** Printed on the back's signature strip. Default "•••". While `masked` is true, digits show as dots. */
  cvv?: string;
  /** Shows the back. The card also turns itself over when pressed. */
  flipped?: boolean;
  /** Called with the side now showing when it is turned. */
  onFlip?: (back: boolean) => void;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<BankCardLabels>;
}

/** The number in groups of four, every digit but the last four as dots unless told otherwise. */
export function cardGroups(number: string, masked = true): string[] {
  const digits = number.replace(/\D/g, "");
  const full = digits.length >= 12 ? digits : digits.padStart(16, "•");
  const shown = masked ? full.slice(0, -4).replace(/./g, "•") + full.slice(-4) : full;
  return shown.match(/.{1,4}/g) ?? [];
}

/**
 * No. 035 · Bank Card. A payment card. It tilts toward the pointer with light moving across it,
 * and turns over when pressed.
 *
 * ```tsx
 * <BankCard number="4821" name="A. Customer" expiry="08/29" issuer="Your bank" />
 * ```
 */
export function BankCard({
  number = "4821",
  masked = true,
  name = "A. Customer",
  expiry = "08/29",
  issuer = "Debit",
  cvv = "•••",
  flipped = false,
  onFlip,
  tone = "plain",
  labels,
  ...base
}: BankCardProps) {
  const say = words(LABELS, labels);
  const [back, setBack] = useState(flipped);
  useEffect(() => setBack(flipped), [flipped]);
  const card = useRef<HTMLButtonElement>(null);
  const groups = cardGroups(number, masked);
  // A real security code never shows while the number is hidden.
  const code = masked ? cvv.replace(/\d/g, "•") : cvv;

  return (
    <div {...root("bank-card", { ...base, tone })} data-side={back ? "back" : "front"}>
      <button
        ref={card}
        type="button"
        className="bk-bc-card"
        aria-pressed={back}
        onPointerMove={(e) => e.pointerType === "mouse" && tiltToward(e.currentTarget, e, 9)}
        onPointerLeave={(e) => untilt(e.currentTarget)}
        onClick={() => {
          const next = !back;
          setBack(next);
          onFlip?.(next);
        }}
      >
        <span className="bk-bc-turn">
          <span className="bk-bc-face bk-bc-front" aria-hidden={back || undefined}>
            <span className="bk-bc-issuer">{issuer}</span>
            <span className="bk-bc-chip" />
            <svg className="bk-bc-wave" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8.5 8.5a5 5 0 0 1 0 7M12 6a8.5 8.5 0 0 1 0 12M15.5 3.5a12 12 0 0 1 0 17" />
            </svg>
            <span className="bk-bc-number">
              {groups.map((g, i) => (
                <span key={i}>{g}</span>
              ))}
            </span>
            <span className="bk-bc-row">
              <span className="bk-bc-field">
                <small>{say.cardholder}</small>
                <span className="bk-bc-value">{name}</span>
              </span>
              <span className="bk-bc-field bk-bc-exp">
                <small>{say.validThru}</small>
                <span className="bk-bc-value">{expiry}</span>
              </span>
            </span>
            <span className="bk-bc-sheen" />
          </span>
          <span className="bk-bc-face bk-bc-back" aria-hidden={!back || undefined}>
            <span className="bk-bc-stripe" />
            <span className="bk-bc-sign">
              <span className="bk-bc-sign-strip" />
              <span className="bk-bc-cvv">
                <small>{say.security}</small>
                {code}
              </span>
            </span>
            <span className="bk-bc-small">{say.back}</span>
            <span className="bk-bc-sheen" />
          </span>
        </span>
        <span className="bk-sr">{say.turn}</span>
      </button>
    </div>
  );
}
