"use client";

import { forwardRef, useEffect, useRef, useState } from "react";
import { fill, root, words, type BaseProps, type ToneProps } from "../../internal/base";
import { prefersReducedMotion } from "../../internal/hooks";

/** The words it shows. Every one has an English default; pass your own to translate. */
export interface ServiceBellLabels {
  /** The button's name; `{count}` is filled in. */
  name: string;
  /** The button's name when there is nothing new. */
  none: string;
}

const LABELS: ServiceBellLabels = { name: "Notifications, {count} new", none: "Notifications" };

export interface ServiceBellProps extends BaseProps, ToneProps {
  /** How many new things there are. When it goes up, the bell rings by itself. Default 3. */
  count?: number;
  /** Shown as "99+" above this. Default 99. */
  max?: number;
  /** Called when the bell is pressed: open your notifications here. */
  onPress?: () => void;
  /** The words it shows, to translate them. Any key left out keeps its English default. */
  labels?: Partial<ServiceBellLabels>;
}

/**
 * No. 080 · Service Bell. A notification button as a hotel desk bell with a count tag. Press it and
 * it dings; when a new notification arrives (count goes up) it rings by itself and the tag flips to
 * the new number.
 *
 * ```tsx
 * <ServiceBell count={unread} onPress={openInbox} />
 * ```
 */
export const ServiceBell = forwardRef<HTMLButtonElement, ServiceBellProps>(function ServiceBell(
  { count = 3, max = 99, onPress, tone = "plain", labels, ...base },
  ref,
) {
  const say = words(LABELS, labels);
  const [rings, setRings] = useState(0);
  const last = useRef(count);
  const n = Number.isFinite(count) ? Math.max(0, Math.round(count)) : 0;
  const shown = n > max ? `${max}+` : String(n);

  const ring = () => {
    if (!prefersReducedMotion()) setRings((r) => r + 1);
  };
  useEffect(() => {
    if (n > last.current) ring();
    last.current = n;
  }, [n]);

  return (
    <div {...root("service-bell", { ...base, tone })} data-ringing={rings > 0 || undefined}>
      <button
        ref={ref}
        type="button"
        className="bk-sb-button"
        aria-label={n ? fill(say.name, { count: shown }) : say.none}
        onClick={() => {
          ring();
          onPress?.();
        }}
      >
        <span key={rings} className="bk-sb-bell" data-ring={rings > 0 || undefined} aria-hidden="true">
          <span className="bk-sb-plunger" />
          <span className="bk-sb-dome" />
          <span className="bk-sb-waves" />
        </span>
        <span className="bk-sb-base" aria-hidden="true" />
        {n > 0 ? (
          <span key={`c${shown}`} className="bk-sb-tag" aria-hidden="true">
            {shown}
          </span>
        ) : null}
      </button>
    </div>
  );
});
