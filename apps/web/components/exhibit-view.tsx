"use client";

import type { ComponentType } from "react";
import * as bragkit from "bragkit";
import { bySlug, demoProps, type Values } from "@/lib/exhibits";
import { ThemeLamp } from "./theme-lamp";

type Any = ComponentType<Record<string, unknown>>;
const noop = () => {};

/** Renders an exhibit from the registry by its slug, with its demo props unless told otherwise. */
export function ExhibitView({
  slug,
  props,
  scale,
  theme,
}: {
  slug: string;
  /** Replaces the example props. */
  props?: Values;
  /** Sets --bk-scale: 0.8 is smaller, 1.25 bigger. */
  scale?: number;
  theme?: "light" | "dark" | "auto";
}) {
  const meta = bySlug(slug);
  if (!meta) return null;
  const Exhibit = (bragkit as unknown as Record<string, Any>)[meta.component];
  if (!Exhibit) return null;
  // Callbacks cannot live in the registry. On the site they do nothing, which is enough to show
  // the parts that need them (the signing form in the Visitors' Book). Nothing is saved. Only event
  // callbacks (onSign, onChange) get one: a helper such as Receipt's format must stay unset.
  const handlers = Object.fromEntries(
    Object.entries(meta.props)
      .filter(([name, spec]) => spec.type === "function" && /^on[A-Z]/.test(name))
      .map(([name]) => [name, noop]),
  );
  const shown = props ?? demoProps(meta);
  const style = scale ? { ...(shown.style as object | undefined), "--bk-scale": scale } : (shown.style as object | undefined);
  if (slug === "pull-chain" && !("checked" in shown) && theme === undefined) return <ThemeLamp {...(shown as object)} style={style as never} />;
  return <Exhibit {...handlers} {...shown} style={style} theme={theme} />;
}
