import { fill, root, safeHref, words, type Variant, type BaseProps, type ToneProps } from "../../internal/base";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface BoardingPassLabels {
  caption: string;
  passenger: string;
  date: string;
  boards: string;
  gate: string;
  seat: string;
  /** For screen readers. `{from}` and `{to}` are filled in. */
  route: string;
}

const LABELS: BoardingPassLabels = {
  caption: "Boarding pass",
  passenger: "Passenger",
  date: "Date",
  boards: "Boards",
  gate: "Gate",
  seat: "Seat",
  route: "{from} to {to}",
};

export interface BoardingPassProps extends BaseProps, ToneProps {
  /** The airport code you leave from. Default "LIS". */
  from?: string;
  fromCity?: string;
  /** The airport code you fly to. Default "NRT". */
  to?: string;
  toCity?: string;
  /** The flight number, printed in the top band. */
  flight?: string;
  passenger?: string;
  date?: string;
  /** When boarding starts. */
  boards?: string;
  gate?: string;
  seat?: string;
  /** Makes the pass a link, for example to the booking. */
  href?: string;
  /** `full` (default): the whole pass. `compact`: the band and the route only, for a list of trips. */
  variant?: Variant;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<BoardingPassLabels>;
}

/**
 * No. 039 · Boarding Pass. A boarding pass with the route drawn as a dotted arc. Point at it and
 * a plane flies from one airport to the other.
 *
 * ```tsx
 * <BoardingPass from="LIS" fromCity="Lisbon" to="NRT" toCity="Tokyo" seat="14A" />
 * ```
 */
export function BoardingPass({
  from = "LIS",
  fromCity = "Lisbon",
  to = "NRT",
  toCity = "Tokyo",
  flight = "BK 1027",
  passenger = "A. Traveller",
  date = "12 Apr",
  boards,
  gate,
  seat = "14A",
  href,
  tone = "plain",
  variant = "full",
  labels,
  ...base
}: BoardingPassProps) {
  const say = words(LABELS, labels);
  const facts = [
    [say.passenger, passenger],
    [say.date, date],
    [say.boards, boards],
    [say.gate, gate],
    [say.seat, seat],
  ].filter((f): f is [string, string] => Boolean(f[1]));

  const pass = (
    <>
      <span className="bk-bp-band">
        <span className="bk-bp-caption">{say.caption}</span>
        {flight ? <span className="bk-bp-flight">{flight}</span> : null}
      </span>
      <span className="bk-bp-route">
        <span className="bk-bp-end">
          <b>{from}</b>
          {fromCity ? <small>{fromCity}</small> : null}
        </span>
        <span className="bk-bp-sky" aria-hidden="true">
          <span className="bk-bp-arc" />
          <span className="bk-bp-dot bk-bp-dot-a" />
          <span className="bk-bp-dot bk-bp-dot-b" />
          <span className="bk-bp-arm">
            <svg className="bk-bp-plane" viewBox="0 0 24 24">
              <path d="M21 12.2c0-.8-.6-1.2-1.4-1.2H15L10.6 4H8.4l2.3 7H6.4L4.8 9H3l1.1 3.2L3 15.4h1.8l1.6-2h4.3l-2.3 7h2.2l4.4-7h4.6c.8 0 1.4-.4 1.4-1.2Z" />
            </svg>
          </span>
        </span>
        <span className="bk-bp-end bk-bp-end-to">
          <b>{to}</b>
          {toCity ? <small>{toCity}</small> : null}
        </span>
        <span className="bk-sr">{fill(say.route, { from: fromCity || from, to: toCity || to })}</span>
      </span>
      <span className="bk-bp-facts" style={{ gridTemplateColumns: `repeat(${facts.length}, minmax(0, max-content))` }}>
        {facts.map(([k, v]) => (
          <span className="bk-bp-fact" key={k}>
            <small>{k}</small>
            <span className="bk-bp-value">{v}</span>
          </span>
        ))}
      </span>
      <span className="bk-bp-code" aria-hidden="true" />
    </>
  );

  return (
    <div {...root("boarding-pass", { ...base, tone })} data-variant={variant}>
      {href ? (
        <a className="bk-bp-pass" href={safeHref(href)}>
          {pass}
        </a>
      ) : (
        <div className="bk-bp-pass">{pass}</div>
      )}
    </div>
  );
}
