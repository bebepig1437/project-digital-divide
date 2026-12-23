# Clean Workshop Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Replace the warm "bench log" skin and duplicated page sections with the reviewed "Clean Workshop" design: one cool slate-to-teal palette in both themes, framed photos, a 5-section Home, a Numbers page, liquid-glass expandable leader cards on About, a human Volunteer form, and a Donate page.

**Architecture:** Keep the React 18 + Vite 5 + Tailwind 3.4 stack and the semantic CSS-variable token system. Swap token values in `src/index.css` and add shared component classes (`.photo-frame`, `.stat-card`, `.leader-dialog`, `.role-pill`) so every page gets the same palette and framing. Rebuild Home around five sections, rename `/hardware` to `/numbers` with a redirect, move the contact form from the global footer to a new `/donate` page, and replace the alternating team rows with a 3-column grid plus one native `<dialog>`.

**Tech Stack:** React 18.3, Vite 5.4, Tailwind CSS 3.4, React Router 6, lucide-react, react-helmet-async, react-markdown. No new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-23-clean-workshop-review.md`

## Global Constraints

- Palette, light: canvas `#F7FBFA`, wash `#EBF5F4`, surface `#FFFFFF`, heading `#1A5C75`, ink `#2D4550`, muted `#4F6B76`, line `#CBE4E0`, primary button `#278693` (hover `#1A5C75`), frame shadow `#A3E8DE`.
- Palette, dark: canvas `#0D1B20`, wash and surface `#14272E`, heading `#F2FAFA`, ink `#B7CDD2`, muted `#8FABB3`, line `#264550`, primary button `#46C0A9` with `#0D1B20` text (hover `#A3E8DE`), frame shadow `#1A5C75`.
- Fonts stay Bricolage Grotesque, Instrument Sans, IBM Plex Mono. No new fonts, no new packages.
- Photo frame: `border-radius: 14px`, `padding: 8-10px`, `1.5px solid` line token, hard offset shadow `6px 6px 0`, caption inside the frame.
- No tiny monospace kicker labels on page headers, no "The ledger", no "About you" / "Your help" legends, no charger code note.
- Never invent facts, numbers, quotes, specs, events, or photos. Statuses stay in the team's words: "Collected", "In progress", "First batch".
- Keep `data-rh="true"` on managed static SEO tags in `index.html`; titles follow `<Page> | Project Digital Divide` with no `&`.
- Keep `controls`, `playsInline`, `preload="metadata"`, the poster, and the caption "First meeting, 2026." on the first-meeting video. No autoplay, loop, or muted autoplay.
- Default theme is light; `useTheme.js` and the inline script in `index.html` must stay in sync; storage key `pdd:theme`.
- Focus rings, skip link, labels, `aria-expanded`/`aria-pressed`, real alt text, and reduced-motion handling stay in place.
- Do not change the valuation figures (`$9,500` used, `$27,000` retail, `$12` unit cost) in this pass; they remain a team decision and live only in `src/data/inventory.js`.

## Review Focus

- **Valuation drift:** Home, Numbers, and the methodology accordion must all read from `src/data/inventory.js`; the three card values must sum to `inventoryTotals.usedValue` and `inventoryTotals.retailValue` (4000+4500+1000 = 9500; 14000+10000+3000 = 27000) and every `each` must equal `value / count`.
- **Narrow screens (320-390 px):** hero frame shadow, stat grid, 3-column leader grid stacking to 1 column, dialog max-height scrolling, and the nav menu must not cause horizontal overflow.
- **Keyboard and screen reader:** leader cards open with Enter/Space, the dialog traps focus, closes on Esc and backdrop click, and returns focus to the card; the baby-photo toggle exposes `aria-pressed`; the volunteer role pills work with arrow keys and are required.
- **Theme, reduced motion, reduced transparency:** every new surface reads through tokens in both themes; the glass dialog is legible in dark mode, drops blur under `prefers-reduced-transparency: reduce`, and the gallery tilt and dialog animation stop under `prefers-reduced-motion: reduce`.
- **Old links and missing photos:** `/hardware` redirects to `/numbers`, `/#contact` links land on `/donate#contact`, the Klein post cover differs from the hero photo, and no `<img>` renders broken (the chargers card uses an explicit placeholder until its photo exists).

---

### Task 1: Palette tokens and shared classes

**Files:**
- Modify: `src/index.css`
- Modify: `index.html` (theme-color meta and pre-paint script)
- Modify: `src/hooks/useTheme.js` (`applyTheme` colors)
- Test: build + Playwright token read on `/`

**Interfaces:**
- Produces CSS variables `--c-canvas`, `--c-wash`, `--c-surface`, `--c-raised`, `--c-ink`, `--c-muted`, `--c-heading`, `--c-line`, `--c-focus`, `--c-frame-shadow`.
- Produces component classes `.photo-frame`, `.stat-card`, `.leader-dialog`, `.role-pill`, `.btn-primary`, `.btn-secondary`, `.field-input`, `.status-tag`, `.status-done`, `.status-open`.

- [x] **Step 1:** Replace the `:root` and `.dark` token blocks in `src/index.css` with the values in the Global Constraints table. Light `--c-frame-shadow: 163 232 222`; dark `--c-frame-shadow: 26 92 117`.
- [x] **Step 2:** Rewrite `.btn-primary` (pill, brand teal, dark cyan with `text-canvas`), `.btn-secondary` (pill, `border-line`), `.field-input` (`bg-canvas`, `border-line`), `.status-done` (`bg-brand-teal text-white dark:bg-brand-cyan dark:text-canvas`), `.status-open` (`border border-line text-muted`). Delete `.kicker`.
- [x] **Step 3:** Add `.photo-frame` (`rounded-[14px] border-[1.5px] border-line bg-surface p-2 sm:p-2.5`; `box-shadow: 6px 6px 0 rgb(var(--c-frame-shadow))`; img/video `w-full rounded-[8px] object-cover`; figcaption `px-1.5 pb-1 pt-2.5 text-[13px] leading-snug text-ink`).
- [x] **Step 4:** Add `.stat-card` (`flex h-full flex-col items-start gap-2 rounded-[14px] border-[1.5px] border-line bg-surface/90 p-5 backdrop-blur-md sm:p-6`), `.role-pill` (`rounded-full bg-brand-pale/60 px-3 py-1 text-xs font-semibold text-brand-slate dark:bg-brand-cyan/15 dark:text-brand-cyan`), and `.leader-dialog` per the spec (light `rgba(255,255,255,0.65)`, dark `rgba(20,39,46,0.68)`, `backdrop-filter: blur(18px) saturate(160%)`, `1px solid rgba(255,255,255,0.5)`, teal radial backdrop, 220ms open animation; `prefers-reduced-transparency` and `prefers-contrast` fallbacks).
- [x] **Step 5:** Update the prose image rules (`.prose-pdd figure` uses the frame, `figcaption` sits inside) and the bullet color (`#278693` light, `#46C0A9` dark).
- [x] **Step 6:** Set theme-color to `#F7FBFA` (light) and `#0D1B20` (dark) in `index.html` and `src/hooks/useTheme.js`.
- [x] **Step 7:** Run `npm run build`. Expected: exit 0. In Playwright on `/`: `getComputedStyle(document.documentElement).getPropertyValue('--c-canvas')` is `247 251 250`; after adding `.dark` it is `13 27 32`.
- [x] **Step 8:** Commit: `git add src/index.css index.html src/hooks/useTheme.js && git commit -m "feat(design): unify light and dark around the brand teal palette"` (commit only when the user asks; skip otherwise).

---

### Task 2: Stat grid and Home rebuild (5 sections)

**Files:**
- Create: `src/components/StatGrid.jsx`
- Create: `src/components/WhatWeDo.jsx` (replaces `src/components/HardwareAcceptanceMatrix.jsx`)
- Modify: `src/pages/Home.jsx`
- Modify: `src/content/posts/klein-isd-pickup.md` (cover `image: /news/klein-pickup-1.jpg`)
- Delete: `src/components/GlassImpactLedger.jsx`, `src/components/HardwareAcceptanceMatrix.jsx`

**Interfaces:**
- `StatGrid({ items, className })`: `items` is `Array<{ value: string, label: string }>`; renders `<ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">` of `.stat-card` items with value in `font-display text-4xl font-extrabold tabular-nums text-brand-teal dark:text-brand-cyan`, a `h-1 w-8 rounded-full bg-brand-pale dark:bg-brand-cyan/70` bar, and the label in `text-sm text-muted`.
- `WhatWeDo()`: renders the wash band with the framed `/photos/joshua-working-laptop.jpg`, h2 "From pickup to a student's desk", the three route cards.

- [x] **Step 1:** Write `StatGrid.jsx` with the interface above.
- [x] **Step 2:** Rewrite `Home.jsx` hero: `<section>` with wash `bg-[linear-gradient(180deg,#EBF5F4_0%,#F7FBFA_75%)] dark:bg-[linear-gradient(180deg,#14272E_0%,#0D1B20_75%)]`; left column accent bar `h-1.5 w-16 rounded-full bg-gradient-to-r from-brand-slate to-brand-cyan`, h1 "Good laptops, back in students' hands." (keep `h1Ref` and `BirdPets`), current lead paragraph, CTAs `Volunteer` (`/volunteer`, `.btn-primary`) and `See the numbers` (`/numbers`, `.btn-secondary`); right column `.photo-frame` with `/news/klein-pickup-2.jpg` (`aspect-[3/2]`, width 800 height 533) and figcaption "The team with the loaded car after the Klein ISD pickup, December 2026."
- [x] **Step 3:** Add the impact bar directly under the hero using `StatGrid` with `400 items collected`, `200 laptops sourced`, `2 school districts`, `$12 unit cost per laptop` (values from `inventoryTotals` and `pilotStatus`).
- [x] **Step 4:** Write `WhatWeDo.jsx`: wash band `border-y border-line bg-wash`, `lg:grid-cols-[1.05fr_0.95fr]`; left `.photo-frame` photo `/photos/joshua-working-laptop.jpg` with caption "Joshua working through one of the Dell Latitudes."; right lead paragraph, three route cards (`rounded-[14px] border-[1.5px] border-line bg-surface p-5`): "Build It, Keep It", "Counselor referrals", "Community lending" with the existing descriptions.
- [x] **Step 5:** Add "Latest from the newsletter": `grid gap-5 sm:grid-cols-2`, each post a card linking to `/newsletter/${slug}` with `.photo-frame` image (`aspect-[3/2]`), date, status tag, h3, excerpt, and "Read the article" text pinned to the bottom.
- [x] **Step 6:** Add the action footer band: two cards - "Join the bench" + "Volunteer" button to `/volunteer`; "Donate parts or request a laptop" + "Donate or contact us" button to `/donate`.
- [x] **Step 7:** Change the Klein post frontmatter to `image: /news/klein-pickup-1.jpg` and `imageAlt: Four people holding laptops outside the Klein ISD warehouse` so the card no longer repeats the hero photo. Delete `GlassImpactLedger.jsx` and `HardwareAcceptanceMatrix.jsx`.
- [x] **Step 8:** Run `npm run build`. In Playwright at 1440 and 390 px: `/` has one h1, 5 top-level sections, no text "The ledger", all images `complete && naturalWidth > 0`, and `document.documentElement.scrollWidth <= innerWidth`. Expected: all pass.
- [x] **Step 9:** Commit: `git add ... && git commit -m "feat(home): cut the page to five sections with framed photos"`.

---

### Task 3: Numbers page and data cleanup

**Files:**
- Create: `src/pages/Numbers.jsx`
- Delete: `src/pages/Hardware.jsx`
- Modify: `src/data/inventory.js`
- Modify: `src/lib/seo.js` (`hardware` -> `numbers`, add `donate`)
- Modify: `src/App.jsx` (routes)
- Modify: `scripts/generate-sitemap.mjs`
- Test: build + Playwright on `/numbers` and `/hardware`

**Interfaces:**
- `inventory.js` adds `inventoryCards: Array<{ id, name, district, count, status, specs: string[], used: { value, each }, retail: { value, each }, photo: string | null, photoAlt, photoCaption }>` and `bench: { machine, specs, checks, operatingSystems, note }`. Removes `chargerCodeNote` and `inventoryItems`.
- `/numbers` route renders `Numbers`; `/hardware` renders `<Navigate to="/numbers" replace />`.

- [x] **Step 1:** Update `inventory.js` with the `inventoryCards` and `bench` exports from the spec (Dell card used 4000/retail 14000; Lenovo 4500/10000; chargers 1000/3000; photos `/photos/laptop-stacks.jpg`, `/news/klein-pickup-3.jpg`, `null`) and remove `chargerCodeNote` and `inventoryItems`.
- [x] **Step 2:** Write `Numbers.jsx`: header h1 "Numbers" + lead + "Last updated"; `StatGrid` with 400 items, 200 laptops, 2 districts, "In progress" (Devices deployed); inventory cards grid (`lg:grid-cols-3`) with `.photo-frame` or `PhotoPlaceholder` (`Photo needed: coiled Dell 65W and Lenovo 45W USB-C chargers`, `aspect-[4/3]`), specs list, district, count, status tag, `$X used value` / `$Y each`, and retail line; "Bench progress" band with OS chips (`In testing`) and the checks list; "Where it came from" with the two batch cards; `<details>` "How we estimated these values" containing `basisNote`, `valueNotes`, and totals `$9,500` / `$27,000`.
- [x] **Step 3:** Add the route + redirect in `App.jsx`; update `seo.js` (`numbers`, `donate`, `notFound`) and `generate-sitemap.mjs` (`/numbers`, `/donate` in place of `/hardware`). Delete `Hardware.jsx`.
- [x] **Step 4:** Run `npm run build` (regenerates `public/sitemap.xml` with 8 URLs). In Playwright: `/hardware` lands on `/numbers`; `/numbers` shows `$4,000`, `$4,500`, `$1,000` and totals `$9,500` / `$27,000`; no "24SOL9b"; no horizontal overflow at 390 px; details toggles open.
- [x] **Step 5:** Commit: `git add ... && git commit -m "feat(numbers): rename hardware page and show photo inventory cards"`.

---

### Task 4: About rebuild (glass leader cards, video, gallery, wider circle, quotes)

**Files:**
- Create: `src/components/TeamGrid.jsx`
- Delete: `src/components/TeamHorizonExpander.jsx`
- Modify: `src/pages/About.jsx`, `src/components/WiderCircle.jsx`, `src/components/Testimonials.jsx`
- Modify: `src/data/team.js` (add `hook`, shorten Michelle's bio), `src/data/testimonials.js` (one quote), `src/data/photos.js` (`aboutGallery` only)
- Test: build + Playwright on `/about`

**Interfaces:**
- `TeamGrid()` renders `team.filter(m => m.active !== false)` as 3 cards and one `<dialog ref className="leader-dialog">`. State: `openMember`, `altShown`. Close button `aria-label="Close bio"`; overlay click closes; `onClose` resets `openMember`. Baby toggle: `aria-pressed={isAlt}`, label `Show baby photo` / `Show current photo`.
- `team.js` active leads gain `hook: string`; Michelle's `bio` becomes: "Michelle opened the district conversation that secured our first 100 laptops. She sent the first inquiry to Alvin ISD, stayed on it through four months of reviews until the board approved the transfer, and now writes grant narratives, runs social media, and designs the student build workshops."
- `aboutTestimonials` holds one item (Heather Brown, "Rather than waiting for opportunities to come to her, she actively creates them. Her efforts reflect a level of maturity and leadership that is uncommon for someone her age.").

- [x] **Step 1:** Update `team.js`, `testimonials.js`, `photos.js`.
- [x] **Step 2:** Write `TeamGrid.jsx` per the spec and interface. Card markup: `<article className="group relative flex h-full flex-col rounded-[16px] border-[1.5px] border-line bg-surface p-3 transition duration-200 hover:-translate-y-1 hover:shadow-[6px_6px_0_rgb(var(--c-frame-shadow))]">` with a `rounded-[10px]` `aspect-[4/5]` photo, `.role-pill`, h3 name, hook, "Read more +", and an inset `<button className="absolute inset-0 rounded-[16px]" aria-haspopup="dialog" aria-label="Read more about ...">`.
- [x] **Step 3:** Rewrite `About.jsx`: header (no kicker), framed gallery strip (3 photos, `aspect-[4/5]`, first and third `sm:-rotate-1` / `sm:rotate-1`, `hover:rotate-0 motion-reduce:rotate-0 transition-transform`), video feature block (`lg:grid-cols-[0.9fr_1.1fr]`: h2 "First meeting, 2026." + short true blurb + framed `<video>` with centered play button overlay calling `videoRef.current.play()` and hiding on `onPlay`; keep required attributes), `<TeamGrid />`, `<WiderCircle />`, `<Testimonials items={aboutTestimonials} title="What school staff say" />`.
- [x] **Step 4:** Update `WiderCircle.jsx`: contributor photos in `aspect-square` `.photo-frame` images, cards `rounded-[16px] border-[1.5px] border-line bg-surface p-4`, identical on both; district rows as two cards.
- [x] **Step 5:** Run `npm run build`. Playwright on `/about`: 3 leader cards side by side at 1440 (one row) and stacked at 390; click first card -> dialog visible, has `backdrop-filter` containing `blur(18px)`, Esc closes and focus returns to the card button; baby toggle flips `alt` and `aria-pressed`; video keeps `controls`, poster, and the caption; one blockquote; all 14+ images load; no overflow.
- [x] **Step 6:** Commit: `git add ... && git commit -m "feat(about): restore glass leader cards and reframe video and gallery"`.

---

### Task 5: Volunteer page

**Files:**
- Modify: `src/pages/Volunteer.jsx`
- Test: build + Playwright on `/volunteer`

**Interfaces:**
- `roles = ['Hardware Bench', 'Workshops', 'Outreach', 'Website']` (module const). Controlled radio group `interest` (state) with `name="interest_area"`, `required`; labels styled as `.role-pill`-sized rounded-full pills with focus-within ring and selected `bg-brand-teal text-white dark:bg-brand-cyan dark:text-canvas`.
- Submit button: `Count me in`; no `Send` icon import. Grade/School/Parent email fields keep the same `name` attributes (`grade_or_age`, `school`, `parent_email`, `availability`, `skills_experience`, `_gotcha`).

- [x] **Step 1:** Rewrite the left column: framed `/photos/michelle-laughing.jpg` ("A lighter moment during a build session."), h2 "Where you can help", the four role pills shown as a summary, short paragraph, waiver note, and link to `/donate#contact` for device donations/requests.
- [x] **Step 2:** Rewrite the form card: remove `fieldset`/`legend` ("About you", "Your help") and the `<hr>`; keep plain labeled fields; add the radio pill group; button "Count me in"; keep success and error states.
- [x] **Step 3:** Run `npm run build`. Playwright: `/volunteer` has no text "About you" or "Your help"; selecting "Workshops" pill and submitting with empty fields is blocked by validation; all four radios share `name="interest_area"`; no overflow at 390 px.
- [x] **Step 4:** Commit: `git add src/pages/Volunteer.jsx && git commit -m "feat(volunteer): replace the template form with role pills and a bench photo"`.

---

### Task 6: Donate page, nav, footer, contact form relocation

**Files:**
- Create: `src/pages/Donate.jsx`
- Modify: `src/config.js` (add `donate = { hcbUrl: null, wishlistUrl }`), `src/components/ContactForm.jsx`, `src/components/Navbar.jsx`, `src/components/Footer.jsx`, `src/components/Layout.jsx`, `src/App.jsx`, `src/pages/NotFound.jsx`
- Test: build + Playwright on `/donate`, nav on every route

**Interfaces:**
- `Navbar` links: Home, About, Newsletter, Numbers, Volunteer (`.btn-primary` CTA) and a plain `Donate` link in the text-link group, order: Home, About, Newsletter, Numbers, Donate, then toggle + Volunteer button. Desktop nav shows at `lg` (hamburger below `lg`). Active link: `rounded-full bg-brand-pale/60 px-3 py-1.5 text-brand-slate dark:bg-brand-cyan/15 dark:text-brand-cyan`.
- `Footer({})` no longer takes `showContact`; `Layout` renders `<Footer />`.
- `Donate` page: header + three option cards + `<section id="contact">` with `<ContactForm />`.
- `config.donate.hcbUrl` is `null`; the parts card button is `mailto:${site.email}?subject=Chip%20in%20for%20parts` while null, otherwise `href={donate.hcbUrl}` target `_blank` labeled "Chip in through HCB".

- [x] **Step 1:** Update `config.js`, `Navbar.jsx`, `Footer.jsx` (links include Numbers and Donate; light footer `bg-brand-slate`, dark `bg-[#0A161B]`; remove contact section and unused imports), `Layout.jsx`.
- [x] **Step 2:** Write `Donate.jsx`: h1 "Donate"; card 1 "Chip in for parts" with `.photo-frame` `/photos/alvin-pickup-trunk.jpg`, chips `$5 charger · $15 battery · $25 SSD`, HCB button; card 2 "Amazon wishlist" with "Open the wishlist" button (`config.donate.wishlistUrl`, `target="_blank" rel="noopener noreferrer"`); card 3 "Donate laptops or drop-off" with email link + "Go to the contact form" anchor `#contact`. Cards `flex h-full flex-col` with button pinned with `mt-auto`. Contact section: h2 "Send us a note", HCB sponsor line, email, `<ContactForm />`.
- [x] **Step 3:** Update `ContactForm.jsx`: remove paper-plane icon, button "Send message", card `rounded-[16px] border-[1.5px] border-line bg-surface`.
- [x] **Step 4:** Update `NotFound.jsx` links to Home, Numbers, Donate and remove kicker. Add `/donate` route in `App.jsx`.
- [x] **Step 5:** Run `npm run build`. Playwright: each route's nav has 6 items including Donate; on `/volunteer` there is no `#contact` section; `/donate#contact` exists and scrolls; `/donate` cards have equal heights at 1440 and stack at 390; three cards; no overflow.
- [x] **Step 6:** Commit: `git add ... && git commit -m "feat(donate): add donate page and move the contact form off the footer"`.

---

### Task 7: Remaining pages, cleanup, and end-to-end check

**Files:**
- Modify: `src/pages/Newsletter.jsx`, `src/pages/NewsletterPost.jsx`, `src/components/Footer.jsx` (if any leftovers), any remaining `border-line/15` usages
- Modify: `HANDOFF.md`, `docs/handoff/02-design-and-system.md`, `docs/handoff/03-data-and-seo.md`, `docs/handoff/04-photos-and-video.md`
- Test: full build + Playwright sweep

- [x] **Step 1:** Update `Newsletter.jsx` and `NewsletterPost.jsx` to use `.photo-frame` for cover and card images and remove the kicker; keep prose image frames via CSS.
- [x] **Step 2:** Replace remaining `border-line/10|15|20|25|30` structural borders with `border-line` and remove dead `kicker` classes.
- [x] **Step 3:** Update docs: routes table, design system tokens, data model (`inventoryCards`, `bench`, no `chargerCodeNote`), photo usage, and add a changelog line for this pass. Add the HCB giving URL and valuation-sheet decision to the open items.
- [x] **Step 4:** Run `npm run build`. Expected: exit 0 and `sitemap.xml` has 8 URLs (`/numbers` and `/donate`, no `/hardware`).
- [x] **Step 5:** Playwright sweep over `/`, `/about`, `/newsletter`, `/newsletter/klein-isd-pickup`, `/newsletter/welcome`, `/numbers`, `/volunteer`, `/donate`, `/not-found`: one h1 each, no broken images, no horizontal overflow at 1440 and 390 px; toggle dark mode and confirm `--c-canvas` swaps; no console errors.
- [x] **Step 6:** Commit: `git add ... && git commit -m "chore: finish clean workshop pass and update handoff docs"`.

## Execution notes

- Native execution in this session: the tasks are implemented in order; the build and Playwright checks above are the verification steps.
- Deploy is not part of this plan (needs a push to `main` or a PR); the team reviews the branch first.
