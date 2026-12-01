import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "085",
  slug: "wax-seal",
  name: "Wax Seal",
  component: "WaxSeal",
  category: "forms",
  job: "Like button",
  keywords: ["like", "favourite", "heart", "upvote"],
  useFor: ["Like and favourite buttons", "Saving a post or a product", "Upvotes", '"I agree" with a flourish'],
  summary: "A like button as a wax seal.",
  object: "A ring printed on paper, and a seal pressed into a puddle of red sealing wax with a heart in it.",
  moment:
    "Press it: the wax squashes out from under the seal and settles, with a heart pressed into the middle and a drip at the edge. Press again and the seal lifts away.",
  how: "A real toggle button (aria-pressed), named Like with the count. Pass pressed to control it or defaultPressed to start it; onChange gets true or false. count is the number for the state the page loaded with; the seal adds or takes one as it is pressed.",
  props: {
    pressed: { type: "boolean", description: "Liked. Leave it out to let it keep its own state." },
    defaultPressed: { type: "boolean", default: false, description: "Liked at the start." },
    count: { type: "number", min: 0, max: 100000, step: 1, description: "How many likes, beside the seal." },
    disabled: { type: "boolean", default: false, description: "Can't be pressed." },
    tone: toneProp("plain", "the wax"),
    onChange: { type: "function", shape: "(pressed: boolean) => void", description: "Called with the new state." },
    labels: labelsProp("Partial<WaxSealLabels>", { like: "Like" }),
  },
  example: { count: 128 },
  live: false,
  client: true,
};
