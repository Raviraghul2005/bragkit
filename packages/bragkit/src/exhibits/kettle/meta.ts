import { toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "050",
  slug: "kettle",
  name: "Kettle",
  component: "Kettle",
  category: "status",
  useFor: ["Loading states", "Long uploads and exports", "Waiting for an AI answer", "Something brewing"],
  summary: "A loading state: a kettle on the stove.",
  object: "A stovetop kettle with a whistle cap on its spout, sitting on a gas ring.",
  moment: "While it works, wisps of steam rise from the spout one after another. When done turns true, the whistle cap flips up with one puff of steam, and the label says it is ready.",
  how: "Render it while something loads and set done when it has finished. It is a status region (aria-busy while working), so screen readers hear the label change. With reduced motion the steam stands still.",
  props: {
    done: { type: "boolean", default: false, description: "Finished: the whistle flips up once and the steam stops." },
    label: { type: "string", default: "Loading", description: "Said while loading." },
    doneLabel: { type: "string", default: "Ready", description: "Said when done." },
    tone: toneProp("plain", "the kettle (plain is steel)"),
  },
  example: { label: "Getting your files", doneLabel: "All set" },
  live: false,
  client: true,
};
