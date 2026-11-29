import { github } from "bragkit/logos";
import { site } from "@/lib/site";

/** "Star" button: the GitHub mark and the word, linking to the repo. No star count for now (owner's call, 29 Nov). */
export function StarButton() {
  return (
    <a className="btn btn-l btn-s btn-star" href={site.repo}>
      <svg className="gh-mark" viewBox="0 0 24 24" width={18} height={18} fill="currentColor" aria-hidden="true">
        <path d={github.path} />
      </svg>
      <span className="star-word">Star</span>
      <span className="sr-only"> bragkit on GitHub</span>
    </a>
  );
}
