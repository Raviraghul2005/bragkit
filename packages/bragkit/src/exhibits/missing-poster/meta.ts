import { labelsProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "049",
  slug: "missing-poster",
  name: "Missing Poster",
  component: "MissingPoster",
  category: "status",
  job: "404 page",
  keywords: ["not found", "error page", "404"],
  useFor: ["404 pages", "Moved or deleted pages", "Empty search results", "Expired links"],
  summary: "A 404 page as a poster with tear-off links.",
  object: "A paper poster taped to the wall, with a fringe of tear-off strips along the bottom.",
  moment: "Point at a strip and it bends forward off the poster; click it and it tears off and falls, then its link opens.",
  how: "Pass the address that was asked for and the links you want to offer. Each strip is a real link, so it works without JavaScript and opens in a new tab as usual; with JavaScript the strip tears off first. Extra strips repeat your links, like a real poster, and are skipped by keyboards and screen readers.",
  props: {
    title: { type: "string", default: "Page not found", description: "The big line." },
    message: { type: "string", default: "This page has moved or no longer exists.", description: "Under it." },
    path: { type: "string", placeholder: "/blog/old-post", description: "The address that was asked for." },
    links: { type: "json", shape: "{ label: string; href: string }[]", default: [{ label: "Home", href: "/" }], description: "The tear-off strips. Each one is a link." },
    strips: { type: "number", default: 6, min: 1, max: 10, step: 1, description: "How many strips at least." },
    level: { type: "number", default: 1, min: 1, max: 6, step: 1, description: "The title's heading level. Keep 1 on a 404 page." },
    onTear: { type: "function", shape: "(link: { label: string; href: string }) => void", description: "Called when a strip is torn off." },
    labels: labelsProp("Partial<MissingPosterLabels>", { caption: "Missing", address: "Address" }),
  },
  example: { level: 2, path: "/blog/2019/old-post", links: [{ label: "Home", href: "#" }, { label: "Search", href: "#" }, { label: "Contact", href: "#" }] },
  live: false,
  client: true,
};
