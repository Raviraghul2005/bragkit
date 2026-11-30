# Expansion log

The running record of Bragkit 2.0 (brief: `EXPANSION.md`, plan: `EXPANSION-PLAN.md`). If a session stops, the next one starts with: "Read EXPANSION.md and EXPANSION-LOG.md, then continue where you stopped."

## State report (audit, 28 Nov 2026)

**What exists.** 15 components in `packages/bragkit` (Now Playing, Local Time, Status Card, Tech Stack Keyboard, Open For Work, Currently Reading, Contribution Almanac, Stats Plaque, Polaroid Stack, Calling Cards, Signature, Postcard, Desk Setup, Visitors' Book, Head Count), seven primitives, a registry, one entry per component, render tests. All aimed at developer portfolios, grouped in four "wings" shown on the site as Right now, Your work, About you and Visitors.

**What the site shows.** A landing page (hanging frames on a brass rail, six highlights, a "see it on your site" preview, the cobalt developer case, FAQ, guestbook and sponsors, the golden ticket, the blue footer), `/exhibits` (an even grid with a category filter), a page per component at `/exhibits/[slug]`, `/docs`, and an unlinked review sheet per component at `/sheet/[slug]`. Every widget on the site is a real imported component.

**Build and tests.** `npm run build` passes (36 pages). 164 tests pass. Type checks pass.

**Screenshots** at 1440, 1024 and 390px, light and dark (headless Edge through the DevTools protocol, script kept outside the repo). Honest reading:

- The page is in good shape: calm type, the hero rail and frames, the brass plate and the footer all hold up in both themes and at phone width.
- The message is only about portfolios ("Interactive React components for your portfolio"). That is the main thing to change.
- The Now Playing demo printed a real album cover with a photo of a real person.
- No dark switch on the site, although the dark tokens were complete.
- Counters started at zero off screen and only rolled up when they reached 60% visibility, so a fast scroll showed zeros.

## Phase 1 fixes (28 Nov)

- **Counters.** `useReveal` no longer has a hidden "wait" state. The finished value is always what is on the page. The entrance plays when a component is on screen at mount, or when it starts to scroll into view (at most half visible). A jump or fast scroll that lands on it fully visible skips the entrance and leaves the real value. Head Count's roll is now a CSS animation from zero (`backwards` fill), Stats Plaque and Status Card start their count and flip before the browser paints. The Almanac, Local Time and Signature lost their "hide until seen" rules; their animations already start from an earlier state. Checked in the browser: a jump to the Head Count shows 01284 at once; a slow scroll plays the roll.
- **Dark switch.** A sun/moon button in the nav. A small script in `<head>` sets `data-theme` on `<html>` before the page paints: the saved choice, or the system setting on a first visit. The choice is saved in `localStorage` (`bk-theme`). Fits the 320px nav.
- **Now Playing demo**: the brief asked to replace the real "My World 2.0" cover with the drawn sleeve, and it was deleted on 28 Nov. **Restored on 29 Nov at the owner's request: the website demo keeps the real cover.** The package and its example still use the drawn sleeve. The Frankenstein frontispiece on Currently Reading stays: it is a public-domain engraving, not album art or a photo of a real person.
- **Old CSS removed** from `globals.css`: `.floor-*`, `.np-*`, `.deck*`, `.soon*`, `.mini*`, and the other rules only they used (`.np`, `.floor`, `.case-np`, `.acq-head`, `.wl`, `.ft`). 213 lines.
- **Ready for `npm publish`.** The name `bragkit` is still free on npm (checked 28 Nov). `npm pack --dry-run` packs 243 files (476 kB): dist, README, LICENSE. `prepublishOnly` runs type checks, tests and the build. Not published.

## Decisions

- **Nine categories** (see `EXPANSION-PLAN.md`): Commerce and Payments are merged into Shop and pay, because they serve the same sites. Six of the first fifteen moved out of Personal to where a stranger would look for them.
- **`meta.wing` became `meta.category`**, plus `meta.useFor` (two to four real uses). `categories` and `inCategory()` come from `bragkit/registry`. A test keeps category slugs and component slugs apart, because both live under `/components/`.
- **One URL space.** `/components/<slug>` is a category page when the slug is a category, otherwise a component page. `/exhibits` and `/exhibits/<slug>` redirect there (permanent).
- **A category shows on its own once it has four components.** Until then its components sit in a "More components" section on `/components`.
- **Match my brand.** `--bk-radius` (default `0.75em`) is the base corner: every corner in every component is now a share of it (27 rules in the first fifteen were rewritten mechanically, same look by default). The display font falls back to `--bk-font-sans` (`--bk-display` in `base.css`), so one font setting changes titles too; the site no longer pins `--bk-font-display`. `--bk-accent` was already there.
- **Paper objects keep their own ink.** On paper, card and envelope objects the `plain` accent falls back to the paper's ink (`--bk-on-case`), not the room's ink, so nothing turns white-on-cream in the dark theme.
- **Replaceable words.** Every fixed word is a prop with an English default. Components with several take `labels` (helpers `words()` and `fill()` in `internal/base.ts`; `{name}` holes are filled in). The first fifteen were retrofitted. Partial: the Almanac's readout sentence ("Busiest on Tuesdays · active on 210 days") is still composed in English, and dates there are formatted `en-GB`.
- **Defaults are neutral.** Every new component defaults to `tone="plain"`.
- **Headings.** A component that has a heading takes `level` (Missing Poster), instead of forcing an `h2`.
- **The site's demo handlers.** The site used to pass a do-nothing function for every function prop. Now only for event callbacks (`on…`), so helpers such as Receipt's `format` stay unset.
- **Review sheet.** `/sheet/<slug>` gained two rows for question 9 (another font, another accent and corner radius, on a grey and a dark-blue page) and takes `?p={...}` to show another state.
- **Tooling.** `scripts/check.sh` runs the package checks and a full site build in its own folder (`.next-build`), so a running dev server is not disturbed. The package watcher now watches `src` (it missed CSS-only changes), and `finish-build.mjs` marks the index as a client module when, under the watcher, a new component's code lands in it.
- **Lost Tag became Missing Poster** (No. 049). Price Tag already swings and Luggage Tag will flip, so a third tag would repeat a moment. A "missing" poster with tear-off strips gives a 404 page real links to tear.

## Size: one CSS variable, and a variant where the layout changes (29 Nov)

The owner asked to drop the S / M / L preview toggle and to keep a size option only where it changes the layout. I checked every component: in all of them `size` did nothing but set `--bk-scale` (0.8, 1, 1.25), so S, M and L were the same object zoomed. Decision:

- **`size` is gone** from every component and from `BaseProps` (the package is not published, so nobody depends on it). To make a component smaller or bigger, set `--bk-scale` (1 is normal) through `style` or your own CSS. Every length inside is in em, so the whole object scales together. The props table lists `--bk-scale` under the shared props.
- **`variant` exists only where the layout changes**, named by what it does: `"full" | "compact"`.
  - 001 Now Playing, `compact`: one row, a small sleeve with the record peeking out beside the song. For a sidebar or a footer.
  - 027 Admission Ticket, `compact`: the stub alone. For a wallet or a list of tickets. It still tears.
  - 039 Boarding Pass, `compact`: the band and the route only, no facts or barcode. For a list of trips.
- **Zoom only, no variant** (scale with `--bk-scale`): 003 Local Time, 004 Status Card, 005 Tech Stack Keyboard, 006 Open For Work, 007 Currently Reading, 009 Contribution Almanac, 012 Stats Plaque, 014 Polaroid Stack, 015 Calling Cards, 016 Signature, 017 Postcard, 018 Desk Setup, 019 Visitors' Book, 020 Head Count, 022 Punch Card, 023 Badge Board, 024 Achievement Medal, 025 Progress Jar, 028 Name Badge, 029 Countdown Clock, 030 Schedule Board, 032 Price Tag, 033 Receipt, 034 Coupon, 035 Bank Card, 041 Luggage Tag, 042 Map Pin, 043 Sticky Note, 044 Envelope, 045 Typewriter, 049 Missing Poster, 050 Kettle, 051 Clipboard, 052 Empty Box, 053 Cassette, 054 Record Player, 057 Gauge, 058 Tally Counter.
- Variants considered and not made yet, because the full object already works small: a one-line Status Card, a time-only Local Time, a totals-only Receipt. Ideas for later.

The component pages changed with it: no S / M / L, the stage hugs the component (no fixed 560px height), and an **On a page** toggle shows the component in a card on a plain sample site (a bar, a heading, grey text lines and the card, titled with the component's first use). Replay stays. The review sheet (`/sheet/<slug>`) shows scales 0.8, 1 and 1.25.

## The website (29 Nov)

- **Landing page.** Headline "Components that feel **real.**", with a line that names the objects and the kinds of site. The hanging frames now show a Boarding Pass, a Price Tag, Local Time (with Glint) and an Admission Ticket. The marquee names components from every category. The six portfolio highlights became a **categories section**: first a tab per category with three live components each; on 29 Nov, at the owner's request, a one-line heading ("Nine categories.") and nine small link cards (name, count, who it is for). The live components stay in the hero and on `/components`, so the home page is shorter and loads less. "See it on your site" is now a shop page: type a shop name and the Price Tag and a Coupon show on a product page. The golden ticket says "Add it to your site". FAQ: "Is it only for portfolios?" and "Can I use the name or Glint?".
- **`/components`**: grouped by category with a filter row (counts) and a search box that matches names, categories and uses. A category shows on its own once it has four components.
- **`/components/<category>`**: the line on who it is for and every component in it.
- **Component pages**: "Use it for", related components, and the preview rework (see Size above).
- **Review of the 29 new components** (30 Nov, owner's request: "look for anything a user may find bad, and fix it"). Every component read line by line, then each one put in a 288px column with very long names, huge numbers, NaN, zero goals and long codes, and measured for text that spills out or words that break. Fixed:
  - **Safety.** Every link and image address in the kit (new and old components) goes through `safeHref` / `safeSrc` in `internal/base.ts`: `javascript:`, `vbscript:` and `data:` links are dropped, so an address that came from a site's users cannot run a script (React 18, which the kit supports, still runs them). Missing Poster opened its links with `location.assign`, which no framework guards; it checks them first. Record Player put the cover address into CSS unescaped; `cssUrl()` escapes it. Bank Card hid the number but printed a real security code; it now shows dots while `masked` is on. Tests in `internal/safety.test.tsx` keep all this true.
  - **Behaviour.** Coupon said "Code copied" even when the browser refused; it now tries the older copy method, and if that fails says "Copy the code: …" and selects the code (`onCopy` gets `copied: false`; new label `failed`); it also follows the `cut` prop. Envelope sealed itself as "Sent" when the browser had stopped the form for an empty required field; it now seals only when the form really goes. Clipboard wiped the visitor's ticks whenever the page redrew with a list written inline; it now follows the items only when their content changes. Punch Card lost keyboard focus after each punch; focus moves on to the next hole. Sticky Note could stay half-peeled if its animation never ran; it closes anyway after 0.9 s. Countdown Clock called onComplete only once ever; a new date can finish again, and the clock stops ticking once done.
  - **Long text and odd numbers.** `.bk` has `overflow-wrap: anywhere`, so a long word from data breaks instead of spilling out. Big display text shrinks with its length through `fit()` (never below 0.55): the price on Price Tag, the offer and code on Coupon, the name on Name Badge, the title on Luggage Tag, the word on Shopping Bag, the seat on Admission Ticket, the label and postmark on Envelope, the flaps on Countdown Clock for waits of 100 days and more, the label on the Gauge face (shortened past 28 letters). Boarding Pass facts and Bank Card names end in an ellipsis instead of overlapping; airport codes never break. Admission Ticket facts wrap in their own row. Punch Card keeps at most seven holes a row. Receipt, Price Tag and Goal Thermometer write `-$5.00`, not `$-5.00`; Goal Thermometer's scale writes long amounts short ($1B). Gauge, Goal Thermometer and Progress Jar show a dash, not `NaN`, and treat a goal of 0 as 1. Clipboard's line through a done item crosses every line of it. Badge Board's names are read by screen readers as text, not an attribute they often skip. Gauge reads millions as M.
  - Checked after: the demo of every one of the 44 components looks as before, with no word broken that was whole before; 374 tests pass.
- **Home page categories as a bento** (29 Nov, owner's request: the plain list did not look good). Nine candy cases (apricot, lilac, mint, rose; cobalt stays the developer case): two wide, six in threes, Personal across the bottom. Each has the count, the name, who it is for, and one of its components peeking out of the case, tilted; pointing at a case lifts the object out and straightens it. The objects are inert pictures (the case links to the category) and always light, as on paper. On a phone the cases are one row you swipe, so the section stays one screen tall.
- **No big-then-small flash on `/components`** (29 Nov). Each tile's component was drawn at full size by the server and shrunk once the script measured it. Now it is measured before the first paint after loading and stays invisible until then, then fades in; without scripts (`data-js` is missing on `<html>`) they show as they are.
- **Audit** (29 Nov, owner's request). Every page answers (53 component and category pages, redirects, 404); no console errors from the site, no layout shift, no sideways scroll, no unnamed buttons or links, no images without alt, no duplicate ids. Fixed:
  - Dev dependencies with known holes: vitest 3 → 5.1.2 and esbuild 0.27 → 0.28.2 (tinypool, @vitest/mocker and the esbuild dev server on Windows). `npm audit` is clean; the published package and the site had none.
  - The visitor count could be pushed up by posting with a new browser name each time. Posts must now come from the site's own pages, the address comes from Vercel's own header, and one address adds at most five visitors a day.
  - `/sheet/<slug>?p=` passed any JSON to the component, so a crafted link could restyle the page. It now takes only the component's own data props (no style, class, id or callbacks).
  - Safety headers on every page: nosniff, no framing by other sites, a strict referrer, no camera, microphone or location.
  - A real 404 page: Glint asleep, what happened, and links to the components and home (it was Next's plain black page).
- **The watching eye** (29 Nov, owner's request). The visitor count's green dot became an eye drawn in the same 1.5px line as the icons, with a live-green iris. It is shut while the count loads and opens when the number arrives; then it follows the pointer, blinks at uneven times (one in five is a double blink), glances around when the pointer rests (and on phones), and its pupil widens when you point at the pill. Open and still is the resting state, so with reduced motion it is just an open eye.
- **The theme switch works at once** (29 Nov). On the components page the switch did nothing until React had loaded, and on a computer set to dark the page could show dark for a moment. The script in `<head>` now sets the page colour on `<html>` before the first paint and handles the switch's clicks itself; the button only shows the state, and both icons are in the markup so the right one shows before React loads.
- **No star count** (29 Nov, owner's call). The Star button is the GitHub mark and the word. The count was fetched from the GitHub API, which often refused (rate limit), so it showed only sometimes.
- **One light/dark switch** (29 Nov, owner's call). The previews on component pages and on `/theming` had their own Light / Dark, which made no sense next to the switch in the nav. Both toggles are gone: the previews follow the site's theme. While checking this, related components that hold their own link (Sticky Note) nested an `<a>` inside the card's `<a>`, which broke hydration; the card is now a `div` and only its name is the link, stretched over the card.
- **`/theming`** ("Make it match your site"): pick an accent (six swatches or any colour), a font (Archivo, system, serif, rounded, mono) and a corner radius (the preview follows the site's theme); six components restyle live and the CSS to copy updates. Notes underneath on where to put it and what each variable does.
- **Docs**: setup with a Price Tag, then Theming, Size and layout, Words (translation), Your data (props in, callbacks out), Shared props, Primitives, and every component grouped by category.
- **Nav, footer, meta**: a Theming link in the nav; the footer lists categories and says the code is MIT and the name and Glint are not; page title and description carry the new message.
- **Redirects**: `/exhibits` and `/exhibits/<slug>` go to `/components`.

## Licensing (29 Nov, owner's request)

- `LICENSE` (root and package): MIT, "Copyright (c) 2026 Ravi Raghul".
- `TRADEMARKS.md`: the name Bragkit, the wordmark and Glint are the owner's brand and not covered by MIT; a fork needs a different name and logo. What is fine (using the package, saying you use it, writing about it) is listed too.
- `design/assets/LICENSE` and `apps/web/public/assets/LICENSE`: Glint's artwork (`glint-*.svg`, and `favicon.svg` drawn from him) is CC BY-NC-ND 4.0, with a link to the legal code. The public-domain Frankenstein cover in the same folder is named as not covered.
- README "License" section in plain words; the site footer and FAQ say the same.

## Components

Scores: the 8 questions in `COLLECTION.md`, then question 9, "Would this look right on a stranger's website that is not in our style?". Sizes are the component imported alone, minified and gzipped, without React (measured 29 Nov). Every new component is under 2 KB of JavaScript; all the CSS together (`bragkit/styles.css`) is 31.3 KB gzipped, the shared base 3.6 KB. The first fifteen keep their sizes in `COLLECTION-LOG.md`.

| No. | Component | Category | Status | Scores (1–9) | JS gzip | CSS gzip | Notes |
|---|---|---|---|---|---|---|---|
| 022 | Punch Card | Progress | done | 4 4.5 4.5 4.5 4 5 5 4.5 4.5 | 1.16 KB | 1.19 KB | The punched hole shows a slightly darkened page colour, so it reads as a hole on any background. |
| 023 | Badge Board | Progress | done | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 | 1.40 KB | 1.09 KB | Server component. Twelve built-in line icons (`internal/glyphs.ts`), shared with the medal. |
| 024 | Achievement Medal | Progress | done | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 | 1.67 KB | 1.16 KB | Brass, because it is a medal. The state word was navy and too faint on a black page; now ink. |
| 025 | Progress Jar | Progress | done | 5 5 4.5 4.5 4.5 5 5 4.5 4.5 | 1.26 KB | 1.05 KB | One marble per unit up to 36, in three shades of the accent. A meter for screen readers. |
| 027 | Admission Ticket | Events | done | 4.5 4.5 4.5 4.5 4 5 5 4.5 4.5 | 1.31 KB | 1.45 KB | Drag past 45% of the stub's width tears it; a shorter drag springs back. Press works too (keyboard). |
| 028 | Name Badge | Events | done (one fix) | 4.5 5 4.5 4 4.5 5 5 4.5 4.5 | 0.90 KB | 1.24 KB | The lanyard straps first crossed into an X; now a V. The clear sleeve looks grey on black. |
| 029 | Countdown Clock | Events | done (one fix) | 4.5 5 4.5 4.5 4 5 5 4.5 4.5 | 1.06 KB | 0.73 KB | Was 22em wide at md, too wide for a phone; now 17em. Dashes until mounted. |
| 030 | Schedule Board | Events | done | 4.5 4.5 4.5 4.5 4 5 5 5 4.5 | 1.16 KB | 1.03 KB | A real table. Rows flip down on view. |
| 032 | Price Tag | Shop | done | 4.5 4.5 4.5 4.5 4.5 5 5 4.5 4.5 | 0.87 KB | 1.25 KB | Default sale colour is a red; it follows `--bk-accent`. |
| 033 | Receipt | Shop | done | 4.5 4.5 4 4.5 4 5 4.5 4.5 4.5 | 1.29 KB | 1.11 KB | Feeds out in steps, one per printed line. `format` for real currency rules. |
| 034 | Coupon | Shop | done | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 | 1.01 KB | 1.19 KB | The scissors run round the line on a CSS offset-path; browsers without it skip the run and still cut. |
| 035 | Bank Card | Shop | done | 4.5 5 4.5 4 4.5 5 5 4.5 5 | 1.39 KB | 1.43 KB | Never shows more than the last four digits. Plain takes the accent as the card colour. The graphite card is quiet on a black page (dark score 4). |
| 037 | Shopping Bag | Shop | done | 4 4.5 4.5 4.5 4.5 5 5 4.5 4.5 | | | A link or a button whose name says the count. The drop plays when count goes up. The plainest of the shop set. |
| 046 | Rating Knob | Messages | done | 5 5 4.5 4.5 4.5 5 5 4.5 4.5 | | | A slider for keyboards and screen readers; drag, tap a number or use the arrows. |
| 039 | Boarding Pass | Travel | done | 5 5 4.5 4.5 4.5 5 5 4.5 5 | 1.01 KB | 1.48 KB | Server component. The plane rides an arm from the arc's centre, so it scales with the size. |
| 041 | Luggage Tag | Travel | done (one fix) | 4.5 4.5 4.5 4.5 4.5 5 5 4.5 4.5 | 0.83 KB | 1.35 KB | The pressed-in word was too dark to read; lightened. The card behind the window is described to screen readers. |
| 042 | Map Pin | Travel | done | 5 5 4.5 4.5 4.5 5 5 4.5 4.5 | 1.44 KB | 1.51 KB | A drawn town, not a real map. Label sits on the side with more room. |
| 043 | Sticky Note | Messages | done | 4.5 4.5 4.5 4.5 4.5 5 4.5 4.5 4.5 | 0.90 KB | 1.13 KB | Plain is sticky-note yellow: the object's own colour. |
| 044 | Envelope | Messages | done (one redesign round) | 4.5 5 4.5 4.5 4 5 5 4.5 4.5 | 0.63 KB | 1.43 KB | The open flap first stuck out above the component's box; the envelope now leaves room for it. |
| 045 | Typewriter | Messages | done | 4.5 4.5 4.5 4.5 4 5 5 4.5 4.5 | 1.29 KB | 1.10 KB | Carriage moves 30% of the real distance so the paper stays in view. No bell. |
| 049 | Missing Poster | Status | done | 4.5 4.5 4.5 4.5 4 5 5 4.5 4.5 | 0.98 KB | 1.17 KB | Replaced the planned Lost Tag. Strips are real links. |
| 050 | Kettle | Status | done | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 | 0.94 KB | 0.80 KB | The whistle only plays when it finishes on screen, not on a page that loads finished. |
| 051 | Clipboard | Status | done | 4.5 4.5 4.5 4.5 4.5 5 5 4.5 4.5 | 0.99 KB | 1.18 KB | Real checkboxes. The line through the words wraps with the text. |
| 052 | Empty Box | Status | done | 4 4.5 4 4.5 4.5 5 5 4.5 4.5 | 0.64 KB | 0.80 KB | Server component. The plainest of round two. |
| 053 | Cassette | Media | done | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 | 0.83 KB | 1.66 KB | Plays nothing itself; wire onToggle to your audio. |
| 054 | Record Player | Media | done | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 | 0.83 KB | 1.55 KB | The arm's angle follows progress across the record. |
| 057 | Gauge | Data | done | 5 5 4.5 4.5 4.5 5 5 5 4.5 | 1.50 KB | 0.99 KB | A meter for screen readers. |
| 058 | Tally Counter | Data | done | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 | 0.93 KB | 1.25 KB | Wraps after the last number the wheels show. |
| 061 | Goal Thermometer | Data | done | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 | | | A meter for screen readers. The red line grows in height (a small element, so it stays smooth). |

## The name

An honest note, as asked. "Bragkit" was a good name for portfolio widgets: they exist to show off. It fits less well now. A receipt on a checkout page, a kettle on a loading screen or a 404 poster is not bragging, and a shop owner looking for a coupon component may not guess that a "brag kit" has one. Against that: the name is short, free on npm, already has a mascot (a magpie who collects shiny things, which suits a collection of objects), and "show off your site" still works as a reading.

My view: keep it for the first publish, because the name is not what stops someone installing it, and renaming later is cheap while nobody depends on it. If you want a name that says what it is now, these are free of the "brag" meaning (none checked on npm, domains or trademarks yet):

1. **Curio**: a small, curious object worth collecting. Fits the museum look and Glint best.
2. **Realia**: the word teachers use for real objects brought into a lesson. Says "real objects" exactly; less known.
3. **Knickknack**: friendly and plain; a little long to type.
4. **Tactile UI**: says what it does; generic and hard to own.
5. **Objekt**: short and distinct; the spelling may confuse.

## Where it stopped (28 Nov, usage limit)

Done by 28 Nov: phase 1 fixes, the foundation, 17 new components, the /components pages by category with search, category pages, redirects, review sheet. Done 29 Nov: the review of Coupon and Bank Card, round two (every category has four), the website (landing, theming, docs), the size and preview rework, licensing, CLAUDE.md / PLAN.md / README.

Next, in order:
1. ~~Review Coupon and Bank Card~~ done 29 Nov.
2. ~~Round two~~ done 29 Nov: every category has at least four.
3. ~~Website~~ done 29 Nov.
4. The rest of `EXPANSION-PLAN.md` (11 components left; see PLAN.md). Shopping Bag, Rating Knob and Goal Thermometer were added on 29 Nov. ~~Sizes~~ done 29 Nov.
5. ~~CLAUDE.md, PLAN.md, README, the note on the name~~ done 29 Nov.

## Continued in V3-LOG.md (30 Nov)

Bragkit 3.0 (`V3.md`) finished the 11 components left in this plan, added 40 new ones and regrouped the categories by what you build (ten categories). Its record is `V3-LOG.md`.

## Skipped and ideas for later

- Commits: Cassette, Gauge and Tally Counter went into one commit, and Receipt's registry lines landed in the Price Tag commit.
