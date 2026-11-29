import { github } from "bragkit/logos";
import { Glint, Wordmark } from "../glint";
import { Torch } from "../torch";
import { site } from "@/lib/site";

type FootLink = { label: string; href: string; external?: boolean };

const columns: { title: string; links: FootLink[] }[] = [
  {
    title: "Components",
    links: [
      { label: "Shop and pay", href: "/components/shop" },
      { label: "Events and tickets", href: "/components/events" },
      { label: "Messages and feedback", href: "/components/messages" },
      { label: "Status and empty states", href: "/components/status" },
      { label: "Personal", href: "/components/personal" },
      { label: "All components", href: "/components" },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "Docs", href: "/docs" },
      { label: "GitHub", href: site.repo, external: true },
      { label: "Issues", href: site.issues, external: true },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "Guestbook", href: site.signBook, external: true },
      { label: "Sponsors", href: "/#patrons" },
      { label: "Suggest a component", href: site.suggestExhibit, external: true },
    ],
  },
];

function Arrow({ up = false }: { up?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={14}
      height={14}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {up ? <path d="M12 19V5M5 12l7-7 7 7" /> : <path d="M7 17 17 7M8 7h9v9" />}
    </svg>
  );
}

export function Footer() {
  return (
    <footer>
      <Torch>
        <div className="wrap">
          <div className="foot-top">
            <div className="foot-brand">
              <div className="foot-brand-top">
                <a href="#top" className="foot-logo" aria-label="bragkit, back to the top">
                  <Glint pose="pearl" size={44} sticker />
                  <Wordmark size={30} />
                </a>
                {/* On phones the stickers sit beside the logo instead of in a row of their own. */}
                <div className="stickers stickers-sm" aria-hidden="true">
                  <div style={{ transform: "rotate(6deg) translateY(-4px)" }}>
                    <Glint pose="headphones" size={44} sticker />
                  </div>
                  <div style={{ transform: "rotate(-4deg)" }}>
                    <Glint pose="shades" size={44} sticker />
                  </div>
                </div>
              </div>
              <p>React components that feel like real objects. Free and open source.</p>
              <div className="foot-actions">
                <a className="foot-icon" href={site.repo} aria-label="bragkit on GitHub">
                  <svg viewBox="0 0 24 24" width={20} height={20} fill="currentColor" aria-hidden="true">
                    <path d={github.path} />
                  </svg>
                </a>
                <a className="to-top" href="#top">
                  Back to top
                  <span className="to-top-chip">
                    <Arrow up />
                  </span>
                </a>
              </div>
              <p className="foot-fine">
                © 2026 {site.curator} · Code under the MIT licence
                <br />
                The name and Glint are not:{" "}
                <a href={`${site.repo}/blob/main/TRADEMARKS.md`}>trademarks</a>
              </p>
            </div>

            {columns.map((col) => (
              <nav key={col.title} className="foot-col" data-col={col.title.toLowerCase()} aria-label={col.title}>
                <span className="foot-label">{col.title}</span>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href}>
                        {l.external ? (
                          <>
                            {/* The arrow stays with the last word when the label wraps. */}
                            {l.label.split(" ").slice(0, -1).join(" ")}{" "}
                            <span className="nowrap">
                              {l.label.split(" ").slice(-1)[0]}
                              <Arrow />
                            </span>
                            <span className="sr-only"> (opens GitHub)</span>
                          </>
                        ) : (
                          l.label
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            {/* Glint in three poses, as stickers on the glow. Decoration only. */}
            <div className="foot-gift" aria-hidden="true">
              <div className="stickers">
                <div style={{ transform: "rotate(-9deg)" }}>
                  <Glint pose="pearl" size={64} sticker />
                </div>
                <div style={{ transform: "rotate(6deg) translateY(-6px)" }}>
                  <Glint pose="headphones" size={64} sticker />
                </div>
                <div style={{ transform: "rotate(-4deg)" }}>
                  <Glint pose="shades" size={64} sticker />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="wrap">
          <div className="giant-wrap" aria-hidden="true">
            <Wordmark className="giant" />
          </div>
        </div>
      </Torch>
    </footer>
  );
}
