# Bragkit

## The top rule: convention first, object second (since 1 Dec 2026, `QUALITY.md`)

This rule is above every other design rule in this file.

> Start from what the best real websites do for this job. Build that structure with every working part. Then add the real-object feel as the **finish** (materials, edges, texture, light) and **one** small moment of delight. The object must never remove, hide or replace a part people need.

- **Layout and structure follow convention.** Pricing is plan cards side by side; an FAQ is a list of questions that open; a toast sits in a corner and goes away; a code input is a row of boxes. Keep the shape people already know. The anatomy checklist for each job is in `QUALITY-LOG.md`, section 2.
- **The object lives in the details.** Peg letters in a price, a steel drawer pull round a chevron, a letterbox flap in a drop area. Not a whole wooden letter board.
- **It must fit a stranger's site.** Default look: light or neutral surfaces, readable sentence-case text, the site's own font, no heavy frames, no giant floating shadows.
- **No built-in section headings** ("PRICING", "FAQ"). Sites write their own. A `title` only where a real convention exists (a newsletter box).
- **Two finishes.** Every component takes `finish`: `"subtle"` (default, convention-first, fits any site) and `"full"` (the showpiece, more of the object). Both do the whole job and both must look good. Write full-only rules under `[data-finish="full"]`, subtle-only under `:not([data-finish="full"])`.
- **Colour: painted, material, tinted.** Each part of an object is one of the three. Painted parts take the shared paint colours (`--bk-paint`, `-hi`, `-lo`, `-edge`) with `--bk-on-paint` for words on them; materials (brass, paper, steel, wood, felt) stay real; tinted parts use `--bk-a-soft`, `--bk-a-line`, `--bk-a-glow`. Words in the accent use `--bk-a-text` on the room and `--bk-a-print` on paper. Never put fixed white or black text on a painted part, and never paint a whole object in the accent. All of these are worked out in `base.css` (OKLCH) from one colour; an object that is light or dark in both themes sets `--bk-dark: 0` or `1` on its root.
- **Prove it.** `/qa/colours` shows every component in the 12 test colours, light and dark, both finishes; `node scripts/qa-axe-contrast.mjs <slugs>` checks contrast with axe; every interactive component has a real-person script in `e2e/<slug>.spec.ts`; `npm run test:e2e` runs them. Run a 5-second test (a fresh agent, no context, a screenshot) on any component whose shape changes.

Bragkit is an open-source kit of React components that feel like real objects, for any site that wants to feel alive: shops, events, apps, AI tools, blogs and portfolios. A ticket you tear, a receipt that prints, a price tag on a string, a gauge, a door sign. Each component is one physical object that does one thing when touched. One import each. The code is MIT; the name and Glint are the owner's brand (see `TRADEMARKS.md`).

Since 28 Nov 2026 (Bragkit 2.0, brief in `EXPANSION.md`) the portfolio widgets are one category among many. Since 30 Nov 2026 (Bragkit 3.0, brief in `V3.md`) the kit also rebuilds everyday UI as real objects: the dark mode switch is a lamp with a pull chain, the one-time code input is a combination lock, the waitlist is a deli ticket machine, the FAQ is a filing cabinet. Since 1 Dec 2026 (the quality pass, brief in `QUALITY.md`, record in `QUALITY-LOG.md`) every component is built convention first, with the object as its finish. 89 components in ten categories (five merged, one retired; their code is in `packages/bragkit/src/retired/`). Every component must still be one real-world object; we do not make plain UI (a bare button, a modal, a chat bubble). Controls and inputs are real inputs underneath (see "Form controls" below).

This file is the design and project brief. Read it before building anything. These files are the source of truth:

| File | Use it for |
|---|---|
| `design/tokens.css` | Every colour, font, shadow, radius, spacing and motion value for the site. Never hardcode a value that has a token. The site uses a copy at `apps/web/app/tokens.css`; keep the two in sync. |
| `packages/bragkit/src/tokens.css` | The same values for the package, every one prefixed `--bk-`. Exhibits use only these. Keep the values in step with `design/tokens.css`. |
| `EXPANSION.md` | The Bragkit 2.0 brief: the wider direction, the categories, "built to fit any website", the quality bar with question 9. |
| `EXPANSION-PLAN.md` | The categories and the planned components (object, moment, props), with the build order. |
| `EXPANSION-LOG.md` | The running record since 2.0: decisions, quality scores, sizes, what was skipped, ideas. Update it when you add or change a component. Start a session with "Read EXPANSION.md and EXPANSION-LOG.md, then continue where you stopped." |
| `V3.md` | The Bragkit 3.0 brief: everyday UI as real objects, the Need / Wow / Ours scores, the rules for form controls, the categories by what you build, launch clips. |
| `V3-PLAN.md` | The ten categories and every 3.0 component with its scores. |
| `V3-LOG.md` | The running record since 3.0: research, scores, decisions, each component's review. Start a session with "Read V3.md and V3-LOG.md, then continue where you stopped." |
| `launch-media/` | Launch clips of the signature moments (WebM), and its README with the best 10 for X. Not in the npm package. |
| `COLLECTION.md`, `COLLECTION-LOG.md` | The first brief (the portfolio collection) and its record. Its design language and its 8 quality questions still apply. |
| `TRADEMARKS.md`, `LICENSE`, `design/assets/LICENSE` | Code: MIT, Copyright (c) 2026 Ravi Raghul. The name, the wordmark and Glint are not covered; Glint's artwork is CC BY-NC-ND 4.0. |
| `design/landing-page.html` | The approved landing page design (static HTML + CSS, sample data). Open it in a browser. Rebuild it as React; match the look, the class names are free to change. |
| `design/assets/glint-*.svg` | Glint, the mascot, in 4 poses. `favicon.svg` is the site icon. The site serves copies from `apps/web/public/assets/`, and `apps/web/app/icon.svg` is the favicon. |
| `PLAN.md` | What is done, what is next, the list of exhibits, and the promises the site makes that the package must keep. |
| `QUALITY.md`, `QUALITY-LOG.md` | The quality pass brief (convention first, two finishes, every colour, rigorous tests) and its record: anatomy checklists, the audit, verdicts, scores, what is left. Start a session with "Read QUALITY.md and QUALITY-LOG.md, then continue where you stopped." |
| `qa/` | Screenshots and data from the quality pass: before and after, colour sheets, 5-second test answers, contrast results. |

## Commands

Run from the repo root:

- `npm run dev`: builds the package, then runs `tsup --watch` and `next dev` together (http://localhost:3000).
- `npm run build`: builds the package, then the site.
- `npm run build:pkg`: builds only the package, to `packages/bragkit/dist`.
- `npm run typecheck`: runs type checks in every workspace.
- `npm test -w bragkit`: runs the package tests (every exhibit is rendered to HTML).
- `npm run sizes -w bragkit`: builds and prints the gzipped size of each component.
- `npm run test:e2e`: Playwright in Chromium, Firefox and WebKit against `/qa/e2e/<slug>` (the test bench). Firefox and WebKit do not start on the owner's Windows machine; CI runs them. `npm run test:visual` compares screenshots.
- `node scripts/qa-colours.mjs <folder> --finish=both`, `node scripts/qa-axe-contrast.mjs <slugs>`, `node scripts/qa-shots.mjs <folder> <slugs>`: the colour and screenshot tools of the quality pass.
- `sh scripts/check.sh`: run before every commit. Package type check and tests, then a full site build in its own folder (`.next-build`), so a running dev server is not disturbed. It fails loudly.
- `node scripts/dev-alt.mjs`: runs the site alone on port 3100 with its own build folder, beside a running `npm run dev`. It does not watch the package; run `npm run build:pkg` after package changes (`BK_NO_DTS=1` skips the slow type files for a quick look).
- `node packages/bragkit/scripts/register.mjs <slug> <Component> [Types]` (from `packages/bragkit`): adds a new component to `index.ts`, `registry.ts` and `styles.css`.
- `node scripts/readme-table.mjs --write`: rewrites the README's component list from the registry.
- `node scripts/record-clips.mjs [url] [slug ...]`: records launch clips from `/clip/<slug>` into `launch-media/` (needs `playwright-core`, Edge, and `npx playwright-core install ffmpeg`).

The site imports the package from its built `dist`, so the package must build before the site. `apps/web` has a `prebuild` script that does this, so the site also builds on its own (Vercel root directory: `apps/web`).

Fonts load through `next/font/google` in `apps/web/app/layout.tsx`. `globals.css` points `--font-sans`, `--font-serif` and `--font-mono` at the generated families.

## Repo shape

One repo, npm workspaces, two parts:

- `apps/web` — the website and docs. Next.js (App Router), TypeScript, deployed on Vercel.
- `packages/bragkit` — the npm package `bragkit`. TypeScript, bundled with tsup to ESM + CJS with type files, React 18 and 19 as peer dependencies, no other runtime dependencies.

Inside the package:

- `src/exhibits/<slug>/` holds one component: `Component.tsx`, `<slug>.css`, `meta.ts` (registry entry: number, category, useFor, props, example data) and a test. The folder keeps its old name.
- `src/primitives/` holds the building blocks: `Case`, `Placard`, `Plinth`, `Hang`, `BrassPlate`, `Medal`, `LiveDot`.
- `src/tokens.css`, `src/base.css` and `src/styles.css` are the styles. Users import `bragkit/styles.css` once. There is no CSS-in-JS.
- `src/registry.ts` lists every component's meta and exports `categories` and `inCategory()`. The website builds `/components`, each `/components/[slug]` page (a category or a component: one URL space, and a test keeps the names apart) and `/docs` from it. `/exhibits/...` redirects to `/components/...`.
- `src/internal/` holds shared helpers: `base.ts` (`root()`, `words()`, `fill()`), `hooks.ts` (`useReveal()`, `tiltToward()`), `Flap.tsx` (split-flap cells), `glyphs.ts` (twelve line icons for pins and medals), `testing.ts` (`describeExhibit()`).
- To add a component: create its folder, then add it to `src/index.ts`, `src/registry.ts` and `src/styles.css`. A test fails if one is missed. Numbers run on from the highest; cut numbers are never reused.

Rules for package code:

- Every class starts with `bk-` and every variable with `--bk-`. A test checks this.
- Every component takes `theme`, `className`, `style` and `id`, and `tone` where colour makes sense. New components default to `tone="plain"`: neutral on a white or a dark page, using `--bk-accent`.
- **No `size` prop.** Lengths inside a component are in `em`, so one CSS variable, `--bk-scale` (1 is normal), sizes the whole thing. Only when a smaller version needs a *different layout* add `variant`, named by what it does (`"full" | "compact"`), and write the decision in `EXPANSION-LOG.md`. Today Now Playing, Admission Ticket and Boarding Pass have `compact`.
- **Match my brand.** Colour the one strong part with `--bk-a` (which is `--bk-accent`, or the tone's deep colour). Every corner is a share of `--bk-radius` (`calc(var(--bk-radius) * n)`). Titles use `var(--bk-display)`, which falls back to `--bk-font-sans`. On paper, card and leather objects the plain accent falls back to the object's own ink (`--bk-on-case`), never the room's ink, so nothing goes white on cream in the dark.
- **Words are props.** Every word that is not data has an English default and can be replaced; several go in `labels` (`words()` merges them, `fill()` fills `{name}` holes).
- **Data in, callbacks out.** Interactive components keep their own state, follow the value prop when it changes, and call `on...` callbacks. No fetching, except optional helpers for public keyless APIs.
- Each component fits 288px (a 320px phone) at `--bk-scale: 1`.
- A heading inside a component takes a `level` prop instead of a fixed `h2`.
- Write `"use client"` only in exhibits that need the browser. The build marks the right output files.
- The resting state in CSS is always the finished state. Animations only run from an earlier state, so reduced motion (which switches animations off) never hides anything.
- Anything the server cannot know (the visitor's clock) renders a same-size placeholder first.
- Each component imports from `"bragkit"` or from its own entry: `"bragkit/now-playing"`.
- **Form controls.** A control or input is built on a real `<input>`, `<button>` or `<select>`, or on the full ARIA pattern (switch, slider, radiogroup, listbox, tablist, accordion, grid) with a hidden input that carries the value into a plain form. It takes `name`, `value` / `defaultValue` (or `checked` / `defaultChecked`), `onChange(value)`, `disabled`, `required`, forwards its `ref` with `forwardRef` (React 18 and 19), and keeps the platform's keys. Use `useControlled()` and `FieldProps` from `src/internal/form.ts`. Targets are at least 44px at `--bk-scale: 1`. React Hook Form: the docs show `Controller`.
- Review every new component on `/sheet/<slug>` (three scales, light and dark, two "stranger's site" rows, a 320px column; `?p={...}` shows another state) and score it on the 8 questions in `COLLECTION.md`, question 9 in `EXPANSION.md` and question 10 in `V3.md` (would someone post a 5-second clip of it). Record the scores in `V3-LOG.md`.

## The idea: a small gallery

The site is a small museum. The page is the quiet white room. The components are the exhibits: they carry all the colour, motion and attention. If something is not an exhibit, make it quieter. The museum idea lives in the look only: the words on the site stay plain (see Voice).

Six signatures make a screen look like Bragkit. Use them; do not invent new ones without asking.

1. **Picture rail and hanging frames.** In the hero a thin brass rail runs across the page and the widgets hang from it on wires, swaying a little (see `.rail`, `.hang`, `.wire`, `.frame`).
2. **Candy cases.** Feature blocks are soft gradient cards (lighter at the top, richer at the bottom) with a shadow tinted in their own colour: apricot, lilac, mint, rose, and one cobalt case per page for the developer pitch.
3. **Brass.** The install command sits on an engraved brass plate with two screws. The nav Star button is brass. The final call to action is a golden ticket. Brass is used nowhere else.
4. **Wide titles.** Component titles and the accent word in a headline are set in Archivo's expanded cut, upright. Component cards carry a small numbered label inside the package. The copy is plain and short (see Voice).
5. **Glint.** A magpie who collects shiny things. He appears a few times per page, always doing something that fits the spot (headphones by the music components, sunglasses on the ticket, asleep in the footer).
6. **Blue glow.** The footer is the only coloured page area: a blue glow rises out of the white page, with brand, links, the Glint stickers and a giant white wordmark. No big headline (the golden ticket is the call to action). No black. The nav Star button is brass: the GitHub mark and the word Star, no count (owner's call, 29 Nov 2026).

## Type

Fonts since 27 Nov 2026 (owner's choice): Archivo and IBM Plex Mono, both free (SIL Open Font License) on Google Fonts. No italics anywhere except the handwriting in Signature, Postcard, Polaroid Stack and the guestbook names (`--bk-font-script`).

- `--font-sans` (Archivo, normal width): everything by default. Headlines are large, weight 450, tight tracking (-0.045em to -0.055em). Never bold a headline, never condense it.
- `--font-display` (Archivo, expanded: `--display-stretch` 125%, `--display-weight` 500, upright): component titles, and exactly one accent word or phrase per headline ("Components that feel **real.**"), tracked to -0.055em. Long text in tight spots (handles, book spines) uses the display font at normal width instead.
- `--font-mono` (IBM Plex Mono): numbers, code, the install command, and small uppercase labels with letter-spacing 0.06em.
- In the package the same roles are `--bk-font-sans`, `--bk-font-display` (with `--bk-display-stretch` and `--bk-display-weight`) and `--bk-font-mono`.
- Body text is `--ink-soft`, 17–21px, at most about 34em wide.

## Colour

- Page is `--wall` (white). Text is `--ink` for headings and `--ink-soft` for everything else. `--ink-faint` is decoration only, never text.
- Colour lives inside cases, frames and widgets. Never colour running text, never tint the page background.
- Text on apricot, lilac, mint and rose is `--on-case` / `--on-case-soft`. Text on cobalt is white.
- `--live` green means live data only, always beside a word: the small pulsing dot in components, and the iris of the watching eye in the nav's visitor count.
- Primary button is `--lacquer` (near black) with `--on-lacquer` text. One per view.

## Depth and motion

- One light source from above. Raised things get a 1px light top edge and layered soft shadows (the `--shadow-*` tokens). Objects in a case cast shadows in the case's `-shade` colour.
- Hover lifts an object about 10px on `--ease-lift` (a small spring). Presses go down 1px. Brass gets one shine sweep on hover.
- Hanging frames sway slowly and forever; the record in Now Playing spins; the marquee scrolls; in Local Time the clouds drift, the stars twinkle and the colon blinks (the owner asked for a lively window); the visitor count's eye opens when the number arrives, follows the pointer, blinks at uneven times and glances around when the pointer rests (the owner asked for it, 29 Nov 2026). Everything else is still until touched.
- Honour `prefers-reduced-motion`: no sway, spin, marquee, drift or lift.

## Voice

Plain and direct (the owner's rule since 27 Nov 2026). Say what a thing is and what it does, in normal words. Write for a developer deciding whether to install it.

- Use normal names on the site: components (not exhibits), all components (not the collection), categories (not wings), guestbook, sponsors, FAQ. The headline is "Components that feel **real.**" No museum role-play: no rooms, curators, admission, tickets, opening hours, gift shop or lost property.
- No jokes or clever lines in place of information. If a sentence does not tell the reader something useful, cut it.
- FAQ items are real questions with direct answers ("Is it free?" "Yes. MIT licence.").
- In code the exhibit folders, `meta.ts` and the `registry` keep their names; this rule is about the words people read.
- Sentence case. No exclamation marks, no emoji, no hype words.
- `bragkit` lowercase in code and the wordmark, Bragkit in prose.
- Do not invent testimonials, user counts or stats. Empty states are honest ("The book is still empty").

## Glint

- Use the SVG files as they are. Do not redraw or recolour him.
- Poses: `pearl` (default), `headphones` (music), `shades` (launches, the ticket, developers), `asleep` (footer, 404, empty states).
- On coloured or dark backgrounds add the sticker shadow (`.stk` in the reference). He already has a white outline.
- In the wordmark, the dot of the "i" is his brass pearl (see `.wm` in the reference).

## Component pages

- The theme is set by the inline script in `<head>` (`themeScript` in `theme-switch.tsx`): it sets `data-theme` and the page colour on `<html>` before the first paint and handles clicks on the switch, so the switch works before React loads. Do not move that logic into React.
- The preview follows the site's theme: the switch in the nav is the only light/dark control on the site (the `/theming` preview follows it too). The preview has **On a page** (the component in a card on a plain sample site) and Replay. No size toggle: the props panel and the table carry `variant` where a component has one, and the shared props list `--bk-scale`.
- The stage hugs the component (no fixed height).
- Each page shows "Use it for" (from `meta.useFor`) and related components from the same category.

## Rules that matter

- Works at phone width (single column), keyboard reachable, visible focus ring, text contrast 4.5:1.
- Real `<button>` and `<a>` elements. Icons are 1.5px line icons (Lucide style).
- No third-party logos, with two exceptions the owner asked for. The GitHub mark sits on the Star button in the nav, in the button's own colour, linking to the repo. And the Tech Stack Keyboard shows the real logos of the tools on it, unaltered and in their brand colour (data from Simple Icons, CC0). A logo too pale for a cream key gets a dark key; the logo is never recoloured. Nowhere else. No real album art and no photos of real people, with two exceptions the owner asked for, on the website only: the Now Playing demo prints the real "My World 2.0" cover (`apps/web/public/assets/now-playing-cover.png`; it was removed on 28 Nov 2026 by mistake and restored on 29 Nov at the owner's request: keep it), and the Currently Reading demo prints Theodor von Holst's 1831 Frankenstein frontispiece (public domain, from Wikimedia Commons) as the cover (`apps/web/public/assets/currently-reading-cover.jpg`). Both are added to the demos in `apps/web/lib/exhibits.ts`. The package never ships them, and its examples stay free of them. Demo extras only add props; they never override another control, so the tone swatches always work.
- Demo data on the site comes from each exhibit's `example` in its `meta.ts`. It is invented and must not be presented as the maintainer's own. The live dot and the word "Live" appear only for data that is live.
- Every component is one real-world object with one signature moment. Check new ones against the quality bar and record the scores in `EXPANSION-LOG.md`.
- The Map Pin draws its own town; never a real map or a real address.

## Git rules

Never add "Co-Authored-By", "Generated with Claude Code" or any Claude attribution to commit messages or pull requests.
