import { Glint, Wordmark } from "../glint";
import { NavMenu } from "../nav-menu";
import { StarButton } from "../star-button";
import { ThemeSwitch } from "../theme-switch";
import { VisitorPill } from "../visitor-count";

export function Nav({ home = "" }: { home?: string }) {
  const links = [
    { label: "Components", href: "/components" },
    { label: "Build a page", href: "/build" },
    { label: "Theming", href: "/theming" },
    { label: "Install", href: `${home}#developers` },
    { label: "FAQ", href: `${home}#faq` },
    { label: "Docs", href: "/docs" },
  ];
  return (
    <div className="wrap nav-wrap">
      <header className="nav">
        <a href={home || "#top"} className="nav-home">
          <Glint pose="pearl" size={46} priority />
          <Wordmark size={25} />
        </a>
        <nav className="nav-links" aria-label="Main">
          {links.map((l) => (
            <a key={l.label} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="nav-end">
          <VisitorPill />
          <ThemeSwitch />
          <StarButton />
          <NavMenu links={links} />
        </div>
      </header>
    </div>
  );
}
