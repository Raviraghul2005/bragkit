# Bragkit — the honest quality pass

You are the lead designer, engineer and QA tester of Bragkit. This is a long, autonomous job. Read this whole prompt, think hard, then work without stopping to ask me. When unsure, decide, write why in `QUALITY-LOG.md`, and continue.

First save this prompt as `QUALITY.md` in the repo root. Then read `CLAUDE.md`, `PLAN.md`, `V3.md`, `V3-LOG.md`, `V3-PLAN.md` and every component folder in `packages/bragkit/src/exhibits/`. All existing rules still apply unless this prompt changes them.

Do NOT publish to npm. Do NOT add new components in this job. This job is about making what exists genuinely good and genuinely usable.

---

## 0. The problem, in the owner's words

- Many components would never be used on a real website. They don't fit.
- Some don't make sense at all. A component should make sense just by looking at it.
- Everything needs rigorous testing.
- Every component needs its own personalised options, not the same general options for all.
- The colour options only look good in the original colour. **The fix is NOT removing colour options. The fix is making every colour look great.**
- Think from a human's point of view.

### The example that shows the core problem: the Menu Board pricing

The pricing component is a dark café letter board in a wooden frame, with "PRICING" at the top, a monthly/yearly toggle, and three plans as menu lines with dotted leaders. The owner said he would never use it on his own site. He's right, because:

- There are no buttons, so a visitor cannot choose a plan. It fails its one job.
- One short line per plan; no feature list to compare.
- The recommended plan is just yellow text, with no clear "Most popular".
- The yearly toggle shows no saving.
- A single narrow column with dotted leaders reads as a restaurant menu, not SaaS pricing.
- A dark wood board clashes with most websites; all caps hurts reading.
- It includes its own section heading, which sites always write themselves.
- Missing standard options: enterprise / "Contact us", per-seat pricing, currency, old price struck through.

**Root cause: the agent started from the object instead of the job.** This same mistake is probably in many components. Find it everywhere.

---

## 1. The new top rule: convention first, object second

From now on this rule is above every other design rule in `CLAUDE.md`. Add it there.

> Start from what the best real websites do for this job. Build that structure with every working part. Then add the real-object feel as the **finish** (materials, edges, texture, light) and **one** small moment of delight. The object must never remove, hide or replace a part people need.

In practice:

- **Layout and structure follow convention.** Pricing is plan cards side by side (stacked on phone). FAQ is a list of questions that expand. A toast sits in a corner and disappears. A code input is a row of boxes. Keep the shape people already know.
- **The object lives in the details.** A paper-ticket edge on a plan card, a brass "Most popular" medal, prices that flip like an airport board when switching to yearly. Not a whole wooden letter board.
- **It must fit a stranger's site.** Default look: light or neutral surfaces, normal readable text (no all caps for body), the site's own font through `--bk-font-sans`, no heavy frames, no giant floating shadows. It should sit inside a clean SaaS page without looking like a toy.
- **No built-in section headings.** Components never include "PRICING", "FAQ" etc. Sites write their own. Optional `title` only where a real convention exists.
- **Two finishes per component.** Add a `finish` prop:
  - `"subtle"` (the default): convention-first, the object shows in small touches, fits any site
  - `"full"`: the showpiece version with more of the object, for portfolios and landing heroes
  Both must do the full job. Both must look great.

---

## 2. Phase 1: Research real websites (per component, before touching it)

For each component's **job** (not its object), study how real, well-designed websites do it. Use web search and fetch pages; look at sites like Stripe, Linear, Vercel, Notion, Figma, Raycast, Framer, Shopify, Apple, GitHub, Airbnb, and well-known UI kits (shadcn/ui, Radix, Headless UI, Tailwind UI, HeroUI). Look at at least 8 examples per job.

Write an **anatomy checklist** for each job in `QUALITY-LOG.md`:

- **Must have**: parts nearly every good example has (for pricing: plan name, price, billing period, short description, feature list with ticks, a button per plan, highlighted recommended plan, monthly/yearly toggle with saving shown)
- **Often has**: common extras (for pricing: enterprise "Contact us", per-seat price, struck-through old price, "billed yearly" note, footnote)
- **Common mistakes** to avoid
- **Where it sits on a page**, and how wide and tall it usually is

Starting points to check and complete (do your own research; this is not the full list):

| Job | Must-have parts |
|---|---|
| Pricing | Plan cards side by side, price + period, feature ticks, button per plan, "Most popular", billing toggle with saving |
| FAQ | Question list, expand/collapse, one or many open, keyboard, links inside answers |
| Toast | Corner position, icon + message, optional action and close, auto-hide with pause on hover, stacking |
| Toggle / switch | Clear on/off state, label, works with Space, form value |
| Code / OTP input | Boxes per digit, paste the whole code, auto-advance, backspace goes back, error state, mobile number keyboard |
| File upload | Click or drag, file type and size limits shown, progress, list of files with remove, errors |
| Testimonials | Quote, name, role/company, avatar, optional rating, grid or carousel |
| Newsletter signup | Email field, one button, success and error states, privacy line |
| Cookie banner | Short text, Accept, Reject (equally easy), Settings, remembers choice |
| Tabs | Tab row, active state, arrow keys, panels |
| Slider | Track, thumb, value shown, min/max, steps, keyboard |
| Date picker | Input + calendar, keyboard, min/max, locale formats |
| Chat input (AI) | Growing text box, send button, Enter to send, Shift+Enter new line, disabled while sending, attach (optional) |

Do the same for every other component, including the portfolio ones (Now Playing, Local Time, Status Card…): what do real portfolio sites show, and in what shape?

---

## 3. Phase 2: The human audit (every component, no exceptions)

Compare each component against its anatomy checklist, then judge it as three real people:

| Person | What they ask |
|---|---|
| **A developer** building a real product | "Would I put this on my site? Does it have every part I need? Will it fit my brand?" |
| **A visitor** to that site | "Do I understand what this is in 2 seconds? Can I do what I came to do?" |
| **A designer** | "Does it look well made, fit a modern site, hold up in other colours, dark mode and on a phone?" |

Run two checks on every component:

1. **The 5-second test.** Take a screenshot of the default component. Give it to a fresh subagent that has no context (no file names, no prop names). Ask: "What is this? What is it for? What would you click?" If it cannot answer correctly, the component fails.
2. **The side-by-side test.** Put our component next to the same job from a top real site (rebuilt plainly). Ask honestly: would a developer choose ours? If not, why not? Fix that.

Then give each one a verdict:

| Verdict | Meaning |
|---|---|
| **Keep** | Passes both tests, needs polish only |
| **Fix** | Right idea, missing parts or real problems |
| **Rebuild** | Object-first like the Menu Board pricing. Rebuild it convention-first; the object becomes the finish |
| **Merge** | Too similar to another; combine them as variants |
| **Retire** | No real website would use it, even rebuilt. Move it to `packages/bragkit/src/retired/`, remove it from exports and the site, keep the code, explain why in one line. Only when you truly cannot find a real use |

Write the full audit table (component, job, missing must-haves, 5-second test result, verdict) at the top of `QUALITY-LOG.md` before fixing anything.

Work order: Rebuild → Fix → Keep polish, most common jobs first (pricing, forms, controls, feedback, landing page sections), portfolio and fun ones last. **Start with the pricing component** and use it as the reference example for the rest.

---

## 4. Phase 3: Personalised options for every component

Replace one-size-fits-all props with options that come from **the real job**, matching the anatomy checklist:

- Every must-have part is supported, and every "often has" part is an option.
  - **Pricing:** `plans` (name, price, period, description, features, button label and `href` or `onSelect`, `highlighted`, `badge`), `billing` toggle with `yearlyDiscount`, `currency`, `perSeat`, enterprise plan, `layout` (cards / compact list)
  - **Boarding Pass:** airline, from/to, seat, gate, boarding time, class, barcode or QR
  - **Code input:** length, digits or letters, `onComplete`, error state, mask
- **Sensible defaults**, so it looks great with zero props, using realistic sample content.
- **Remove props that do nothing visible.**
- **All text through `labels`** (test long German words and short Japanese text).
- **Real data shapes**, formatted with `Intl` and a `locale` prop for money, dates and numbers.
- **Events** wherever a person interacts (`onChange`, `onSelect`, `onComplete`, `onOpen`).
- **States** where real life has them: empty, loading, error, disabled, success.
- **`finish`** (`subtle` / `full`) as described in section 1.
- Keep `variant` only where the layout truly changes.

Document every prop in `meta.ts`: what it does and its default.

---

## 5. Phase 4: Make every colour look great

Colour options stay, for every component.

### 5a. Find out why they look bad
Screenshot every component in these 12 colours, light and dark, into `qa/colour-before/`:

`#E11D48 red` · `#F97316 orange` · `#FACC15 yellow` · `#84CC16 lime` · `#10B981 green` · `#06B6D4 cyan` · `#2563EB blue` · `#7C3AED violet` · `#EC4899 pink` · `#78350F brown` · `#111827 near-black` · `#F5F5F4 near-white`

Write down the main problem for each.

### 5b. One shared colour system (no runtime dependency)
- **One colour in, a full set out:** highlight, light, base, shade, deep, tinted shadow, soft background tint and border, made in OKLCH so shades look even across all colours. Lower chroma for very bright colours so they don't look neon. Use CSS relative colours / `color-mix()` where supported; otherwise a tiny internal helper.
- **Always readable text:** pick dark or light text on each painted surface by contrast (4.5:1 text, 3:1 icons and large numbers).
- **Painted vs material vs tinted:** in every component, mark each part:
  - **painted**: takes the accent (button, badge, highlighted plan border, toggle active state)
  - **material**: stays real (brass, paper, chrome, glass, wood, ink)
  - **tinted**: a little accent (shadows, glow, small trim)
  Real objects are not one colour all over. This is the main fix.
- **Dark mode:** colours adjust (slightly lighter and calmer, shadows become rim light).
- **Edge colours:** yellow, near-white, near-black and brown must look intentional (outline very light colours, give very dark ones a lighter top edge).

### 5c. Presets per component
4–6 hand-tuned colour presets that suit each component, in plain names, shown as swatches on its page, plus a free colour picker.

### 5d. Prove it
Screenshot again into `qa/colour-after/`. Build a hidden page at `/qa/colours` showing every component in every test colour, light and dark, in both finishes. Score each 1–5; redesign anything under 4. Put the 5 biggest before/after improvements in the log.

---

## 6. Phase 5: Rigorous testing

Make tests repeatable (`npm run test`, `npm run test:e2e`, `npm run test:visual`). For **every** component:

| Test | What it checks |
|---|---|
| **Anatomy** | Every must-have part from its checklist exists and works |
| **Unit** | Renders with no props; every prop changes what it should; labels replace text; events fire with the right values |
| **Real-person script (Playwright)** | Does the real job like a user would. Pricing: switch to yearly, see the saving, click Pro's button, `onSelect` fires with "pro" |
| **Keyboard** | Works without a mouse, visible focus ring, sensible order, Escape closes things |
| **Screen reader** | axe passes with zero serious issues; correct roles, names and announcements |
| **Reduced motion** | The moment still happens instantly; nothing hidden or stuck |
| **Sizes** | 320, 390, 768, 1280, 1920 wide; nothing overflows or overlaps |
| **Tough content** | Very long text, empty values, huge numbers, 0, negatives, 1 item and 20 items, right-to-left |
| **On a real page** | Placed inside a plain, modern SaaS page (white, Inter-style font, blue accent): does it look like it belongs? Screenshot it |
| **Forms** | Form controls submit the right `name`/`value` in a plain `<form>` and with React Hook Form; controlled and uncontrolled |
| **Browsers** | Chromium, Firefox and WebKit through Playwright |
| **React and frameworks** | React 18 and 19; Next.js server render with no hydration warnings; a quick Vite test app |
| **Visual snapshots** | Light and dark, both finishes; fail on accidental changes |
| **Performance** | Smooth animation, no layout shift, gzipped size recorded |
| **Console** | Zero errors or warnings |

Fix every failure; log anything you can't fix, with the reason. Add a GitHub Actions workflow that runs unit and e2e tests on every push.

---

## 7. Phase 6: Show every component in detail on the website

Each component page must answer everything without reading code:

1. **What it is and when to use it**: one plain sentence, plus "Use it for / Don't use it for".
2. **Live playground** with that component's **own** controls: text fields, toggles, number steppers, date pickers, and a **list editor with add/remove rows** for arrays (plans, features, items). No raw JSON boxes.
3. **Finish switch** (subtle / full), **colour presets**, a free colour picker, and light/dark.
4. **Copy code** that always matches the current playground settings exactly.
5. **2–3 real-life examples**: the component inside a realistic page (SaaS pricing page, shop checkout, portfolio header), so people can picture it on their site.
6. **States** side by side: empty, loading, error, disabled.
7. **Props table**: name, type, default, what it does.
8. **Accessibility notes**: keys and what screen readers announce.
9. **Size**: gzipped size.

Make search find components by job ("pricing", "toggle", "upload", "code input"), not just by object name. Also redo the "Build a page" demo (if it exists) as a believable real product landing page using the subtle finish, so visitors see the components fitting a normal site.

---

## 8. How to run this job

- Order: research anatomy for all jobs → audit table → shared colour system → per component (pricing first): rebuild/fix, options, colour, tests, page → test setup across all → website polish.
- Finish each component fully before moving on.
- **Commit after every finished component**, with a clear message. Build and tests must pass before each commit. Never leave the build broken.
- **Git rule:** never add "Co-Authored-By", "Generated with Claude Code" or any Claude attribution to commits or pull requests.
- Keep `QUALITY-LOG.md` updated: anatomy checklists, audit table, verdicts, colour scores, test results, decisions. If the session ends, the next one starts with: "Read QUALITY.md and QUALITY-LOG.md, then continue where you stopped."
- No new runtime dependencies. Test tools as dev dependencies are fine.
- Keep counts and claims on the site honest after retirements and merges.
- Do not publish to npm.

---

## 9. When you stop

Update `CLAUDE.md` (add the convention-first rule at the top), `PLAN.md` and the README. Then give me a short report in plain, simple words (I find jargon hard to follow):

1. A table of every component: job, verdict, missing parts added, 5-second test before → after, colour score before → after, tests passing yes/no
2. What you retired or merged, and why, one line each
3. Before and after screenshots of the pricing component, plus the 5 other biggest improvements (paths)
4. How the colour system and the two finishes work, in 5 short lines
5. What still fails or is left, in priority order
