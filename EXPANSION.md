# Bragkit 2.0 — from portfolio widgets to tactile components for any website

> Done. The next brief is `V3.md` (Bragkit 3.0, 30 Nov 2026), which changed the categories; this file is kept as written.

You are the lead designer and engineer of Bragkit. This is a very long, autonomous job. I have a high usage limit and I want you to keep going for as long as you can. Read this whole prompt first, think hard, make a plan, then build without stopping to ask me questions. When something is unclear, make the most reasonable decision, write it in `EXPANSION-LOG.md`, and keep going.

Before anything else, save this prompt as `EXPANSION.md` in the repo root, so a later session can reread it. Then read `CLAUDE.md`, `PLAN.md`, `COLLECTION.md` and `COLLECTION-LOG.md`. Everything in them still applies unless this prompt changes it. At the end, update all of them to match.

---

## 1. The change in direction

Today Bragkit is 15 React components for developer portfolios. That niche is too small. We are widening it.

**What we are NOT doing:** becoming another general UI kit (buttons, inputs, modals, generic chat bubbles). That space is owned by shadcn/ui, Magic UI, Aceternity, HeroUI, Origin UI and 21st.dev. We would lose.

**What we ARE doing:** keeping what makes Bragkit special and taking it to many kinds of websites and apps. Bragkit's identity is: **every component is a real-world object you can touch.** A door sign that flips. A departures board. A keyboard you can press. A ticket you can tear. Lit from above, standing on its own shadow, reacting when touched. Nobody else does this well across many fields. That is our position:

> Bragkit: components that feel like real objects. For any site that wants to feel alive.

The existing 15 portfolio components stay. They become one category among many.

---

## 2. Phase 1: Audit and plan (do this first, write it down)

1. Write a short state report at the top of `EXPANSION-LOG.md`: what exists, what the site shows, whether the build and tests pass.
2. Run the site and screenshot it at 1440, 1024 and 390px, light and dark. Judge it honestly.
3. Fix these known problems as part of this job:
   - The npm install line does not work yet because the package is not published. Do not publish, but make sure everything is ready for `npm publish`.
   - Counters (Stats Plaque, Head Count, Status Card) start at 0 and animate in on scroll, so a fast scroll shows zeros. Make the resting state always show the real value; the animation should play from an earlier state only when it can.
   - The site has no dark mode switch, though the components do. Add one.
   - Remove the old leftover CSS listed in `PLAN.md` (`.floor-*`, `.np-*`, `.deck`, `.mini`, `.soon`).
   - Replace the real "My World 2.0" album cover in the website's Now Playing demo with the drawn sleeve. No real album art or photos of real people anywhere. (Owner: delete this line if you want to keep the cover.)
4. Then write `EXPANSION-PLAN.md`: the final category list, every new component you will build (name, object, signature moment, key props, category), and the build order. Think hard here. This plan is the most important thing you will write.

---

## 3. Categories

Group all components into clear categories. These are the starting point; merge, split, rename or add categories if you find a better grouping, and explain why in the log. Each category should hold at least 4 components before it appears on the site.

| Category | Who it is for | Seed ideas (replace with better ones if you can) |
|---|---|---|
| **Personal** (the existing 15) | Portfolios, personal sites, link-in-bio | Keep and polish the current set |
| **Progress and rewards** | Learning apps, habit trackers, games, communities | Streak tiles, trophy pins, XP odometer, level-up stamp, badge board, achievement unlocked medal, progress jar filling up |
| **Events and tickets** | Conferences, meetups, launches, waitlists | Admission ticket you tear, lanyard name badge, countdown flip clock, schedule departures board, RSVP stamp, seat map |
| **Commerce** | Online shops, product pages, checkouts | Price tag on a string, receipt printer, coupon you tear off, shopping bag that fills, stock "only 3 left" shelf, gift card that flips |
| **Payments and money** | Fintech, billing, pricing pages | Credit card that flips, coin stack, piggy bank, invoice, pricing as tickets or menu boards |
| **Travel and places** | Booking, travel blogs, location pages | Boarding pass, passport stamps, luggage tag, postcard, map pin on a cork board |
| **Messages and feedback** | Notifications, toasts, forms, AI and chat apps | Sticky note toast, stamped "sent" envelope, typewriter text reveal, receipt-printer AI answer, walkie-talkie voice button, rating with physical switches |
| **Status and empty states** | Any app: 404, loading, maintenance, onboarding | "Closed" door sign 404, "Back in 5 min" sign, lost-and-found tag, loading kettle, onboarding checklist on a clipboard, sleeping Glint |
| **Music and media** | Players, podcasts, galleries | Record player, cassette tape, radio dial, film strip, polaroid wall |
| **Data and counters** | Dashboards, landing page stats | Odometer, split-flap stats board, analog gauge, tally counter, vote counter |

Aim for **at least 40 new components** across the categories, more if your usage allows. If time is short, finish fewer at full quality rather than many at half quality. Build in this order:

1. The fixes from phase 1
2. The foundation changes in section 4
3. Two or three components per category, so every category has some content early
4. Then fill each category to at least 4, starting with the categories you think people will want most
5. Then keep going as far as you can

---

## 4. Built to fit any website

These components now go into shops, SaaS apps, AI products and school projects, not just portfolios. They must drop into any site and look like they belong there.

- **Neutral by default.** The default look must sit comfortably on a plain white or plain dark site. The candy tones and brass are options, not requirements.
- **Theming by CSS variables.** Every colour, radius, font, shadow and size is a `--bk-*` variable. Add a simple "match my brand" path: setting `--bk-accent`, `--bk-font-sans` and `--bk-radius` should carry across every component.
- **Same props everywhere.** Every component takes `size`, `theme`, `tone`, `className`, `style` and `id`, plus its own data props. Keep naming consistent across categories (`title`, `label`, `value`, `href`, `onChange`, and so on).
- **Works with real data.** Components take plain props and callbacks (`onClick`, `onComplete`, `onChange`), so developers connect them to their own state and APIs. No built-in fetching except optional helpers for public, keyless APIs.
- **Works everywhere.** Server rendering safe, no hydration mismatch, no layout shift, `"use client"` only where needed, React 18 and 19, no runtime dependencies beyond React.
- **Accessible.** Keyboard, focus ring, 4.5:1 contrast, real buttons and links, `aria-*` where needed, and fully calm with reduced motion (the resting state is always the finished state).
- **Small.** Keep each component under about 4 KB gzipped of JS. Record real sizes in the log.
- **Text is replaceable.** No hardcoded English inside components except defaults that can be overridden through props, so people can translate them.
- The existing rules still hold: one real-world object per component, one signature moment, `bk-` prefixes, a registry entry (`meta.ts`) and a test for each.

---

## 5. Design and quality bar

Use the design language already in `CLAUDE.md` and `COLLECTION.md` (one light from above, soft layered shadows, springy motion, restraint with colour, Archivo and IBM Plex Mono, plain words). For every new component:

1. **Name the object first.** If you cannot say what real-world object it is, it is not ready.
2. **One signature moment**, done perfectly, smooth at 60 fps.
3. **Score it** after building: render it at S, M and L, light and dark, at 390px wide, on a white page and on a dark page, and with a custom `--bk-accent`. Screenshot it and score it 1 to 5 on the 8 questions in `COLLECTION.md`, plus one new question: **"Would this look right on a stranger's website that is not in our style?"** Anything under 4 gets redesigned, up to two rounds. Record scores in the log.

Never: emoji as icons, neon glows, glassmorphism everywhere, bold headlines, more than one accent per component, fake testimonials, fake stats presented as real, third-party logos (except the existing allowed ones), real album art, photos of real people, or copies of anyone else's artwork.

---

## 6. Update the website for the new direction

- **Landing page:** rewrite the message from "for your portfolio" to "components that feel like real objects, for any website". Keep the strong parts (hanging frames hero, brass plate, golden ticket, blue footer, Glint). The hero should show objects from several categories, not only portfolio ones. Add a section that shows the categories, each with a short line and two or three live examples. Keep the copy plain and direct, as `CLAUDE.md` says.
- **All components page:** group by category with a filter row, plus a search box that matches names and categories. Show the count per category.
- **Category pages:** `/components/[category]` with a one-line description of who it is for and every component in it.
- **Component pages:** keep the current room pages (preview, props panel, code, props table). Add a "Use it for" line naming real use cases, and "Related components" from the same category.
- **"Make it match your site" page:** a live demo where the visitor picks an accent colour, font and corner radius, and a set of components restyles instantly. Show the CSS they need to copy.
- **Docs:** update for categories, theming and the shared props.
- **Nav, footer, README, meta tags and page titles:** update everywhere to the new message.
- Keep old links working: if you change URLs (for example `/exhibits` to `/components`), add redirects.

**The name:** keep the package name `bragkit` and the brand for now. Do not rename anything. In the log, write a short honest note on whether "Bragkit" still fits the wider direction, with 3 to 5 alternative names if you think it does not. I will decide later.

---

## 7. How to run this job

- Work in order: audit, fixes, plan, foundation, first 2–3 components per category, fill categories, website updates, docs, then more components.
- Update the website as categories fill up, not only at the very end, so the site is always in a good state.
- **Commit after every finished component**, with a clear message like "Add Boarding Pass (Travel)". Run the build and tests before each commit. Never leave the build broken.
- **Git rule:** never add "Co-Authored-By", "Generated with Claude Code" or any Claude attribution to commit messages or pull requests. Commits are by the repo owner only.
- Keep `EXPANSION-LOG.md` updated as you go: decisions, scores, sizes, what was skipped, and ideas for later. If the session ends, the next session continues with: "Read EXPANSION.md and EXPANSION-LOG.md, then continue where you stopped."
- Do not publish to npm. Do not change Vercel settings; normal git pushes are fine if the repo is already connected.
- Do not add runtime dependencies. Dev dependencies need a reason in the log.

---

## 8. When you stop

Update `CLAUDE.md`, `PLAN.md` and the README to describe the new direction and structure. Then give me a short report in plain, simple words (I find jargon hard to follow):

1. A table of every component: name, category, status (done / partial / skipped), score, and where to see it on the site
2. The final category list and why it is grouped that way
3. What you changed on the website
4. Your honest note on the name
5. What is left, in priority order
6. Anything I need to do myself
