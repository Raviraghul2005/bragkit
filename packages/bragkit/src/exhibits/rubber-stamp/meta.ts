import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "064",
  slug: "rubber-stamp",
  name: "Rubber Stamp",
  component: "RubberStamp",
  category: "forms",
  job: "Copy button",
  keywords: ["copy", "clipboard", "copy to clipboard"],
  useFor: ["Copy an install command", "Copy a code snippet or an API key", "Copy a link or a referral code", "Any copy-to-clipboard button"],
  summary: 'A copy button that stamps "Copied" in ink.',
  object: "A wooden rubber stamp standing over a slip of paper with the text on it.",
  moment:
    'Press it: the stamp comes down on the paper with a little squash and lifts away, leaving "Copied" in uneven ink, a bit crooked. After a moment the paper is clean again.',
  how: 'One real button. It copies text with the Clipboard API, or the older way on pages that are not https, and calls onCopy with the text and whether it worked; if the browser refuses, it stamps "Not copied". The result is announced to screen readers. Set showText false to use the stamp beside your own text. The ref reaches the button.',
  props: {
    text: { type: "string", default: "npm i bragkit", description: "What to copy." },
    showText: { type: "boolean", default: true, description: "Show the text on the paper." },
    resetAfter: { type: "number", default: 2400, min: 0, max: 10000, step: 100, description: "How long the ink stays, in ms. 0 keeps it." },
    disabled: { type: "boolean", default: false, description: "Can't be pressed." },
    tone: toneProp("plain", "the ink"),
    onCopy: { type: "function", shape: "(text: string, copied: boolean) => void", description: "Called after a press." },
    labels: labelsProp("Partial<RubberStampLabels>", { copy: "Copy {text}", copied: "Copied", failed: "Not copied" }),
  },
  example: { text: "npm i bragkit" },
  live: false,
  client: true,
};
