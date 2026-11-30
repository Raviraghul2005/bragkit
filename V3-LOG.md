# V3 log

The running record of Bragkit 3.0 (brief: `V3.md`, plan: `V3-PLAN.md`). If a session stops, the next one starts with: "Read V3.md and V3-LOG.md, then continue where you stopped."

## Research (30 Nov 2026)

### What developers use and ask for

Sources: the component lists of shadcn/ui, Radix, HeroUI, Origin UI and 21st.dev; the shadcn/ui changelog (layouts and marketing sections were its most requested addition, which became "Blocks"); the State of React 2024 survey (shadcn/ui went from 20% to 42% use in a year); a count of 111 SaaS home pages by Virlo (107 have a features section, 87 end with a call to action, 43 have an FAQ, about a quarter show pricing on the home page, 79% of pricing pages carry an FAQ); landing page guides from Unbounce, Userpilot and Indie Hackers. No source ranks single components by use, so the ranking below is a judgment from what every kit ships first and what every landing page has.

What every kit ships, roughly in order of how often a real app needs it:

1. **Form controls**: switch, checkbox, radio group, select, slider, input, one-time code input, date picker, file upload, password with strength, tag input, search.
2. **Feedback**: toast, progress, spinner, skeleton, alert, empty state, steps.
3. **Navigation**: tabs, accordion (FAQ), breadcrumb, pagination.
4. **Page sections** (the "blocks" people asked shadcn for): hero, features, pricing with a monthly / yearly switch, FAQ, testimonials, newsletter or waitlist signup, cookie consent, changelog, final call to action.
5. **AI apps** (new in 2025–26 kits): a prompt box, a "thinking" state, a streamed answer, prompt suggestions, a model picker, push to talk.

What we will not make, because it is general UI with no object in it: modal, popover, tooltip, dropdown menu, table, sidebar, breadcrumb, pagination.

### What gets shared

From CodePen picks, 21st.dev, Freefrontend's collections and the posts that travel on X (for example the pull-cord light bulb dark mode toggle, skeuomorphic toggles by Meng To and Alvish, the "egg in a pan" switch, safe-dial code inputs):

- **A physical cause and effect in under three seconds.** Pull, the light goes off. The clip loops well and needs no caption.
- **Weight and sound you can see**: a snap, an overshoot, a bounce, a puff of ink. Things that feel heavy.
- **A surprise at the end**: the ticket pops out, the cookie cracks, the stamp leaves ink.
- **It is a real control.** The shared ones people actually install are switches and inputs, not decorations, because they can put them on their own site the same day.
- What does not travel: decoration with no interaction, slow entrances, anything that needs explaining.

### Our 44, judged honestly

Strongest (needed and memorable): Admission Ticket (the tear), Coupon (the scissors), Price Tag, Receipt, Bank Card, Countdown Clock, Tech Stack Keyboard, Boarding Pass, Map Pin, Now Playing, Envelope, Sticky Note.

Weakest (admired, rarely needed): Kettle, Cassette, Desk Setup, Calling Cards, Signature, Empty Box (plain), Shopping Bag (plain), Contribution Almanac (niche), Head Count, Badge Board. They stay (nothing is removed), but the home page will stop leading with them.

The gap is clear: we have almost no **controls**, **form inputs**, **page sections** or **AI** pieces, which are what people install every week. That is this phase.

## Scores

Need / Wow / Ours, 1 to 5 each. Under 9 is skipped. The full list with objects and moments is in `V3-PLAN.md`.

| Idea | Need | Wow | Ours | Total | Decision |
|---|---|---|---|---|---|
| Pull-chain Lamp (dark mode toggle) | 5 | 5 | 5 | 15 | build |
| Combination Lock (one-time code) | 5 | 5 | 5 | 15 | build |
| Rubber Stamp (copy button) | 5 | 5 | 5 | 15 | build |
| Take-a-Number (waitlist) | 5 | 5 | 5 | 15 | build |
| Vending Machine (pricing) | 5 | 5 | 5 | 15 | build |
| Fortune Cookie (cookie consent) | 5 | 5 | 5 | 15 | build |
| Launch Button (call to action under a safety cover) | 5 | 5 | 5 | 15 | build (my idea) |
| Paper Plane (toast) | 5 | 5 | 5 | 15 | build (my idea, instead of telegram / receipt toast) |
| Light Switch (toggle) | 5 | 4 | 5 | 14 | build |
| Fader (slider) | 5 | 4 | 5 | 14 | build |
| Preset Buttons (radio choice) | 5 | 4 | 5 | 14 | build |
| Gear Shift (segmented control) | 4 | 5 | 5 | 14 | build (instead of points lever: everyone knows a gear stick) |
| Mail Slot (file upload) | 5 | 4 | 5 | 14 | build |
| Rolodex (select) | 5 | 4 | 5 | 14 | build |
| Mailbox (newsletter) | 5 | 4 | 5 | 14 | build |
| Filing Cabinet (FAQ) | 5 | 4 | 5 | 14 | build |
| Tape Measure (progress bar) | 5 | 4 | 5 | 14 | build |
| Metro Line (steps) | 5 | 4 | 5 | 14 | build (my idea: onboarding and checkout steps) |
| Service Bell (notification count) | 5 | 4 | 5 | 14 | build (my idea) |
| Ticker Tape ("thinking") | 5 | 4 | 5 | 14 | build |
| Printout (streamed AI answer) | 5 | 4 | 5 | 14 | build (dot-matrix paper; Receipt stays for shops) |
| Padlock (password strength) | 4 | 4 | 5 | 13 | build |
| Wall Calendar (date picker) | 5 | 4 | 4 | 13 | build (a month grid is what a date picker needs; a tear-off pad shows one day) |
| Wax Seal (like) | 4 | 4 | 5 | 13 | build |
| Folder Tabs (tabs) | 5 | 4 | 4 | 13 | build |
| Label Maker (feature list) | 4 | 4 | 5 | 13 | build (instead of keycaps: the Tech Stack Keyboard already has keys) |
| Marquee Sign (announcement bar) | 4 | 4 | 5 | 13 | build (my idea) |
| Hourglass (loading) | 5 | 4 | 4 | 13 | build |
| Circuit Breaker (error, retry) | 4 | 4 | 5 | 13 | build |
| Telegraph (chat input) | 5 | 4 | 4 | 13 | build |
| Menu Board (pricing, monthly / yearly) | 4 | 4 | 4 | 12 | build (planned) |
| Walkie-Talkie (push to talk) | 3 | 4 | 5 | 12 | build (planned) |
| Radio Dial (model picker) | 3 | 4 | 5 | 12 | build (planned) |
| Magnifier (search) | 5 | 3 | 4 | 12 | build |
| Gift Tags (tag input) | 4 | 4 | 4 | 12 | build |
| Star Stickers (star rating) | 4 | 4 | 4 | 12 | build |
| Cork Board (testimonials) | 5 | 3 | 4 | 12 | build |
| Card Fan (prompt suggestions) | 4 | 4 | 4 | 12 | build |
| Slide Projector (gallery) | 3 | 4 | 5 | 12 | build |
| Passport Stamps | 2 | 4 | 5 | 11 | build (planned) |
| Tick Box (checkbox) | 5 | 3 | 3 | 11 | build |
| Logbook (changelog) | 4 | 3 | 4 | 11 | build |
| Index Cards (skeleton) | 4 | 3 | 4 | 11 | build |
| Caution Barrier (alert banner) | 4 | 3 | 4 | 11 | build |
| Scratch Card | 2 | 4 | 4 | 10 | build (planned) |
| RSVP Card | 3 | 3 | 4 | 10 | build (planned) |
| Piggy Bank | 2 | 4 | 4 | 10 | build (planned) |
| Back Soon Sign | 3 | 3 | 4 | 10 | build (planned) |
| Film Strip | 3 | 3 | 4 | 10 | build (planned) |
| Flap Stats | 3 | 4 | 3 | 10 | build (planned; the split flaps exist, the stats board is new) |
| Balance Scale | 2 | 3 | 4 | 9 | build last (planned; just makes the bar) |
| Hi-fi Knob (value knob) | 3 | 4 | 2 | 9 | skip: the Rating Knob already turns with detents; it moves to Controls |
| Team lanyards | 3 | 3 | 2 | 8 | skip: Name Badge already swings on its lanyard |
| Keycap feature list | 4 | 3 | 2 | 9 | replaced by Label Maker |
| Washing machine loader | 3 | 4 | 3 | 10 | skip for now: Hourglass and Kettle cover loading |
| Polaroid testimonials | 5 | 3 | 2 | 10 | replaced by Cork Board (Polaroid Stack exists) |
| Sticky note / receipt toast | 5 | 3 | 2 | 10 | replaced by Paper Plane (Sticky Note exists) |

## Decisions

- **Recategorise first, not fourth.** The brief's order puts recategorising after the new set, but every new component's `meta.ts` names its category, so the categories have to exist first. Done before the 11 leftovers.

- **More memory for the type files.** At 51 entries tsup's type build ran out of memory. `packages/bragkit/scripts/tsup.mjs` runs tsup with an 8 GB heap; `build`, `sizes` and `scripts/check.sh` use it.
- **Form controls forward their ref** with `forwardRef` (React 18 and 19 both), so the registry test now accepts a component that is an object as well as a function.
- **Checks per commit** (30 Nov, evening). The full check (package and a full site build) takes three to six minutes now, mostly the site build and the type files. From Rolodex on, every commit runs the package type check and all package tests first; the full site build (`scripts/check.sh`) runs every few commits and before the website work. Previews build the package without type files (`BK_NO_DTS=1`, read by `tsup.config.ts`).

- **Launch clips** (30 Nov). `scripts/record-clips.mjs` records each signature moment with Playwright on `/clip/<slug>` (an unlinked page with one component, large, on a plain page), in the installed Edge, at 1080×1080 and 1280×720, light and dark, into `launch-media/`. Dev dependency added: `playwright-core` (reason: the brief asks for Playwright clips; `-core` drives the installed Edge, so no browser download), plus Playwright's own ffmpeg (`npx playwright-core install ffmpeg`), which trims the loading time off the start. Clips are WebM (VP9), the only video format that ffmpeg build writes; `launch-media/README.md` gives the one-line command to turn one into MP4 for X.
- **React Hook Form.** The controls call onChange with a plain value. register() accepts that at run time, but its TypeScript types expect an event, so the docs show Controller (value, onChange and ref line up, in plain JS and TS).
- **The README component list** is now generated from the registry by `scripts/readme-table.mjs --write`, so the counts never drift.

## Components

Scores: the 8 questions in `COLLECTION.md` (1–8), question 9 from `EXPANSION.md` (a stranger's site), then question 10 from `V3.md` (would someone post a 5-second clip of it). Each checked on `/sheet/<slug>`: three scales, light and dark, two other sites (another font, accent and radius), a 320px column.

| No. | Component | Category | Scores (1–10) | Notes |
|---|---|---|---|---|
| 026 | Scratch Card | Shop | 4.5 4.5 4.5 4.5 4.5 5 5 4.5 4.5 4.5 | The silver is a canvas; a CSS panel of the same size shows until it paints, so nothing jumps. A button scratches it all off for keyboards. |
| 031 | RSVP Card | Forms | 4.5 4.5 4.5 4.5 4.5 5 5 4.5 4.5 4 | Real radio buttons. First round put the stamp over "You're invited"; the answers are now a list and the stamp lands beside them. The stamp only thumps when the visitor chooses, not on load. Shared `.bk-inked` mask in `base.css` for stamped ink. |
| 036 | Piggy Bank | Shop | 4.5 4.5 4.5 4.5 4.5 5 5 4.5 4.5 4 | Plain is piggy-bank pink, the object's own colour; --bk-accent repaints the glaze. The coin drops behind the pig's back, so it vanishes into the slot. Fixed in passing: the review sheet's light rows now pass their theme, so they stay light when the site is dark. |
| 038 | Menu Board | Landing | 4.5 4.5 4.5 4.5 4.5 5 5 4.5 4.5 4 | One redesign round: on another site with a dark accent the featured row and the chosen tab were hard to read on the black felt. Featured letters are now the accent mixed with white, and the chosen tab is a cream peg with an accent dot. Prices are announced politely when they change. |
| 040 | Passport Stamps | Events | 5 5 4.5 4.5 4.5 5 5 4.5 4.5 4.5 | Four stamp shapes and three inks (navy, red, green), the object's own; setting --bk-accent stamps them all in one colour, so a brand can keep one accent. Tilt is fixed per position, so server and browser agree. |
| 047 | Walkie-Talkie | AI apps | 4.5 4.5 4.5 4.5 4.5 5 5 4 4 4.5 | Round one was too wide and short, more radio than handset; now taller and narrower. A faint rim keeps the graphite body visible on a black page. It lets go when the pointer is lost or the window blurs, so the key never sticks. Records nothing itself. |
| 048 | Back Soon Sign | Feedback and status | 4.5 4.5 4.5 4.5 4.5 5 5 4.5 4.5 4 | The string first crossed into an X; now it peaks at the hook. Hands sweep from twelve on view; the time is read as text. |
| 055 | Radio Dial | AI apps | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 4.5 | Real radio buttons in a radio group; drag picks the nearest station. The needle first ran through the chosen name; it now stops above the names. The knob turns with the needle. |
| 056 | Film Strip | Media | 4.5 4.5 4.5 4.5 4 5 4.5 4.5 4.5 3.5 | A scrolling region with snap points, so touch and trackpads behave as usual; mouse drag added on top, and a drag never opens a frame's link. Frames without a picture show one of five drawn scenes. The quietest of the leftovers. |
| 059 | Flap Stats | Data | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 4.5 | Reuses the shared split-flap cells. The rattle starts before the first paint (layout effect), so the real number never flashes and then scrambles; screen readers only hear the final value. |
| 060 | Balance Scale | Data | 4.5 4.5 4.5 4.5 4.5 5 5 4.5 4.5 4 | Steel, not brass (brass stays for plates and medals). The pans counter-turn with the beam on the same spring, so they always hang straight. The cords first met at the dish; now they hang from the beam ends. |
| 062 | Pull Chain | Controls | 5 5 4.5 4.5 5 5 5 4.5 4.5 5 | A real checkbox with the switch role, kept off screen; the knob is the visible handle. Drag past 22px and let go to switch, or click. The chain springs back from where it was let go; the lamp swings and the bulb flickers on. A mouse pull no longer shows the keyboard focus ring. On the site it will switch the site theme (website step). |
| 063 | Combination Lock | Forms | 5 5 4.5 4.5 4.5 5 5 4.5 4.5 5 | One real input (inputmode numeric, autocomplete one-time-code) lies invisible over the rollers, so typing, paste and phone code suggestions all work. Round one looked like a suitcase handle; the shackle is now narrower and taller over a deeper body, like a padlock. The yellow ring marks the roller the next digit goes into and goes away when the code is complete. `code` checks in the browser for demos only; real apps pass `status`. |
| 064 | Rubber Stamp | Forms | 5 5 4.5 4.5 4.5 5 5 4.5 4.5 5 | One button. Copying moved to `internal/copy.ts` (Clipboard API, then the hidden-field way). The ink appears at the moment the stamp lands (a stepped delay), and the paper is clean again after resetAfter. If copying fails it stamps "Not copied" in grey. |
| 065 | Take a Number | Landing | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 5 | A real form: email field (required, autocomplete email, labelled), submit button, error line as an alert. onJoin returns the place in line; `action` (made safe) gives a plain form post. Round one: the number wrapped and the ticket sat in front of the machine; now it stays on one line and comes out from under the lip. |
| 066 | Vending Machine | Landing | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 5 | Real radio buttons behind the price tags. The falling packet is a separate copy that drops out of sight behind the glass while the one on the coil stays (the next in line); the card lands in the tray half a second later. Starts with the second plan in the tray so the features are readable without a click. |
| 067 | Fortune Cookie | Landing | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 5 | Both choices crack the cookie, and both buttons are the same size, Decline first: no dark pattern. onChoice comes at once, onDone after the fortune is read. Round one looked like two blobs and the slip hid the halves; redrawn as a crescent cookie, the halves fall apart below the slip. |
| 068 | Launch Button | Landing | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 5 | Two real buttons: the cover (aria-pressed) and the launch button, which is out of the tab order and inert while covered. The cover is a 3D hinge (rotateX with perspective on the plate). href goes there after the button lights, through safeHref. |
| 069 | Paper Plane | Feedback and status | 5 5 4.5 4.5 4.5 5 5 4.5 4.5 5 | Clip-path unfolds the note from a crumple to a sheet; the fold creases stay printed on it. It flies away upward, not to the right, so a toast at the right edge never makes a phone scroll sideways. Auto-close pauses on hover and focus. A fallback timer finishes the phase if animations never run. |
| 070 | Light Switch | Controls | 4.5 4.5 4.5 4.5 5 5 5 4.5 5 4 | A real checkbox with the switch role covers the plate (44px target) and is labelled by the visible text, so clicking the words works. The rocker snaps with an overshoot; the lamp glows in the accent. Quiet by design: it fits a settings list. |
| 071 | Fader | Controls | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 4.5 | A real range input lies over the slot with a thumb the size of the cap, so every input method and the form work natively. The cap and the level line trail by 140ms, which reads as weight. The readout is the spoken value. |
| 072 | Preset Buttons | Controls | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 4.5 | Real radio buttons in a labelled group. The key that was down replays a pop-up spring when another is pressed. Two to six short labels. |
| 073 | Gear Shift | Controls | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 4.5 | Real radio buttons placed round an arc gate; the lever leans with a springy overshoot and the knob drops into the notch (a short squash) on arrival. Labels sit outside the knob's reach. |
| 074 | Mail Slot | Forms | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 4.5 | A real file input behind the door; dropped files are copied into it so a plain form sends them. The flap lifts while a file is dragged over. Checked by pausing the animation at set times, because the hidden browser pane draws no frames. |
| 075 | Rolodex | Forms | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 4.5 | A listbox with aria-activedescendant; arrows, Page Up / Down, Home / End and typing letters (typeahead) flip through the cards, faster for long jumps. A hidden input sends the value. |
| 076 | Mailbox | Landing | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 4.5 | A real form like Take a Number. The door drops open as the letter slides in, then the flag swings up 0.7 s later with a spring. A visitor who subscribed before sees the flag up with no motion. Errors are ink, not red, for contrast on dark pages. |
| 077 | Filing Cabinet | Landing | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 4.5 | The accordion pattern: question buttons in headings with aria-expanded, answers as labelled regions. Only drawers the visitor opens slide; the one open at load is just open. |
| 078 | Tape Measure | Feedback and status | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 4.5 | A progressbar with a spoken value. The scale is printed along the full length (container query units) so the numbers stay put while the tape runs out; the hook rides the end. At 100% the lock clicks down red. Round one collapsed in a shrink-to-fit box; it now has a set width of 20em, never wider than its container. |
| 079 | Metro Line | Feedback and status | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 4.5 | An ordered list in a nav with aria-current="step"; finished stations say "done" to screen readers and become buttons only when onStep is given. The train and the filled line move on the same easing, so the train pulls the colour along. |
| 080 | Service Bell | Feedback and status | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 4.5 | One button named with the count. It rings by itself when count goes up, so a new notification is seen without sound; the tag flips to the new number. 99+ above max. |
| 081 | Ticker Tape | AI apps | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 4.5 | A server component (no script): CSS spins the type wheel and feeds the tape while active. The status line is a status message; with reduced motion the tape stands still and the words still change. Plain base is a muted navy, not purple. |
| 082 | Printout | AI apps | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 4.5 | Green-bar continuous paper with feed holes cut to the page colour. An article marked aria-busy while streaming, so screen readers wait. An answer already there prints in with stepped clip-paths, paragraph by paragraph. Plain text; your own markdown can go inside. |
| 083 | Padlock | Forms | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 4.5 | A real password input (new-password, minLength) with a show / hide toggle and a strength word linked to it. The shackle lowers a notch per step and clicks shut at 4. The built-in score is only a hint; score takes your own checker. Strong is blue by default, because green is kept for live data. |
| 084 | Wall Calendar | Forms | 5 5 4.5 4.5 4.5 5 5 4.5 4.5 4.5 | A grid of real buttons with full-date names and one in the tab order; arrows, Page Up / Down, Home / End. Days are "YYYY-MM-DD" strings, never Date objects, so time zones cannot shift them. The month shows only once the browser knows today when nothing is chosen (a blank page of the same size first). The keys read the focused day from the event, so they are never a render behind. |
| 089 | Hourglass | Feedback and status | 4.5 4.5 4.5 4.5 4.5 5 5 4.5 4.5 4.5 | A server component: clip-path bulbs, CSS sand and a turn at the end of each run, seamless because the glass is symmetrical. With progress it is a progress bar and does not turn. With reduced motion it stands half run. |
| 090 | Circuit Breaker | Feedback and status | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 4.5 | One button that says what it does. Flipping it calls onRetry and shows retrying until your code sets status; a status that returns to tripped clacks the lever down again. Note: on the site demo nothing answers the retry, so it stays retrying until reload. |
| 085 | Wax Seal | Forms | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 4.5 | A toggle button (aria-pressed) named with the count. The wax squashes out under the seal; unpressing lifts it away. count is the number for the loaded state, so the seal never double counts. |
| 086 | Folder Tabs | Landing | 4.5 4.5 4.5 4.5 4.5 5 5 4.5 4.5 4 | The tabs pattern with automatic activation and a roving tab stop. Inactive tabs sit lower and darker, as folders further back; the open tab is the same paper as the folder. The new folder is pulled up and dropped in front. Plain is manila; other tones repaint the paper. |
| 091 | Telegraph | AI apps | 4.5 4.5 4.5 4.5 4.5 5 5 4.5 4.5 4 | A form with a labelled textarea and a submit key; Enter sends, Shift + Enter breaks the line, and it waits while an input method composes. The first letters go out in real Morse along the bottom of the form. The key is off while the form is empty. |
| 087 | Label Maker | Landing | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 4.5 | Glossy tape in the accent with raised pale letters (two text shadows). The tape feeds out in one step per letter, each label after the letters before it, so the list punches in like one long run of the machine. |
| 088 | Marquee Sign | Landing | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 5 | Two sets of bulbs drawn as gradients, lit in turn with a two-step animation, so the light chases with no script. A labelled aside; a link when href is safe; a close button only with onClose. |
| 092 | Magnifier | Forms | 4.5 4.5 4.5 4.5 4.5 5 5 4.5 4.5 3.5 | A search form with a labelled search input. A hidden copy of the text measures where it ends; the lens slides there and shows the last letters enlarged round its centre, like optics. Round one floated above the line and hid the word; the lens now sits on the line. |
| 093 | Gift Tags | Forms | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 4.5 | Enter or comma adds, Backspace on an empty field removes the last, each tag has a named remove button; changes are announced; duplicates ignored; a hidden input sends the tags joined by commas. A new tag swings in a damped arc and ends at its own small tilt. |
| 094 | Star Stickers | Forms | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 4.5 | Real radio buttons named "3 of 5 stars". Only the stars added by a choice peel and stick, one after another; the ones already down stay still. Die-cut outlines show where the rest go. |
| 095 | Cork Board | Landing | 4.5 4.5 4.5 4.5 4.5 5 5 4.5 4.5 4 | A server component: figures with blockquote and figcaption in a named section; each note lifts on hover and on keyboard focus. The demo quotes are about an invented bakery, never about Bragkit, so they cannot pass for real testimonials. |
| 096 | Card Fan | AI apps | 4.5 5 4.5 4.5 4.5 5 5 4.5 4.5 4.5 | A labelled group of real buttons. Round one overlapped the cards so only the top one could be read; now narrower cards are set apart sideways with a gentler turn, and the text stays on the part of each card that shows. A picked card flies up and is dealt back. |
| 101 | Slide Projector | Media | 4.5 4.5 4.5 4.5 4.5 5 5 4.5 4.5 4 | A carousel region with real buttons and arrow keys; position and caption announced politely. The screen blinks dark for a frame and the slide clacks in from the side; the tray turns one notch per slide. Four drawn scenes for slides without a picture. |
| 097 | Tick Box | Controls | 4.5 4.5 4.5 4.5 5 5 5 4.5 5 3.5 | A real checkbox over the printed box, with a 44px target and the label and description linked. The tick is one stroke drawn with stroke-dashoffset, bigger than the box like a real pen tick; its ink mixes toward the text colour so it reads on dark pages. The quietest of the set, on purpose. |
| 098 | Logbook | Landing | 4.5 4.5 4.5 4.5 4.5 5 5 4.5 4.5 4 | All text is in the page from the start; only the newest entries (fresh) type in with stepped clip-paths, line after line. Round one had ruled lines that ran through the type; now just the red margin. |
| 099 | Index Cards | Feedback and status | 4.5 4.5 4.5 4.5 4.5 5 5 4.5 4.5 3.5 | aria-busy while loading, one Loading announcement, blank cards hidden from screen readers. A soft sweep runs along the pencil lines; when loading turns false the words are written in card after card. |
| 100 | Caution Barrier | Feedback and status | 4.5 4.5 4.5 4.5 4.5 5 5 4.5 4.5 4 | A status (or alert) that swings down from upright on its post, and lifts away when dismissed or when open turns false. Only the stripes take the accent, so the message stays black on white for contrast. |

## Sizes (30 Nov)

Each new component imported alone, minified and gzipped, without React (`npm run sizes -w bragkit`). The largest JavaScript is Wall Calendar at 2.22 KB; all 51 are under 2.5 KB. All the CSS together (`bragkit/styles.css`, 95 components) is 60.75 KB gzipped; one component's CSS is 1 to 2 KB.

| No. | Component | JS gzip | CSS gzip |
|---|---|---|---|
| 026 | Scratch Card | 1.67 KB | 1.00 KB |
| 031 | RSVP Card | 1.17 KB | 1.24 KB |
| 036 | Piggy Bank | 1.39 KB | 1.08 KB |
| 038 | Menu Board | 1.30 KB | 1.15 KB |
| 040 | Passport Stamps | 1.25 KB | 0.99 KB |
| 047 | Walkie-Talkie | 0.87 KB | 1.20 KB |
| 048 | Back Soon Sign | 1.26 KB | 1.26 KB |
| 055 | Radio Dial | 1.24 KB | 1.29 KB |
| 056 | Film Strip | 1.44 KB | 1.17 KB |
| 059 | Flap Stats | 1.19 KB | 0.50 KB |
| 060 | Balance Scale | 1.16 KB | 1.19 KB |
| 062 | Pull Chain | 1.19 KB | 1.56 KB |
| 063 | Combination Lock | 1.36 KB | 1.14 KB |
| 064 | Rubber Stamp | 1.21 KB | 1.13 KB |
| 065 | Take a Number | 1.34 KB | 1.40 KB |
| 066 | Vending Machine | 1.48 KB | 1.71 KB |
| 067 | Fortune Cookie | 1.20 KB | 1.13 KB |
| 068 | Launch Button | 0.98 KB | 1.33 KB |
| 069 | Paper Plane | 1.10 KB | 1.09 KB |
| 070 | Light Switch | 0.80 KB | 0.88 KB |
| 071 | Fader | 0.96 KB | 1.13 KB |
| 072 | Preset Buttons | 0.95 KB | 0.83 KB |
| 073 | Gear Shift | 1.13 KB | 1.13 KB |
| 074 | Mail Slot | 1.28 KB | 1.36 KB |
| 075 | Rolodex | 1.79 KB | 1.18 KB |
| 076 | Mailbox | 1.13 KB | 1.47 KB |
| 077 | Filing Cabinet | 0.88 KB | 1.09 KB |
| 078 | Tape Measure | 1.01 KB | 1.06 KB |
| 079 | Metro Line | 0.78 KB | 0.76 KB |
| 080 | Service Bell | 0.81 KB | 1.05 KB |
| 081 | Ticker Tape | 0.53 KB | 0.88 KB |
| 082 | Printout | 0.96 KB | 0.85 KB |
| 083 | Padlock | 1.35 KB | 1.03 KB |
| 084 | Wall Calendar | 2.22 KB | 1.29 KB |
| 085 | Wax Seal | 0.91 KB | 0.99 KB |
| 086 | Folder Tabs | 1.11 KB | 0.97 KB |
| 087 | Label Maker | 0.96 KB | 0.66 KB |
| 088 | Marquee Sign | 0.83 KB | 0.98 KB |
| 089 | Hourglass | 0.67 KB | 1.01 KB |
| 090 | Circuit Breaker | 0.82 KB | 1.09 KB |
| 091 | Telegraph | 1.26 KB | 1.16 KB |
| 092 | Magnifier | 0.98 KB | 0.87 KB |
| 093 | Gift Tags | 1.35 KB | 1.03 KB |
| 094 | Star Stickers | 1.15 KB | 0.82 KB |
| 095 | Cork Board | 0.82 KB | 0.86 KB |
| 096 | Card Fan | 0.76 KB | 0.82 KB |
| 097 | Tick Box | 0.83 KB | 0.68 KB |
| 098 | Logbook | 1.08 KB | 0.75 KB |
| 099 | Index Cards | 0.81 KB | 0.73 KB |
| 100 | Caution Barrier | 0.84 KB | 0.81 KB |
| 101 | Slide Projector | 1.32 KB | 1.49 KB |

## The website (30 Nov, evening)

- **Hero.** The frames on the rail are now the most shareable new objects: Take a Number (with Glint in shades on top), Rubber Stamp, Combination Lock, and the Pull Chain hanging on its own cord. The hero lamp is wired to the site: pull it and the whole site switches to dark or light (the same `data-theme` as the nav switch, saved the same way). The line under the headline names the new objects. The marquee names new components first.
- **Ten category cases** on the home page, with a new object peeking out of each (the lamp for Controls, the lock for Forms, the ticket machine for Landing page and so on). The heading counts them ("Ten categories").
- **`/build`, "Build a page"**: a sample landing page for an invented bakery app, made only of Bragkit components: a Marquee Sign announcement, a nav with the Pull Chain (it switches the site theme), a Take a Number waitlist hero, Label Maker features, Vending Machine pricing, Cork Board quotes, a Filing Cabinet FAQ, a Mailbox newsletter and a Fortune Cookie banner in the corner. Each part has a small tag naming its component and linking to it. Linked from the nav.
- **Component pages** need no change: they come from the registry. On the Pull Chain's own page the lamp switches the site theme too.
- **Docs**: a "Real inputs underneath" section on controls and forms, with plain-form and React Hook Form (Controller) examples.
- **FAQ**: the category answer lists the new kinds, and a new "Do the controls work in my forms?".
- **README**: the intro names the new objects; the component list is generated from the registry (95 components, ten categories).
- **`/clip/<slug>`**: an unlinked page with one component, large, for recording clips.

## Skipped and ideas for later

- From the scores: a separate Hi-fi Knob (the Rating Knob covers it), team lanyards (Name Badge), keycap features (replaced by Label Maker), a washing-machine loader (Hourglass and Kettle cover loading), polaroid testimonials (replaced by Cork Board), sticky-note and receipt toasts (replaced by Paper Plane).
- Not done in this job: a check in Safari and Firefox and with a screen reader, a vertical fader, a two-thumb range fader, a time picker on the Wall Calendar, a search box in the Rolodex, and a demo on the Circuit Breaker's page that answers its retry.
- The site demo of a few components waits on a prop the page never changes (Index Cards stays loading, Circuit Breaker stays retrying after a flip). Their props panels can flip loading and status by hand.

## Where it stopped (30 Nov, night)

Done: research and scores; categories regrouped by what you build (ten); the 11 left from 2.0; 40 new components; the website (hero, categories, Build a page, docs, FAQ, README); launch clips; CLAUDE.md, PLAN.md and the 2.0 files updated. Not published to npm.

Next, in order: 1) the owner publishes to npm; 2) MP4s of the best clips for X; 3) a real-device and screen reader pass on the controls; 4) the ideas above.
