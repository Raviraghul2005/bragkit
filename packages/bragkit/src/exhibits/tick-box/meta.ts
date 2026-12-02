import { type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "097",
  slug: "tick-box",
  name: "Tick Box",
  component: "TickBox",
  category: "controls",
  job: "Checkbox",
  keywords: ["checkbox", "tick", "agree", "opt in"],
  useFor: ['"I agree to the terms"', "Checkboxes in any form", "Opt-ins and preferences", "Lists of choices"],
  summary: "A checkbox as the box on a paper form, ticked with a pen.",
  object: "A printed box on a paper form, ticked in blue ink with a pen.",
  moment: "Tick it and a pen stroke flicks the tick in, a little bigger than the box, the way people really tick; untick it and the ink lifts away.",
  how: "A real checkbox, labelled by the words beside it (click them too), with an optional description linked to it. It works in a plain form (name, value, required) and with form libraries; the ref reaches the checkbox. Pass checked to control it or defaultChecked to start it; onChange gets true or false.",
  props: {
    label: { type: "string", default: "I agree to the terms", description: "The words beside the box, and its name." },
    description: { type: "string", placeholder: "You can change this later.", description: "A smaller line under the label." },
    checked: { type: "boolean", description: "Ticked. Leave it out to let it keep its own state." },
    defaultChecked: { type: "boolean", default: false, description: "Ticked at the start." },
    name: { type: "string", placeholder: "terms", description: "The field name in a form." },
    required: { type: "boolean", default: false, description: "The form will not send until it is ticked." },
    disabled: { type: "boolean", default: false, description: "Can't be ticked." },
    onChange: { type: "function", shape: "(checked: boolean) => void", description: "Called with the new state." },
  },
  example: { label: "Email me when it ships", description: "One email, no more.", defaultChecked: true },
  live: false,
  client: true,
};
