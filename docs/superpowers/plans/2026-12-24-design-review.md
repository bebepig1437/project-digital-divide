# Design Review Fixes Implementation Plan

> **For agentic workers:** Use superpowers:subagent-driven-development or work inline in this session to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement the December 24 design review across the site: fix the trust issues (status copy, Arduino mismatch, schedule, laptop requests, laptop-first numbers), strip the card/frame/pill skin, and apply every page-by-page fix.

**Architecture:** Keep the existing React 18 + Vite 5 + Tailwind 3.4 single-page app, brand tokens, Inter, and routes. Shared visual rules land once in `src/index.css` and shared chrome/data; each page slice is then rewritten to open layouts, plain photos, plain-text statuses, larger text, and `.link-more` actions. Photo fixes are new cropped/straightened copies of existing real photos made with `ffmpeg`; no new dependency.

**Tech Stack:** React 18.3, Vite 5.4, Tailwind CSS 3.4, React Router 6, lucide-react, `ffmpeg` for image crops. No test framework is configured; every task's check is a production build of that slice plus the stated static/browser checks.

**Spec:** `docs/superpowers/specs/2026-12-24-design-review.md`

## Global Constraints

- Never invent numbers, quotes, specs, events, photos, or partner names. Use only facts and photos already in the repo.
- Keep brand tokens, Inter, slate/teal palette, light and dark parity, AA contrast, focus rings, reduced motion, and one `h1` per page.
- Remove pill tags (`.role-pill`, `.status-tag`, spec chips, material chips, Donate part chips). Status words become plain text.
- Remove photo frames (`.photo-frame`, white mat/border/shadow/caption strip). Photos are plain `<img>` blocks (`w-full rounded-xl object-cover`) with captions below at `text-sm text-ink`.
- Remove tilted photos and tilted cards (`.tilt-l`, `.tilt-r`, mission-card rotation).
- Cut bordered content cards. Sections use open layout with `border-t border-line` dividers. Inputs, buttons, the mobile menu, code blocks, and the `How we estimated these values` accordion keep borders. Forms lose their outer card shell.
- Standalone action links use the new `.link-more` class (no underline at rest, underline on hover). `.link-accent` stays only for inline links inside prose and email links in sentences.
- Minimum visible text size is 14 px (`text-sm`) outside code blocks and print. No `text-xs`, `text-[11px]`, `text-[13px]`, `text-[10.5px]`, or `text-[12.5px]` outside code blocks. Paragraphs, notes, captions, and list details use `text-ink`; `text-muted` is only for dates/bylines at `text-sm` or larger.
- Exact copy: Home h1 "Getting old school laptops to Houston students."; Home sentence "200 laptops from Alvin and Klein ISD so far."; CTA label "Request a laptop" linking to `/donate#contact`; Donate headings "Money", "Supplies", "Laptops"; fiscal sponsor is "HCB", never "Hack Club Bank".
- Header links: logo (= Home), About, Numbers, Curriculum, Newsletter, Volunteer, Donate, theme toggle, "Request a laptop" button. Footer links: Home, About, Numbers, Curriculum, Newsletter, Volunteer, Donate, "Request a laptop". The sets match.
- Do not commit or push. Do not add dependencies. Do not change form/API behavior. Do not touch files outside your task's list.

## Review Focus

- **`/donate` grid gap:** when `ContactForm` returns a fragment, its extra `<p>` becomes a third grid child and leaves a blank row above the footer — expected: the form sits in one grid child and only the section padding sits above the footer. (Task 6)
- **Arduino as a separate program:** a visitor on Home must not see "Build It, Keep It" (3-hour laptop workshop) linking to the 8-week Arduino course — expected: routes list has no Arduino link; a separate Arduino-program paragraph links `/curriculum`. (Task 2, Task 5)
- **Status truth:** no page claims laptops are "back in use" or placed with students — expected: hero h1 uses the new line, routes read "Planned", handover says finished laptops "will be placed". (Task 1, Task 2, Task 6)
- **Header fit at 1024 px and 320 px:** six text links + theme toggle + "Request a laptop" button must not overflow or wrap — expected: no horizontal overflow and a working mobile menu with all links. (Task 1, Task 7)
- **Print handout after the Curriculum rewrite:** removing the stat boxes, capstone row, and illustrations must not break the all-weeks print layout — expected: print CSS selectors still match the new DOM and all eight week panels print. (Task 5, Task 7)

---

### Task 1: Shared visual rules, chrome, data, and photo crops

**Files:**
- Modify: `src/index.css`
- Modify: `src/components/Navbar.jsx`
- Modify: `src/components/Footer.jsx`
- Modify: `src/lib/seo.js`
- Modify: `src/data/inventory.js`
- Modify: `src/data/contributors.js`
- Modify: `src/data/testimonials.js`
- Modify: `src/data/photos.js`
- Modify: `src/data/curriculum.js`
- Create: `public/team/rico-straight.jpg`, `public/team/evelyn-headshot.jpg`, `public/photos/chargers.jpg`

**Interfaces:**
- Consumes: existing tokens in `src/index.css` and data exports used by all pages.
- Produces: `.link-more` class in `src/index.css`; removed `.role-pill`, `.status-tag`, `.status-done`, `.status-open`, `.photo-frame`, `.tilt-l`, `.tilt-r`, `.leader-dialog`, and `.pdd-perched*` rules; unboxed `.prose-pdd figure`; `bench.operatingSystems = ['Lubuntu', 'Linux Mint Xfce', 'ChromeOS Flex', 'Raspberry Pi Desktop']`; chargers card `photo: '/photos/chargers.jpg'`; contributors photos `/team/evelyn-headshot.jpg` and `/team/rico-straight.jpg`; `aboutTestimonials[0].about = 'Michelle Truong'`; `photos.js` exports `photos` without `joshuaCoffee` and no `aboutGallery`; `capstone.label = 'Demo Day · Finale'`; `curriculumMeta.format` mentions the 90-minute Demo Day.

- [ ] **Step 1: Update `src/index.css` shared rules**

  - Delete `.status-tag`, `.status-done`, `.status-open`, `.role-pill`.
  - Delete `.photo-frame` rules (`.photo-frame`, `.dark .photo-frame`, `.photo-frame img/video`, `.photo-frame figcaption`) and `.tilt-l` / `.tilt-r` rules including the `@media (max-width: 639px)` and reduced-motion `.tilt-*` blocks.
  - Delete `.leader-dialog`, `.leader-dialog[open]`, `@keyframes leader-in`, `.leader-dialog::backdrop`, `.dark .leader-dialog*`, and the two `.leader-dialog` media queries (both About dialogs are removed).
  - Delete `.pdd-perched*` and the four `pdd-*` keyframes, plus their reduced-motion block.
  - Add `.link-more` in `@layer components`:
    `@apply inline-flex items-center gap-1.5 text-base font-semibold text-heading underline-offset-4 transition-colors hover:text-brand-slate hover:underline dark:hover:text-brand-teal;`
  - Change `.prose-pdd figure` to no frame: remove border, background, padding, and shadows; keep `@apply my-9;`. `.prose-pdd figure img, .prose-pdd img` becomes `@apply w-full rounded-xl object-cover;`. `.prose-pdd figcaption` becomes `@apply mt-2 text-sm leading-snug text-ink;`. Delete `.dark .prose-pdd figure`.
  - Keep `.container-content`, `.btn-primary`, `.btn-secondary`, `.link-accent`, `.field-label`, `.field-input`, `.logo-mark`, `.grain`, and all tokens.

- [ ] **Step 2: Rewrite the Navbar and Footer link sets**

  - `Navbar.jsx` `links`: About `/about`, Numbers `/numbers`, Curriculum `/curriculum`, Newsletter `/newsletter`, Volunteer `/volunteer`, Donate `/donate`.
  - Desktop row: the six `NavLink`s at `px-2.5 py-2 text-sm xl:px-3`, then `ThemeToggle`, then `<Link to="/donate#contact" className="btn-primary px-4 py-2">Request a laptop</Link>`. Remove the Volunteer button from the header.
  - Mobile menu: the six links, then a full-width `btn-primary` "Request a laptop" link to `/donate#contact`.
  - `Footer.jsx` `footerLinks`: Home `/`, About `/about`, Numbers `/numbers`, Curriculum `/curriculum`, Newsletter `/newsletter`, Volunteer `/volunteer`, Donate `/donate`, Request a laptop `/donate#contact`.
  - Footer copy: blurb becomes "Student-led in Pearland, Texas. Retired school laptops, cleaned up for students across Greater Houston at no cost to families." Links use `text-base`; the bottom bar uses `text-sm`.

- [ ] **Step 3: Update data and SEO copy**

  - `src/data/inventory.js`: `bench.operatingSystems = ['Lubuntu', 'Linux Mint Xfce', 'ChromeOS Flex', 'Raspberry Pi Desktop']`; chargers card `photo: '/photos/chargers.jpg'`, `photoAlt: 'A box of Lenovo 45W USB-C chargers and cables in the trunk after the Klein ISD pickup'`, `photoCaption: 'Lenovo 45W USB-C chargers and cables in the trunk after the Klein ISD pickup.'`; update the comment above `inventoryCards` to drop the placeholder note.
  - `src/data/contributors.js`: Evelyn `photo: '/team/evelyn-headshot.jpg'`; Rico `photo: '/team/rico-straight.jpg'` and contribution: `"Joshua's dad. He hosts our meetings and manages Point of Care at Texas Children's Hospital."`
  - `src/data/testimonials.js`: add `about: 'Michelle Truong'` to the Heather Brown item.
  - `src/data/photos.js`: delete `joshuaCoffee` and the `aboutGallery` export. Keep every other photo.
  - `src/data/curriculum.js`: `capstone.label = 'Demo Day · Finale'`; `curriculumMeta.format = '8 weekly workshops, 60 minutes each, designed for pairs (1 Arduino Uno kit per 2 students), ending with a 90-minute Demo Day.'`
  - `src/lib/seo.js`: `about.description` = "Meet the three high schoolers behind Project Digital Divide in Pearland, Texas. We pick up retired laptops from school districts, set them up, and get them to Houston students at no cost to families."; `curriculum.description` = "The Arduino workshop curriculum from Project Digital Divide in Pearland, Texas: eight weekly 60-minute sessions for pairs sharing one Arduino Uno kit, ending with a 90-minute Demo Day showcase."; `numbers.description` = "Numbers behind Project Digital Divide in Pearland, Texas: 200 laptops from Alvin ISD and Klein ISD, plus 200 chargers, and what each model is worth. We also list the operating systems we test on the bench."; `donate.description` = "Chip in for parts, send supplies from our Amazon wishlist, donate retired laptops, or request a laptop for a student from Project Digital Divide in Pearland, Texas."

- [ ] **Step 4: Create the three image files with `ffmpeg`**

  Run from the project root; keep the originals:

  ```bash
  ffmpeg -y -i public/team/rico.webp -vf "scale=1200:1200:flags=lanczos,rotate=-4*PI/180:ow=rotw(-4*PI/180):oh=roth(-4*PI/180):c=black,crop=900:1125:(iw-900)/2:(ih-1125)/2,scale=800:1000" -q:v 3 public/team/rico-straight.jpg
  ffmpeg -y -i public/team/evelyn.jpg -vf "crop=560:700:130:30,scale=800:1000" -q:v 3 public/team/evelyn-headshot.jpg
  ffmpeg -y -i public/news/klein-pickup-3.jpg -vf "crop=310:232:400:55,scale=800:600" -q:v 3 public/photos/chargers.jpg
  ```

  Check each output visually: Rico is level with no white corners, Evelyn is a 4:5 headshot, and the charger crop shows the box of chargers and cables.

- [ ] **Step 5: Build check**

  Run: `npx vite build --outDir dist-check-foundation --emptyOutDir`
  Expected: exit 0. Then remove `dist-check-foundation`.

### Task 2: Home and WhatWeDo

**Files:**
- Modify: `src/pages/Home.jsx`
- Modify: `src/components/WhatWeDo.jsx`
- Delete: `src/components/BirdPets/` (all files: `BirdPets.jsx`, `PerchedBird.jsx`, `useBirdPets.js`, `useLayoutMetrics.js`, `birdPersonalities.js`, `README.md`)

**Interfaces:**
- Consumes: `photos.kleinTrunk` from `src/data/photos.js`; `inventoryTotals.laptops`; `.link-more`; `btn-primary` / `btn-secondary`.
- Produces: Home hero h1, full-width trunk photo, one-sentence laptop count, three-route planned list, separate Arduino-program block, unframed post links.

- [ ] **Step 1: Rebuild the Home hero**

  - Delete the `BirdPets` import, `heroRef`, `h1Ref`, `useLocation`, `useRef`, and the `?birds` / `?birds-seed` parsing. Delete `src/components/BirdPets/`.
  - `h1`: "Getting old school laptops to Houston students." Keep the existing clamp/size classes.
  - Lead paragraph stays the same three-sentence mission copy.
  - Actions: primary `Request a laptop` → `/donate#contact`; secondary `Volunteer` → `/volunteer`; a `.link-more` text link `See the numbers` → `/numbers`.
  - Put the trunk photo below the text, full container width (outside the two-column grid): `<figure className="mt-10 sm:mt-12">` with `photos.kleinTrunk.src`, `photos.kleinTrunk.alt`, `width="800" height="531"`, `className="aspect-[3/2] w-full rounded-xl object-cover"`, and caption `<figcaption className="mt-2 text-sm text-ink">Chromebooks and chargers in the trunk after the Klein ISD pickup.</figcaption>`. Remove the old right-column framed `klein-pickup-2.jpg` photo.

- [ ] **Step 2: Replace the stats bar with one sentence**

  - Delete the `StatGrid` import and the `stats` array.
  - Replace the impact-bar section with a container paragraph: `<p className="text-2xl font-extrabold leading-tight tracking-tight text-heading sm:text-3xl sm:leading-tight">{inventoryTotals.laptops} laptops from Alvin and Klein ISD so far.</p>` (keep a top/bottom rhythm; no stats, no dividers).

- [ ] **Step 3: Rebuild WhatWeDo as open lists**

  - Top row: keep h2 "How a laptop gets to a student" and the paragraph (use `text-ink`). Photo: plain `/photos/joshua-working-laptop.jpg`, `alt="Joshua working on a Dell laptop at a table during a build session"`, `className="aspect-[4/3] w-full rounded-xl object-cover object-[50%_40%]"`, caption below: "Joshua testing a Dell Latitude during a build session." No `.photo-frame`.
  - Routes: `<ul className="mt-10 border-t border-line">`; each `<li>` is a row `border-b border-line py-5 sm:grid sm:grid-cols-[14rem_1fr] sm:gap-6`. Name `text-lg font-extrabold leading-snug tracking-tight text-heading`; detail `text-base leading-relaxed text-ink`; plain status label `Planned` (`text-sm font-semibold text-ink`, not a pill) next to the detail or under the name. Routes (all `status: 'Planned'`):
    - Build It, Keep It — "Students open the case, install the drive, and set up their own operating system in a three-hour workshop." No curriculum link.
    - Counselor referrals — "School counselors match finished laptops with students who need one."
    - Community lending — "Laptops rotate through a library or community center on two-week loans."
  - Add the line "None of the three routes has placed a laptop yet." (`mt-4 text-base leading-relaxed text-ink`).
  - After the list add a separate program block (`mt-10 border-t border-line pt-6`): `<p className="text-base leading-relaxed text-ink sm:text-[17px]">Separate from the laptop program, we wrote an eight-week Arduino workshop for pairs. It meets for 60 minutes each week and ends with a 90-minute Demo Day.</p>` and `<Link to="/curriculum" className="link-more mt-3">See the Arduino curriculum <ArrowRight size={16} aria-hidden="true" /></Link>`.

- [ ] **Step 4: Strip the Home post cards and action cards**

  - Newsletter section: "All posts" becomes `.link-more`; subtitle uses `text-ink`. Each post `<li>` is an open `<Link>` (no `photo-frame`, no card border/padding, no `hover:-translate-y-1`): plain image `aspect-[3/2] w-full rounded-xl object-cover`, then date `text-sm text-muted`, plain status word `text-sm font-medium text-ink` (not `status-tag`), title, excerpt `text-base leading-relaxed text-ink`, and `Read the article` as `.link-more` with `ArrowRight`.
  - Action band: keep `bg-band` and two columns, delete the `rounded-xl border border-white/15 bg-white/[0.06] p-6 sm:p-8` card shells and use open columns (`py-1`). Left: "Join the bench." + copy + Volunteer button (existing white override classes). Right: "Request a laptop or donate parts." + copy + white `btn-primary` "Request a laptop" → `/donate#contact` and an outlined `btn-secondary` "Donate or contact us" → `/donate`.
  - Remove unused imports.

- [ ] **Step 5: Build check**

  Run: `npx vite build --outDir dist-check-home --emptyOutDir`
  Expected: exit 0. Then remove `dist-check-home`.

### Task 3: About and Newsletter

**Files:**
- Modify: `src/pages/About.jsx`
- Modify: `src/components/TeamGrid.jsx`
- Modify: `src/components/WiderCircle.jsx`
- Modify: `src/components/Testimonials.jsx`
- Modify: `src/pages/Newsletter.jsx`
- Modify: `src/pages/NewsletterPost.jsx`
- Delete: `src/components/PhotoGallery.jsx`

**Interfaces:**
- Consumes: `team`, `contributors`, `partners`, `sponsors`, `aboutTestimonials` (with `about`), `.link-more`, `.link-accent`.
- Produces: merged About team section; named Michelle attribution; unframed Newsletter pages with plain-text statuses.

- [ ] **Step 1: Clean the About header and remove the gallery strip**

  - H1: "Three students, two districts."
  - Second intro paragraph uses `text-base leading-relaxed text-ink`.
  - Delete the `PhotoGallery` import, the `aboutGallery` import, the gallery `<section>`, and `PhotoGallery.jsx`.
  - Video section: keep the wash band, heading, line, and play button. Remove `.photo-frame` around the video (`<video>` gets `aspect-video w-full rounded-xl`), make "Read the newsletter" a `.link-more` link, and use `text-ink` for the body line.

- [ ] **Step 2: Merge the photos and bios in TeamGrid**

  - Remove the dialog, baby-photo toggle, `useState`/`useEffect`/`useRef`, `X`, `PhotoPlaceholder`, and the card shells.
  - Keep `const roster = team.filter((m) => m.active !== false)`.
  - Heading: "The three of us." (`text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl sm:leading-[1.1]`).
  - Grid `mt-10 grid gap-10 sm:grid-cols-3 sm:gap-8`; each lead: plain portrait image (`aspect-[4/5] w-full rounded-xl object-cover`, `alt={m.name}`), name `mt-5 text-2xl font-extrabold leading-tight tracking-tight`, focus `mt-1 text-sm font-medium text-ink` (no pill), full bio `mt-3 text-base leading-relaxed text-ink`.

- [ ] **Step 3: Open up WiderCircle**

  - Contributors: no cards, no role pills, no bordered/aspect-square photo box. Grid `sm:grid-cols-2 sm:gap-8`; each item: plain `aspect-[4/5] w-full rounded-xl object-cover` photo (Evelyn's new headshot, Rico's straightened photo; `alt={person.name}`), role `mt-4 text-sm font-medium text-ink`, name `mt-1 text-2xl font-extrabold leading-tight tracking-tight`, contribution `mt-2 max-w-[52ch] text-base leading-relaxed text-ink`. Keep the simple "Photo coming soon" fallback text only if `photo` is null.
  - Districts & sponsors: open two-column grid (`sm:grid-cols-2 sm:gap-8`), each partner without card border/bg: logo row (`logo-mark`), plain status "Collected" (`text-sm font-medium text-ink`), name, note `text-base leading-relaxed text-ink`. Sponsors: if any, same open list; otherwise the "Be our first sponsor" block without card border (use `mt-10 border-t border-line pt-6`, h3, note, `btn-secondary` "Get in touch" button). Keep `/volunteer` link as-is.

- [ ] **Step 4: Name Michelle in the staff quote**

  - `Testimonials.jsx`: keep the component layout; blockquote text classes stay. Render `<figcaption className="mt-4 text-sm leading-relaxed text-muted"><span className="font-semibold text-heading">{t.name}</span>{t.role ? `, ${t.role}` : ''}{t.about ? `, on ${t.about}` : ''}</figcaption>`. The About render call stays `<Testimonials items={aboutTestimonials} title="What school staff say" />`.

- [ ] **Step 5: Strip the Newsletter pages**

  - `Newsletter.jsx`: remove `.photo-frame` (featured cover `aspect-[3/2] w-full rounded-xl`); remove `StatusTag` pills and render the status as plain `text-sm font-medium text-ink`; date `text-sm text-muted`; excerpt `text-base leading-relaxed text-ink sm:text-lg`; "Read the article" and "Read" become `.link-more`; thumbnails plain `rounded-lg`; earlier-post title/excerpt use `text-ink` and `text-base`.
  - `NewsletterPost.jsx`: remove `.photo-frame` on the cover; remove the status pill (plain text); "All posts" and "Back to all posts" become `.link-more` (keep `ArrowLeft`); date `text-sm text-muted`; "Read next" stays but uses `text-ink` for the label. Keep Markdown rendering unchanged (`.prose-pdd` is updated by Task 1).

- [ ] **Step 6: Build check**

  Run: `npx vite build --outDir dist-check-about --emptyOutDir`
  Expected: exit 0. Then remove `dist-check-about`.

### Task 4: Numbers

**Files:**
- Modify: `src/pages/Numbers.jsx`
- Delete: `src/components/ChargerArt.jsx`

**Interfaces:**
- Consumes: revised `inventory.js` (chargers photo, 4 OS names), `photos.alvinHandTruck`, `StatGrid`, `.link-more`.
- Produces: laptop-first Numbers page with open lists, one-line estimates, no drawing, no pills.

- [ ] **Step 1: Rewrite the header and summary**

  - Header lead: "200 laptops from Alvin ISD and Klein ISD, plus 200 chargers. Every item came to us retired from its school district." "Last updated ..." becomes `text-sm text-ink`.
  - `summary` order: 200 laptops sourced; 200 chargers collected; 2 school districts; "In progress" devices deployed (`compact: true`). Keep `StatGrid`.

- [ ] **Step 2: Replace inventory cards with open model blocks**

  - Delete the "One card per model..." paragraph. Delete the `ChargerArt` import and `src/components/ChargerArt.jsx`.
  - Grid `mt-10 grid gap-10 lg:grid-cols-3 lg:gap-8`; each `<li>` is open (no border/bg/padding): plain photo `aspect-[4/3] w-full rounded-xl object-cover` for all three cards (`card.photo` now exists for chargers); caption `mt-2 text-sm text-ink`; `district · count units` `mt-5 text-sm text-muted`; name `text-xl font-extrabold leading-tight tracking-tight`; specs as plain text joined with ` · ` (`mt-2 text-sm leading-relaxed text-ink`); status "Collected" plain `text-sm font-medium text-ink`; one-line estimate `<p className="mt-3 text-sm font-semibold leading-relaxed text-heading tabular-nums">{usd(card.used.value)} used ({card.used.each}) · {usd(card.retail.value)} retail ({card.retail.each})</p>`.
  - Total line: "All 200 laptops and 200 chargers, low-end estimate: **$9,500 used value**. Retail replacement: $27,000." (uses `inventoryTotals`, `text-base leading-relaxed text-ink`).

- [ ] **Step 3: Flatten the bench notes and "Where it came from"**

  - Bench: remove the `chip` constant; specs become one plain line `Intel Pentium Silver · 4 GB single-channel RAM · 128 GB SSD` (`text-sm text-ink`). Left column "Operating systems in testing": simple hairline list (`border-t border-line`, each `border-b border-line py-3 text-base font-medium text-ink`) of `bench.operatingSystems`; no bordered rows, no "In testing" pills. Right column "What we check": check list `text-base leading-relaxed text-ink`, note `text-base leading-relaxed text-ink` with a top hairline. Remove both card shells.
  - "Where it came from": remove the batch cards (no border/bg); each batch is an open block with logo, district, model, detail (`text-base text-ink`), plain "Collected" + date (`text-sm text-muted`). Hand truck photo plain `aspect-[4/3] w-full rounded-xl object-cover` with caption below `text-sm text-ink`. "Read the Klein ISD pickup story" becomes `.link-more`.
  - Accordion: keep `<details>` but as an open top-border block (`group border-t border-line pt-6`, no `rounded-xl border bg-surface`); summary stays extrabold; value totals become open blocks (no small bordered boxes); value notes rows use `text-base leading-relaxed text-ink`; totals line `text-sm text-ink` (bump sizes).

- [ ] **Step 4: Build check**

  Run: `npx vite build --outDir dist-check-numbers --emptyOutDir`
  Expected: exit 0. Then remove `dist-check-numbers`.

### Task 5: Curriculum

**Files:**
- Modify: `src/pages/Curriculum.jsx`
- Modify: `src/components/curriculum/WeekExplorer.jsx`
- Modify: `src/components/curriculum/WeekPanel.jsx`
- Modify: `src/components/curriculum/PitchFrame.jsx`
- Modify: `src/components/curriculum/Agenda.jsx`
- Modify: `src/components/curriculum/CodeBlock.jsx`
- Modify: `src/components/curriculum/CurriculumArt.jsx`
- Modify: `src/components/curriculum/curriculum.css`

**Interfaces:**
- Consumes: `curriculumMeta`, `weeks`, `capstone` (label "Demo Day · Finale"), `safetyRules`, `photos.laptopStacks`, `photos.michelleLaughing`; `.link-more`.
- Produces: separate-program hero with real photo, no stat boxes or jump links, 8-week list without a numbered 12 row, separate Demo Day block, open week panels, working print CSS.

- [ ] **Step 1: Rewrite the hero**

  - Delete `quickLinks`, the quick-link `<nav>`, the fact `<dl>` stat boxes, the `factCellBorders` array, and the `HeroBenchArt` / week-panel `WeekArt` usages. Drop the `HeroBenchArt` and `WeekArt` exports from `CurriculumArt.jsx` (keep `SafetyIcon` and `MissionArt`); prune their unused rules from `curriculum-art.css` if they become unused.
  - Lead paragraph: "Our Arduino workshop is a separate program from our laptop work. Eight weekly sessions run 60 minutes each for pairs sharing one Arduino Uno kit. Pairs wire a circuit, write the code, and leave with something that blinks, buzzes, or moves. The program ends with Demo Day, a 90-minute showcase."
  - Hero figure: plain `<img>` of `/photos/laptop-stacks.jpg` (`photos.laptopStacks.alt`), `aspect-[4/3] w-full rounded-xl object-cover`, caption "Stacks of Dell Latitude 3130s during a build session." (`text-sm text-ink`). No dot texture, no illustration, no `.photo-frame`.

- [ ] **Step 2: Flatten the safety list, overview, and capstone**

  - Safety: remove card shells and keep `SafetyIcon`; `<ul className="mt-8 grid gap-x-10 gap-y-0 sm:grid-cols-2">`, each `<li className="flex gap-4 border-t border-line py-5">` with title `text-lg font-extrabold` and detail `text-base leading-relaxed text-ink`.
  - Overview: remove the outer `rounded-xl border bg-surface` wrapper; intro text: "Each week adds one new idea and one new part. Every weekly session is 60 minutes, built for pairs. The program ends with a 90-minute Demo Day." Keep the 8 week `<button>` rows and their 4-span DOM structure (print CSS depends on it); rows are open with hover `bg-wash` and no border shell. Delete the 9th `<li>` (the "12" capstone row). Replace the old note with a separate block after the list: `<div className="mt-8 border-t border-line pt-6"><p className="max-w-2xl text-base leading-relaxed text-ink">After week 8 comes {capstone.title}: a 90-minute showcase with live demos, open play, and awards.</p><a href="#capstone" className="link-more mt-3">See Demo Day</a></div>`.
  - Capstone: drop the `role-pill` label; materials as plain inline text (`Assembled projects · Laptops · ...`, `text-base text-ink`); keep `Agenda tone="wash"`; replace the `WeekArt` figure with a plain photo of `/photos/michelle-laughing.jpg` (`photos.michelleLaughing.alt`), `aspect-[4/3] w-full rounded-xl object-cover`, caption "Michelle during a build session." (`text-sm text-ink`); keep `PitchFrame`.

- [ ] **Step 3: Open up the week explorer and panels**

  - `WeekExplorer.jsx`: tabs become open items without `rounded-xl border` boxes (e.g. `border-b border-line` rows on desktop with the active tab `text-heading` + a 2px teal bottom/left rule; no pill). Keep `role="tablist"`, roving tabindex, arrow/Home/End keys, horizontal swipe on phones, sticky desktop list. Remove the tiny `text-[10.5px]` "Week N" overline. The tabpanel wrapper loses `rounded-xl border bg-surface` (open, top hairline or plain).
  - `WeekPanel.jsx`: remove the dot texture and the `photo-frame` `WeekArt` tile (drop `WeekArt` import/use); remove `role-pill` ("Big idea") and `status-tag` ("{minutes} minutes") — use plain `<p className="text-sm font-medium text-ink">{week.minutes} minutes</p>` and a plain paragraph for the big idea; materials become a plain text line (`week.materials.join(' · ')`, `text-base text-ink`) plus `materialsNote`; step numeral badges lose borders (`text-sm font-semibold tabular-nums text-heading`); "Pick a track", extras, mission cards, V1 rule, and instructor notes lose card shells and background boxes, using `border-t border-line pt-6` section separators; remove `lg:odd:rotate-[-0.5deg] lg:even:rotate-[0.5deg]`; mission concepts become plain `text-sm font-medium text-ink`; previous/next buttons lose the bordered box (`inline-flex items-center gap-3 rounded-lg px-2 py-2 text-left hover:bg-wash`). Keep `WeekDot`, `MissionArt`, `CodeBlock`, `Agenda`, `PitchFrame`, and heading hierarchy (`h3` week title, `h4` subsections). Bump all `text-[15px]` to `text-base` and `text-muted` body copy to `text-ink`.
  - `PitchFrame.jsx`: remove the rounded bordered box around the four lines (plain list with top/bottom rules or open); bump bracket spans to `text-base`; keep print hooks (`pitch-frame`).
  - `Agenda.jsx`: keep the bar and list; bump text sizes (`text-sm` minimum); the caption color rule stays.
  - `CodeBlock.jsx`: keep the dark code block and Copy button; bump the label to `text-sm`; code text stays at its readable size.
  - `curriculum.css`: keep all print rules working against the new DOM. Remove `.curriculum-dots` if unused. Update `#safety ul > li` print styles, `#overview ol > li > button` four-span grid rules, `.week-panel` rules, and the hidden-photo selectors (photos are now plain `<figure>` with `print:hidden`; keep hiding them). Keep `@page`, the white-paper tokens, `week-explorer`, `week-panel`, `code-block`, `agenda-bar`, `pitch-frame`, and `curriculum-page` hooks.
  - Closing CTA: bump body copy to `text-base text-ink`; buttons stay.

- [ ] **Step 4: Build and print check**

  Run: `npx vite build --outDir dist-check-curriculum --emptyOutDir`
  Expected: exit 0. Then remove `dist-check-curriculum`. In the browser, confirm all eight weeks render, Demo Day appears after week 8 with no "12", and `#overview` + week tabs still work.

### Task 6: Donate, ContactForm, and Volunteer

**Files:**
- Modify: `src/pages/Donate.jsx`
- Modify: `src/components/ContactForm.jsx`
- Modify: `src/pages/Volunteer.jsx`

**Interfaces:**
- Consumes: `site`, `donate` from `src/config.js`; `SUBMIT_ENDPOINT`; `.link-accent`, `.btn-primary`, `.btn-secondary`.
- Produces: stacked Money/Supplies/Laptops sections, one email on Donate, no grid gap, no "Hack Club Bank", no pill roles on Volunteer, unboxed forms with unchanged submit behavior.

- [ ] **Step 1: Rebuild Donate as three stacked sections**

  - Keep the header (`h1` "Donate", lead).
  - Delete the three-card grid, `parts`, `wishlistItems`, `dropItems`, `chipClass`, `cardClass`, and the Chip-in/Amazon/article markup. Replace with one container holding three stacked sections separated by `border-t border-line py-10 sm:py-12`, each a `lg:grid lg:grid-cols-[14rem_1fr] lg:gap-10` row:
    1. **Money** — h2 "Money"; copy: "Parts and supplies are the steady cost. A charger is about $5, a battery $15, and an SSD $25. Gifts go through HCB, our fiscal sponsor." Button `Chip in through HCB` (or `Email us to chip in` when `hcbUrl` is null; keep `hcbExternal` target/rel logic and `hcbHref`).
    2. **Supplies** — h2 "Supplies"; copy: "The small supplies we go through fastest: chargers, batteries, SSDs, and cleaning supplies. The Amazon wishlist has the exact items." Button `Open the Amazon wishlist` (new tab, `noopener noreferrer`).
    3. **Laptops** — h2 "Laptops"; two short paragraphs: "**Need a laptop for a student?** Use the contact form and choose \"Request a laptop for a student\". Tell us the student's school and what they need a computer for. Leave student names out for now." and "**Donating laptops?** Tell us the model, the count, and roughly where you are." Buttons: `btn-primary` "Request a laptop" → `#contact`; `btn-secondary` "Donate laptops" → `#contact`. No email address in this section.
  - Below the three sections add one wide plain figure of `/photos/alvin-pickup-trunk.jpg` (`aspect-[2/1] w-full rounded-xl object-cover`, caption "Dell Latitude 3130s from the first Alvin ISD pickup.").
  - Handover: update step 3 OS list to "Lubuntu, Linux Mint Xfce, ChromeOS Flex, and Raspberry Pi Desktop"; step 4 says "Finished laptops will be placed through Build It, Keep It workshops, counselor referrals, or community lending libraries." Remove pill/chip styling if any; step body `text-base leading-relaxed text-ink`.

- [ ] **Step 2: Fix the contact section and ContactForm**

  - `#contact` section: keep the wash band and 2-column grid; wrap `<ContactForm />` in a single `<div>` grid child. Left column becomes: h2 "Send us a note"; paragraph "Donate a laptop or supplies, or request a laptop for a student. Tell us what you have or need and we will reply by email."; the HCB note ("We are a nonprofit project fiscally sponsored by HCB." with the existing link); and the single mailto email (`text-base`, keep `[overflow-wrap:anywhere]`). Remove the duplicate inline Amazon wishlist sentence. Body copy `text-base leading-relaxed text-ink`; use `py-14 sm:py-16` so the space above the footer is only normal section padding.
  - `ContactForm.jsx`: delete the trailing "Prefer email? Write to ..." paragraph and the `{site.email}` error mention (error text: "Something went wrong. Please try again."); remove the outer card shell on the form and the success panel (`grid gap-5`, no `rounded-xl border bg-surface p-6 sm:p-8`). Keep every field, name, required flag, `_gotcha` honeypot, success state, button "Send message", and the `Want to help on the bench? Volunteer` link (inline `.link-accent`). Bump helper text to `text-sm text-ink`. Remove the unused `site` import. Do not change the fetch/payload logic.

- [ ] **Step 3: Clean the Volunteer page**

  - Remove `.photo-frame` on `/photos/michelle-laughing.jpg` (plain `aspect-[4/3] w-full rounded-xl object-cover`).
  - Replace the role pills with plain text: "Hardware Bench · Workshops · Outreach · Website" (`text-base font-medium text-ink`) under "Where you can help".
  - "Other ways to help": keep one email occurrence; remove the standalone underlined "Donate or request a laptop" mini-link. Use: "Just want to donate a device or request one for a student? Use the contact form or email projectdigitaldivide.org@gmail.com." with "contact form" as an inline `.link-accent` link to `/donate#contact`.
  - Remove the outer card shell on the form and success panel (`grid gap-5`); bump the helper line to `text-sm text-ink`. Keep all fields, radio options, honeypot, submit logic, and success state unchanged.

- [ ] **Step 4: Build check**

  Run: `npx vite build --outDir dist-check-donate --emptyOutDir`
  Expected: exit 0. Then remove `dist-check-donate`.

### Task 7: Whole-site verification

**Files:**
- No source edits unless a defect is found (fix in the owning task's files).

**Interfaces:**
- Consumes: all tasks.
- Produces: verification report with route, viewport, and theme results.

- [ ] **Step 1: Run the production build**

  Run: `npm run build`
  Expected: exit 0; `public/sitemap.xml` still has 9 URLs.

- [ ] **Step 2: Static audit**

  Run: `grep -rnE "role-pill|status-tag|photo-frame|tilt-l|tilt-r|Hack Club Bank|mini Windows 11|back in use|Week 12|One card per model|About you|One bench|one bench|BirdPets|ChargerArt|PhotoGallery" src`
  Expected: no matches in `src` (historical comments must also be removed or reworded). Also grep for `text-xs|text-\[11px\]|text-\[13px\]|text-\[10\.5px\]|text-\[12\.5px\]` outside `CodeBlock.jsx` and `curriculum.css` → none.

- [ ] **Step 3: Browser sweep**

  With the dev server on preview port 3001, check `/`, `/about`, `/numbers`, `/curriculum`, `/donate`, `/newsletter`, `/newsletter/klein-isd-pickup`, `/volunteer`, `/nope` at 1440, 390, and 320 px in light and dark:
  - no horizontal overflow (`scrollWidth - innerWidth <= 0`), no console errors;
  - header and footer link sets match; "Request a laptop" in header, mobile menu, footer, hero, and Donate laptops section → `/donate#contact`;
  - Home h1 is "Getting old school laptops to Houston students."; the one-sentence laptop count is present; three routes read "Planned"; no BirdPets;
  - About has one intro of the three leads (no gallery strip, no bio dialog), heading "The three of us.", no "one bench", quote names Michelle Truong, Evelyn and Rico images load (new files return 200);
  - Numbers says "200 laptops", has no drawing, one-line estimates, ChromeOS Flex, no "mini Windows 11";
  - Curriculum has no stat boxes or jump links, no "12", real photos load, eight week tabs work, print preview shows all eight weeks;
  - Donate has Money/Supplies/Laptops, "HCB" (no "Hack Club Bank"), exactly one occurrence of `projectdigitaldivide.org@gmail.com`, no blank grid row above the footer;
  - light/dark contrast passes AA (reuse the earlier audit method or check computed colors on changed text).

- [ ] **Step 4: Record the result**

  Report PASS/ISSUES with the build exit status, grep output, and the browser measurements. Fix any issue in the owning task's files and re-run the failing check only.

---

## Run 2 — Polish Pass (Swarm)

Todolist:

- [x] **1. Frame.** Re-audit all 9 routes against the review. Residual items: truth wording ("get them to" → "get them ready"; posts say "testing three placement models" while Home says Planned), Home CTA band shares the footer's slate so the two blocks merge, Numbers shows "In progress / devices deployed", Numbers card estimates wrap on phones and captions misalign across the three columns, "Collected 2026" reads wrong, dead CSS tokens and stale team data/comments, and Evelyn's headshot crop is looser than the other leads.
- [x] **2. Fan out.** 4 file-disjoint workers:
  - **Home** — `src/pages/Home.jsx`: lead wording; CTA band from `bg-band` to open `bg-wash border-t` with standard buttons.
  - **Copy & truth** — `src/pages/About.jsx` (intro line only), `src/content/posts/welcome.md`, `src/content/posts/klein-isd-pickup.md`, `src/lib/seo.js`, `index.html`: "get them ready" wording; posts say routes are planned and use Home route names.
  - **Numbers** — `src/pages/Numbers.jsx`, `src/data/inventory.js`: 0 placed with students yet; one-line estimates; aligned captions at lg; "Collected in <date>".
  - **Foundation** — `src/index.css`, `src/components/curriculum/curriculum.css`, `src/components/curriculum/Agenda.jsx`, `src/data/team.js`, `public/team/evelyn-headshot.jpg`: remove dead tokens, inline the Agenda tone constant, update the stale team comment and drop unused fields, tighter 4:5 headshot crop for Evelyn.
- [x] **3. Aggregate.** Final build, static greps, browser sweep (1440/390/320, light/dark, print), visual check, then a read-only fresh-eyes verifier. Verifier issues fixed: welcome post line 18 future tense, dead `each`/`laptopUnitCost`/`curriculumMeta`/`--radius-btn` removed, temp screenshots deleted.
- [x] **4. Report.** Result table, issue one-liners, gaps.
