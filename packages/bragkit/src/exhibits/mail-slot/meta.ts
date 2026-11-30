import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "074",
  slug: "mail-slot",
  name: "Mail Slot",
  component: "MailSlot",
  category: "forms",
  useFor: ["File and image uploads", "Attaching a document to a form", "Sending a CV or a portfolio", "Drag and drop areas"],
  summary: "A file upload as the letterbox in a front door.",
  object: "A painted front door with a chrome letterbox and a hinged flap marked Letters.",
  moment:
    "Drag a file over the door and the flap lifts a little; drop it (or choose one) and a letter with the file's name slides through the slot as the flap swings in and claps shut.",
  how: "A real file input sits behind the door: clicking the door or the words opens the file picker, and dropped files are put into the input too, so a plain form sends them under name. onFiles gets the files to upload. accept, multiple and required work as on any input; maxSize turns away files that are too large with a message. The result is announced. The ref reaches the input.",
  props: {
    accept: { type: "string", placeholder: "image/*,.pdf", description: "The file types allowed." },
    multiple: { type: "boolean", default: false, description: "Allow more than one file." },
    maxSize: { type: "number", min: 0, max: 100000000, step: 100000, description: "Largest file, in bytes." },
    name: { type: "string", placeholder: "attachment", description: "The field name in a form." },
    disabled: { type: "boolean", default: false, description: "Can't take files." },
    tone: toneProp("plain", "the door"),
    onFiles: { type: "function", shape: "(files: File[]) => void", description: "Called with the files that came through." },
    labels: labelsProp("Partial<MailSlotLabels>", {
      plate: "Letters",
      hint: "Drop a file through the slot, or",
      choose: "choose one",
      delivered: "Delivered: {name}",
      tooBig: "{name} is too large.",
    }),
  },
  example: { accept: "image/*,.pdf" },
  live: false,
  client: true,
};
