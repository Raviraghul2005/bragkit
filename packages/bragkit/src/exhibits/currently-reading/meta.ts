import { labelsProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "007",
  slug: "currently-reading",
  name: "Currently Reading",
  component: "CurrentlyReading",
  category: "personal",
  job: "Currently reading",
  keywords: ["books", "book", "portfolio"],
  useFor: ["Personal sites", "Book clubs", "Reading blogs"],
  summary: "The book you are reading, and how far in you are.",
  object: "A cloth-bound book standing on a shelf, spine out, among other cloth-bound books, one leaning and two lying flat.",
  moment: "Hover it and the book tilts out of the row in 3D to show its cover, with a ribbon hanging as far down as you have read.",
  how: "Pass the title, the author and how far through you are. Pass a cover image URL to print the real cover on it; without one the cover is plain dark cloth with the title. Books you list in shelf stand beside it with their titles on the spines. It is plain HTML and CSS, renders on the server, and on phones a tap pulls the book out.",
  props: {
    title: { type: "string", default: "Untitled", description: "The book's title." },
    author: { type: "string", placeholder: "Who wrote it", description: "Who wrote it." },
    progress: { type: "number", default: 0, min: 0, max: 1, step: 0.01, description: "How far through, 0 to 1." },
    cover: { type: "string", placeholder: "https://", description: "Image URL of the front cover. Without it the cover is plain cloth with the title." },
    shelf: { type: "json", shape: "{ title: string; author?: string; color?: string }[]", description: "Books that stand beside it, such as ones you have finished. Up to four." },
    href: { type: "string", placeholder: "https://", description: "Makes the book a link." },
    caption: { type: "string", default: "Currently reading", description: "Small heading." },
    labels: labelsProp("Partial<CurrentlyReadingLabels>", { progress: "Reading progress", by: "by", read: "read" }),
  },
  example: {
    title: "Frankenstein",
    author: "Mary Shelley",
    progress: 0.62,
    shelf: [
      { title: "Dracula", author: "Bram Stoker" },
      { title: "The Time Machine", author: "H. G. Wells" },
    ],
  },
  live: false,
  client: false,
};
