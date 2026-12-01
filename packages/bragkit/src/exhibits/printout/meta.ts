import { toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "082",
  slug: "printout",
  name: "Printout",
  component: "Printout",
  category: "ai",
  job: "Streamed AI answer",
  keywords: ["ai answer", "response", "streaming", "chat"],
  useFor: ["AI answers that stream in", "Reports and summaries", "Logs and receipts of what an agent did", "Long text with a story to it"],
  summary: "An AI answer on dot-matrix paper.",
  object: "A sheet of continuous green-bar printer paper with tractor-feed holes down both edges and a perforated tear line.",
  moment:
    "While the answer streams in, a little print head chatters at the end of the text as each new word arrives. An answer that is already there prints in, paragraph by paragraph, left to right, when it comes into view.",
  how: "Pass the text so far as it streams, and streaming while it does; blank lines start paragraphs. It is an article named by label, marked busy while streaming, so screen readers wait for the whole answer. Plain text only: render your own markdown inside if you need it.",
  props: {
    label: { type: "string", default: "Answer", description: "Printed at the top, and the answer's name." },
    text: {
      type: "string",
      default:
        "Here is a short plan for your launch.\n\nWeek one: write the landing page and open the waitlist.\n\nWeek two: invite the first fifty people and ask each of them one question.",
      description: "The answer so far.",
    },
    streaming: { type: "boolean", default: false, description: "Still printing." },
    tone: toneProp("plain", "the ink"),
  },
  example: { label: "Answer" },
  live: false,
  client: true,
};
