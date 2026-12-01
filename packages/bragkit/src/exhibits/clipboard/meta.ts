import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "051",
  slug: "clipboard",
  name: "Clipboard",
  component: "Clipboard",
  category: "status",
  job: "Checklist",
  keywords: ["onboarding", "todo", "tasks", "checklist"],
  useFor: ["Onboarding checklists", "Setup steps", "Launch to-do lists", "Course outlines"],
  summary: "A checklist on a clipboard that you tick off with a pen.",
  object: "A sheet of paper under the clip of a clipboard, with boxes to tick.",
  moment: "Tick an item and a pen check draws itself in the box, then a line is drawn through the words.",
  how: "Pass the items with done set on the ones that are finished. Each is a real checkbox, so it works with a keyboard and a screen reader. onChange gets the whole list and the index that changed, ready to save. The count in the corner turns into All done at the end.",
  props: {
    title: { type: "string", default: "Getting started", description: "At the top of the sheet." },
    items: { type: "json", shape: "{ label: string; done?: boolean; note?: string }[]", description: "The items." },
    readOnly: { type: "boolean", default: false, description: "Show the list without letting visitors tick it." },
    tone: toneProp("plain", "the board"),
    onChange: { type: "function", shape: "(items: ClipboardItem[], index: number) => void", description: "Called after an item is ticked or unticked." },
    labels: labelsProp("Partial<ClipboardLabels>", { count: "{done} of {total} done", allDone: "All done" }),
  },
  example: {
    title: "Getting started",
    items: [
      { label: "Create your account", done: true },
      { label: "Add a profile photo", done: true },
      { label: "Connect your calendar", note: "Takes a minute" },
      { label: "Invite a teammate" },
    ],
  },
  live: false,
  client: true,
};
