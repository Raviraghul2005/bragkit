"use client";

import { useEffect, useState } from "react";

const icon = {
  viewBox: "0 0 24 24",
  width: 20,
  height: 20,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

/**
 * Runs in <head> before the page paints, so the theme never waits for React:
 * - marks <html> with data-js, so CSS knows scripts run;
 * - picks the saved choice, or the system setting on a first visit;
 * - sets it on <html>, with the page colour inline, so the very first paint is already the right colour;
 * - handles clicks on the switch itself, so it works from the first moment, even while the page is still loading.
 * Kept as a string so it can go in a plain <script> tag.
 */
export const themeScript = `(function(){var d=document.documentElement;d.dataset.js="";function set(t){d.dataset.theme=t;d.style.colorScheme=t;d.style.backgroundColor=t==="dark"?"#09090b":"#ffffff"}try{var t=localStorage.getItem("bk-theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";set(t)}catch(e){}document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest("[data-theme-switch]");if(!b)return;var n=d.dataset.theme==="dark"?"light":"dark";set(n);try{localStorage.setItem("bk-theme",n)}catch(e){}})})()`;

/**
 * The light/dark switch in the nav. The script in <head> does the switching; this button only shows the
 * state. Both icons are in the markup and CSS shows the right one, so the icon is right before React loads.
 */
export function ThemeSwitch() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    const read = () => setDark(html.dataset.theme === "dark");
    read();
    const watch = new MutationObserver(read);
    watch.observe(html, { attributes: true, attributeFilter: ["data-theme"] });
    return () => watch.disconnect();
  }, []);

  return (
    <button type="button" className="nav-burger theme-switch" data-theme-switch="" aria-label="Dark mode" aria-pressed={dark}>
      <svg {...icon} className="ts-moon">
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
      </svg>
      <svg {...icon} className="ts-sun">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
      </svg>
    </button>
  );
}
