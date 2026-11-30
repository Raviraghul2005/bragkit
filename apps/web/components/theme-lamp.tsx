"use client";

import { useEffect, useState, type ComponentProps } from "react";
import { PullChain } from "bragkit";

/** Switches the site theme the same way the script in <head> does, and remembers it. */
export function applyTheme(theme: "light" | "dark") {
  const html = document.documentElement;
  html.dataset.theme = theme;
  html.style.colorScheme = theme;
  html.style.backgroundColor = theme === "dark" ? "#09090b" : "#ffffff";
  try {
    localStorage.setItem("bk-theme", theme);
  } catch {}
}

/**
 * The Pull Chain wired to the site's own light and dark: pull it and the whole page goes dark.
 * It follows the nav's switch too, because both read and write data-theme on <html>.
 */
export function ThemeLamp(props: Omit<ComponentProps<typeof PullChain>, "checked" | "onChange">) {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const html = document.documentElement;
    const read = () => setDark(html.dataset.theme === "dark");
    read();
    const watch = new MutationObserver(read);
    watch.observe(html, { attributes: true, attributeFilter: ["data-theme"] });
    return () => watch.disconnect();
  }, []);
  return <PullChain label="Light (switches dark mode)" {...props} checked={!dark} onChange={(on) => applyTheme(on ? "light" : "dark")} />;
}
