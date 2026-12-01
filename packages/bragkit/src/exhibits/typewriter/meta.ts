import { toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "045",
  slug: "typewriter",
  name: "Typewriter",
  component: "Typewriter",
  category: "ai",
  job: "Typing text",
  keywords: ["typewriter effect", "animated text", "typing"],
  useFor: ["Answers from an AI assistant", "A welcome line on a landing page", "Status updates", "Quotes and letters"],
  summary: "Text that types itself out on a typewriter.",
  object: "A sheet of paper standing in a typewriter, over its black roller.",
  moment: "The text types out letter by letter. The paper slides along with each letter and feeds up a line at a time, with a short pause after each full stop.",
  how: "Pass the text. It types when it comes into view and again whenever the text changes, so you can hand it each new answer as it arrives. The whole text is there for screen readers from the start, and with reduced motion it simply shows. Set animate to false to show it finished.",
  props: {
    text: { type: "string", default: "Your order is on its way. It left the warehouse this morning and should reach you on Thursday.", description: "What gets typed. Line breaks are kept." },
    speed: { type: "number", default: 32, min: 4, max: 120, step: 1, description: "Letters per second." },
    animate: { type: "boolean", default: true, description: "Type it out when it comes into view." },
    tone: toneProp("plain", "the machine"),
    onComplete: { type: "function", shape: "() => void", description: "Called when the last letter is typed." },
  },
  example: { text: "Your order is on its way. It left the warehouse this morning and should reach you on Thursday." },
  live: false,
  client: true,
};
