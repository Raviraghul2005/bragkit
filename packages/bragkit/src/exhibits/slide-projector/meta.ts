import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "101",
  slug: "slide-projector",
  name: "Slide Projector",
  component: "SlideProjector",
  category: "media",
  job: "Carousel",
  keywords: ["slideshow", "carousel", "gallery", "slider"],
  useFor: ["Photo galleries and carousels", "Product pictures", "Case studies one at a time", "Old family photos on a personal site"],
  summary: "A gallery as a carousel slide projector.",
  object: "A beige carousel slide projector with a round tray, throwing pictures on a beaded white screen.",
  moment: "Press next: the screen blinks dark, the round tray turns a notch and the next slide clacks in from the side with a little bounce.",
  how: "A carousel region with real previous and next buttons; the left and right arrow keys work inside it, and the slide's position and caption are announced politely. Pass slides with a caption and src; slides without a picture show a drawn scene. value and onChange let you control it.",
  props: {
    slides: {
      type: "json",
      shape: "{ caption: string; src?: string }[]",
      default: [{ caption: "Summer, 1974" }, { caption: "The lake house" }, { caption: "Road trip west" }, { caption: "First snow" }],
      description: "The slides, in order.",
    },
    value: { type: "number", min: 0, max: 20, step: 1, description: "The slide shown, from 0." },
    defaultValue: { type: "number", default: 0, min: 0, max: 20, step: 1, description: "The slide at the start." },
    tone: toneProp("plain", "nothing: the projector is beige"),
    onChange: { type: "function", shape: "(index: number) => void", description: "Called with the new slide's index." },
    labels: labelsProp("Partial<SlideProjectorLabels>", {
      previous: "Previous slide",
      next: "Next slide",
      position: "Slide {n} of {total}: {caption}",
      label: "Slides",
    }),
  },
  example: {},
  live: false,
  client: true,
};
