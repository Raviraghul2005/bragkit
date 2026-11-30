import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "091",
  slug: "telegraph",
  name: "Telegraph",
  component: "Telegraph",
  category: "ai",
  useFor: ["The message box of an AI chat", "Comment and reply boxes", "Support chat", "Quick notes to a team"],
  summary: "A chat input as a telegram form and a telegraph key.",
  object: "A buff telegram form with ruled lines, and a telegraph key: a black knob on a steel lever over a wooden base.",
  moment:
    "Press the key or Enter: the key taps down three times and the message goes out along the bottom of the form as a line of dots and dashes, which slides away.",
  how: "A real form with a labelled textarea and a submit button. Enter sends and Shift and Enter makes a new line (it waits while an input method is composing). onSend gets the trimmed message and the form clears; the key is off while the form is empty or disabled (set disabled while your AI answers). The ref reaches the textarea.",
  props: {
    value: { type: "string", placeholder: "", description: "The text in the form." },
    defaultValue: { type: "string", placeholder: "", description: "The text at the start." },
    maxLength: { type: "number", min: 1, max: 10000, step: 1, description: "Longest message." },
    name: { type: "string", placeholder: "message", description: "The field name in a form." },
    disabled: { type: "boolean", default: false, description: "Can't be typed in or sent." },
    tone: toneProp("plain", "the Morse line"),
    onChange: { type: "function", shape: "(value: string) => void", description: "Called after every change." },
    onSend: { type: "function", shape: "(message: string) => void", description: "Called with the message when it is sent." },
    labels: labelsProp("Partial<TelegraphLabels>", { label: "Message", placeholder: "Ask anything", send: "Send", sent: "Sent" }),
  },
  example: {},
  live: false,
  client: true,
};
