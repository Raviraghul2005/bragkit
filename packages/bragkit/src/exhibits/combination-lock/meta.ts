import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "063",
  slug: "combination-lock",
  name: "Combination Lock",
  component: "CombinationLock",
  category: "forms",
  useFor: ["One-time codes and two-step sign-in", "Email confirmation codes", "PIN entry", "A secret door on a page or in a game"],
  summary: "A one-time code input on a lock with number rollers.",
  object: "A combination lock with a steel shackle and a row of cream number rollers set in its body.",
  moment:
    "Type or paste the code: each roller turns to its digit. When the last one is in, the shackle springs up and swings open, or the lock shakes if the code is wrong.",
  how: 'One real text input lies over the rollers, with inputmode numeric and autocomplete one-time-code, so phones offer the code from a text message and paste works. onComplete gets the code once every digit is in: check it on your server and pass status "open" or "wrong". For demos, code checks in the browser; never put a real secret there. The ref reaches the input.',
  props: {
    label: { type: "string", default: "Code", description: "The field's name for screen readers." },
    length: { type: "number", default: 6, min: 3, max: 8, step: 1, description: "How many digits." },
    value: { type: "string", placeholder: "4821", description: "The digits typed so far." },
    status: { type: "enum", options: ["locked", "open", "wrong"], description: "Set it after you check the code." },
    code: { type: "string", placeholder: "123456", description: "For demos: the right code, checked in the browser." },
    name: { type: "string", placeholder: "otp", description: "The field name in a form." },
    disabled: { type: "boolean", default: false, description: "Can't be typed in." },
    tone: toneProp("plain", "the body"),
    onChange: { type: "function", shape: "(value: string) => void", description: "Called with the digits after every change." },
    onComplete: { type: "function", shape: "(value: string) => void", description: "Called once every digit is in." },
    labels: labelsProp("Partial<CombinationLockLabels>", { open: "Unlocked", wrong: "Wrong code, try again" }),
  },
  example: { label: "Code", code: "123456" },
  live: false,
  client: true,
};
