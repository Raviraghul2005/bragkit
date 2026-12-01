import { toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "056",
  slug: "film-strip",
  name: "Film Strip",
  component: "FilmStrip",
  category: "media",
  job: "Image strip",
  keywords: ["gallery", "scroll", "photos", "carousel"],
  useFor: ["Photo galleries", "Project screenshots", "Steps of a story or a tutorial", "A row of videos or episodes"],
  summary: "A strip of film on a light box: a gallery you pull through.",
  object: "A strip of colour film with sprocket holes, lying on a glowing light box.",
  moment:
    "Drag the strip (or swipe, scroll or use the arrow keys): it slides through and snaps, and the frame under the light lifts up, bright, while the others dim.",
  how: "Pass frames with a caption and a picture (src); frames without one show a drawn scene. A frame with href is a link, and a drag never opens it by mistake. It is a scrolling region with snap points, so touch and trackpads work as usual; onFrameChange tells you which frame is under the light.",
  props: {
    frames: {
      type: "json",
      shape: "{ caption: string; src?: string; href?: string }[]",
      default: [{ caption: "Harbour at dawn" }, { caption: "Market day" }, { caption: "The long road" }, { caption: "City lights" }, { caption: "Low tide" }],
      description: "The frames, left to right.",
    },
    label: { type: "string", default: "Photos", description: "A name for the strip, for screen readers." },
    tone: toneProp("plain", "nothing: film is its own colour"),
    onFrameChange: { type: "function", shape: "(index: number) => void", description: "Called with the frame under the light." },
  },
  example: {
    frames: [{ caption: "Harbour at dawn" }, { caption: "Market day" }, { caption: "The long road" }, { caption: "City lights" }, { caption: "Low tide" }],
  },
  live: false,
  client: true,
};
