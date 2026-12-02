import { labelsProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "093",
  slug: "gift-tags",
  name: "Gift Tags",
  component: "GiftTags",
  category: "forms",
  job: "Tag input",
  keywords: ["tags", "chips", "multi select", "keywords"],
  useFor: ["Tag inputs", "Skills or interests on a profile", "Labels on a post or a task", "Email recipients"],
  summary: "A tag input as paper tags on a string.",
  object: "Manila gift tags with a ringed hole, each hanging by a loop from a string that runs along the field.",
  moment: "Type a word and press Enter: a new tag drops onto the string and swings back and forth until it settles, a little crooked like the others.",
  how: "A labelled text field: Enter or a comma adds a tag, Backspace in the empty field removes the last, and each tag has its own remove button. Duplicates are ignored and max limits the count. Adding and removing are announced. A hidden input sends the tags joined with commas under name. Pass value to control it; onChange gets the array. The ref reaches the text field.",
  props: {
    value: { type: "json", shape: "string[]", description: "The tags." },
    defaultValue: { type: "json", shape: "string[]", default: [], description: "The tags at the start." },
    max: { type: "number", min: 1, max: 50, step: 1, description: "The most tags allowed." },
    name: { type: "string", placeholder: "tags", description: "The field name in a form." },
    disabled: { type: "boolean", default: false, description: "Can't be changed." },
    onChange: { type: "function", shape: "(tags: string[]) => void", description: "Called with the tags after a change." },
    labels: labelsProp("Partial<GiftTagsLabels>", {
      label: "Tags",
      placeholder: "Add a tag",
      remove: "Remove {tag}",
      added: "Added {tag}",
      removed: "Removed {tag}",
    }),
  },
  example: { defaultValue: ["Design", "React", "Type"], labels: { label: "Skills" } },
  live: false,
  client: true,
};
