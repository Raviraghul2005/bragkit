import { root, safeHref, type BaseProps, type ToneProps } from "../../internal/base";

export interface EmptyBoxAction {
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface EmptyBoxProps extends BaseProps, ToneProps {
  /** Default "Nothing here yet". */
  title?: string;
  /** A line under it that says what to do. */
  note?: string;
  /** One button or link under the note. */
  action?: EmptyBoxAction;
  /** The title's heading level. Default 2. */
  level?: 1 | 2 | 3 | 4 | 5 | 6;
}

/**
 * No. 052 · Empty Box. An empty state: an open cardboard box. Point at it and the flaps lift and
 * settle.
 *
 * ```tsx
 * <EmptyBox title="No orders yet" note="Your orders will show here." action={{ label: "Start shopping", href: "/shop" }} />
 * ```
 */
export function EmptyBox({ title = "Nothing here yet", note, action, level = 2, tone = "plain", ...base }: EmptyBoxProps) {
  const Heading = `h${level}` as "h2";
  return (
    <div {...root("empty-box", { ...base, tone })}>
      <svg className="bk-eb-box" viewBox="0 0 140 112" aria-hidden="true">
        <ellipse className="bk-eb-shadow" cx="70" cy="104" rx="50" ry="5" />
        <g className="bk-eb-flap bk-eb-back">
          <path d="M40 38h60l-4-24H44Z" />
        </g>
        <path className="bk-eb-inside" d="M40 38h60l10 14H30Z" />
        <path className="bk-eb-inside-deep" d="M34 47h72l4 5H30Z" />
        <g className="bk-eb-flap bk-eb-left">
          <path d="M30 52l10-14-22-6-10 14Z" />
        </g>
        <g className="bk-eb-flap bk-eb-right">
          <path d="M110 52l-10-14 22-6 10 14Z" />
        </g>
        <path className="bk-eb-front" d="M30 52h80v48H30Z" />
        <path className="bk-eb-tape" d="M62 52h16v48H62Z" />
        <g className="bk-eb-flap bk-eb-lip">
          <path d="M30 52h80l3 10H27Z" />
        </g>
      </svg>
      <Heading className="bk-eb-title">{title}</Heading>
      {note ? <p className="bk-eb-note">{note}</p> : null}
      {action ? (
        action.href ? (
          <a className="bk-eb-action" href={safeHref(action.href)} onClick={action.onClick}>
            {action.label}
          </a>
        ) : (
          <button type="button" className="bk-eb-action" onClick={action.onClick}>
            {action.label}
          </button>
        )
      ) : null}
    </div>
  );
}
