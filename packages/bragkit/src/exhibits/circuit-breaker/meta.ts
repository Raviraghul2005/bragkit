import { labelsProp, toneProp, type ExhibitMeta } from "../../internal/meta";

export const meta: ExhibitMeta = {
  number: "090",
  slug: "circuit-breaker",
  name: "Circuit Breaker",
  component: "CircuitBreaker",
  category: "status",
  job: "Error with retry",
  keywords: ["error", "retry", "failed", "try again"],
  useFor: ["Error states with a retry", "A failed load or a lost connection", "Offline notices", "A service that is down"],
  summary: "An error state with a retry, as a tripped breaker in a fuse box.",
  object: "A grey steel fuse box with one black breaker in it, tripped down with an orange flag showing.",
  moment:
    "Flip the switch back up: it snaps up and the lamp blinks while it tries again. If it works, the lamp stays lit and it says Back on; if not, the switch trips back down with a clack.",
  how: 'One real button that says what it does ("Flip it back to try again"). onRetry is called when it is flipped up: retry there, then set status to "on" if it worked or "tripped" if it failed. The hint line is a status message. The title takes a heading level.',
  props: {
    title: { type: "string", default: "Something went wrong", description: "What went wrong." },
    message: { type: "string", placeholder: "We couldn't load your orders.", description: "A line under the title." },
    status: { type: "enum", options: ["tripped", "retrying", "on"], default: "tripped", description: "Set it from your retry." },
    level: { type: "number", default: 2, min: 1, max: 6, step: 1, description: "The title's heading level." },
    tone: toneProp("plain", "the flag and the lamp"),
    onRetry: { type: "function", shape: "() => void", description: "Called when the switch is flipped back up." },
    labels: labelsProp("Partial<CircuitBreakerLabels>", { retry: "Flip it back to try again", retrying: "Trying again…", on: "Back on", tripped: "Tripped" }),
  },
  example: { message: "We couldn't load your orders." },
  live: false,
  client: true,
};
