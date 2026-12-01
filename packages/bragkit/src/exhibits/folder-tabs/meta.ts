import { toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "086",
  slug: "folder-tabs",
  name: "Folder Tabs",
  component: "FolderTabs",
  category: "landing",
  job: "Tabs",
  keywords: ["tabs", "tab bar", "sections"],
  useFor: ["Tabs on a product or landing page", "Switching between plans or features", "Profile sections", "Docs with a few views"],
  avoidFor: ["Moving between pages (use links in a nav)", "More than about six sections"],
  summary: "Tabs as a stack of manila folders.",
  object: "A stack of manila file folders, each with its tab cut at a different place along the top.",
  moment: "Choose a tab and its folder is pulled up out of the stack and dropped in front, with a little settle.",
  how: "The tabs pattern: a tab list with one tab in the tab order, arrow keys and Home / End move and open tabs, and the open folder is the tab panel, labelled by its tab. Pass up to five tabs with a label and content. value and onChange let you control it.",
  props: {
    tabs: {
      type: "json",
      shape: "{ label: string; content: ReactNode; value?: string }[]",
      default: [
        { label: "Overview", content: "Everything you need to start, on one page." },
        { label: "Features", content: "Real form controls, page sections and AI pieces, each one an object." },
        { label: "Pricing", content: "Free and open source. MIT licence." },
      ],
      description: "Two to five folders.",
    },
    value: { type: "string", placeholder: "Features", description: "The open folder's value." },
    defaultValue: { type: "string", placeholder: "Overview", description: "The folder open at the start." },
    label: { type: "string", placeholder: "Product", description: "The tab list's name for screen readers." },
    tone: toneProp("plain", "the paper"),
    onChange: { type: "function", shape: "(value: string) => void", description: "Called with the opened folder's value." },
  },
  example: {},
  live: false,
  client: true,
};
