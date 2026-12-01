import { toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "070",
  slug: "light-switch",
  name: "Light Switch",
  component: "LightSwitch",
  category: "controls",
  job: "Switch",
  keywords: ["toggle", "switch", "on off", "setting"],
  useFor: ["Settings toggles", "Turning a feature on or off", "Notification preferences", "Smart-home controls"],
  summary: "A toggle switch on a wall plate, with a small lamp.",
  object: "An off-white wall plate with two screws and a rocker switch with a little indicator lamp in it.",
  moment: "Click it: the rocker snaps over with a small overshoot, as if it had weight, and the lamp in it glows when it is on.",
  how: "A real checkbox with the switch role covers the plate, labelled by the text beside it, so clicking the words works too; Space and Enter switch it. A form sends value under name when it is on. Pass checked to control it or defaultChecked to start it; onChange gets true or false. The ref reaches the checkbox.",
  props: {
    label: { type: "string", default: "Notifications", description: "The text beside it, and its name." },
    description: { type: "string", placeholder: "Email me when someone replies", description: "A smaller line under the label." },
    checked: { type: "boolean", description: "On. Leave it out to let it keep its own state." },
    defaultChecked: { type: "boolean", default: false, description: "On at the start." },
    name: { type: "string", placeholder: "notifications", description: "The field name in a form." },
    disabled: { type: "boolean", default: false, description: "Can't be switched." },
    tone: toneProp("plain", "the lamp"),
    onChange: { type: "function", shape: "(on: boolean) => void", description: "Called with the new state." },
  },
  example: { label: "Email notifications", description: "When someone replies to you", defaultChecked: true },
  live: false,
  client: true,
};
