import { fill, root, safeHref, words, type Variant, type BaseProps } from "../../internal/base";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface BoardingPassLabels {
  caption: string;
  passenger: string;
  date: string;
  boards: string;
  departs: string;
  gate: string;
  seat: string;
  cabin: string;
  /** For screen readers. `{from}` and `{to}` are filled in. */
  route: string;
}

const LABELS: BoardingPassLabels = {
  caption: "Boarding pass",
  passenger: "Passenger",
  date: "Date",
  boards: "Boards",
  departs: "Departs",
  gate: "Gate",
  seat: "Seat",
  cabin: "Class",
  route: "{from} to {to}",
};

/** What the stub prints: a barcode (the default), a QR code, or nothing. */
export type PassCode = "barcode" | "qr" | "none";

export interface BoardingPassProps extends BaseProps {
  /** The airline or operator, printed in the coloured band. Default: the words "Boarding pass". */
  airline?: string;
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
  /** When it leaves. */
  departs?: string;
  gate?: string;
  seat?: string;
  /** The class of travel: "Economy", "Business". */
  cabin?: string;
  /** What the stub prints: `barcode` (default), `qr` or `none`. It is a picture only, not a real code. */
  code?: PassCode;
  /** Makes the pass a link, for example to the booking. */
  href?: string;
  /** `full` (default): the whole pass. `compact`: the band and the route only, for a list of trips. */
  variant?: Variant;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<BoardingPassLabels>;
}

/** A picture of a QR code: the three corner squares and a pattern made from the pass's own details. Not a real code. */
function QrPicture({ seed }: { seed: string }) {
  const n = 21;
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  const corner = (x: number, y: number) => (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
  const cells: string[] = [];
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      if (corner(x, y)) continue;
      h = Math.imul(h ^ (x * 31 + y), 2654435761) >>> 0;
      if (h % 7 < 3) cells.push(`M${x} ${y}h1v1h-1z`);
    }
  const finder = (x: number, y: number) => `M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z`;
  return (
    <svg className="bk-bp-qr" viewBox={`0 0 ${n} ${n}`} aria-hidden="true" shapeRendering="crispEdges">
      <path fillRule="evenodd" d={`${finder(0, 0)}${finder(n - 7, 0)}${finder(0, n - 7)}${cells.join("")}`} />
    </svg>
  );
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
  airline,
  from = "LIS",
  fromCity = "Lisbon",
  to = "NRT",
  toCity = "Tokyo",
  flight = "BK 1027",
  passenger = "A. Traveller",
  date = "12 Apr",
  boards,
  departs,
  gate,
  seat = "14A",
  cabin,
  code = "barcode",
  href,
  variant = "full",
  labels,
  ...base
}: BoardingPassProps) {
  const say = words(LABELS, labels);
  const facts = [
    [say.passenger, passenger],
    [say.date, date],
    [say.departs, departs],
    [say.boards, boards],
    [say.gate, gate],
    [say.seat, seat],
    [say.cabin, cabin],
  ].filter((f): f is [string, string] => Boolean(f[1]));

  const pass = (
    <>
      <span className="bk-bp-band">
        <span className="bk-bp-caption">{airline || say.caption}</span>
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
      <span className="bk-bp-facts">
        {facts.map(([k, v], i) => (
          <span className="bk-bp-fact" key={`${i}-${k}`}>
            <small>{k}</small>
            <span className="bk-bp-value">{v}</span>
          </span>
        ))}
      </span>
      {code === "barcode" ? <span className="bk-bp-code" aria-hidden="true" /> : null}
      {code === "qr" ? <QrPicture seed={`${flight}${passenger}${seat}${date}`} /> : null}
    </>
  );

  return (
    <div {...root("boarding-pass", base)} data-variant={variant} data-code={code}>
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
