# Official Brand System and Site Layout Fixes Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Lock one official brand system anchored to the bird logo across both themes (tokens, Inter, 85 / 10 / 5 surfaces, guardrails, glass), cut the header to four links plus Volunteer with a larger logo and wordmark, fix the Home hero, stats, What We Do, and newsletter layout gaps, and swap the six robotic copy lines.

**Architecture:** Keep React 18 + Vite 5 + Tailwind 3.4 and the `.dark`-on-`<html>` theme. Put the spec's CSS variable block verbatim in `src/index.css` and map Tailwind colors through `rgb(from var(...) r g b / <alpha-value>)` so opacity modifiers keep working. Apply the visual system through the existing shared classes and component files; add one `BrandMark` component for the cropped logo tile. No routes, data figures, facts, or dependencies change.

**Tech Stack:** React 18.3, Vite 5.4, Tailwind CSS 3.4.19, React Router 6, lucide-react 0.456, react-helmet-async, react-markdown. No new packages.

**Spec:** `docs/superpowers/specs/2026-12-23-official-brand-system.md`

## Global Constraints

- Core brand: slate `#2D556E` (hover `#1F3E51`), teal `#4DB7A9`, mid teal `#278693`, cyan `#A3E8DE`. Legacy `#1A5C75` -> `#46C0A9` is print-only and absent from site UI. Drop `#67C9BD`, `#1F3F52`, the old `navy` / `teal` / `pale` scales, and every near-duplicate teal key.
- Light tokens: bg `#FAFAF8`, bg-alt `#F2F2EE`, surface `#FFFFFF`, border `#E4E4DF`, text `#14191C`, body `#4A555C`, subtle `#66727A`. Dark tokens: bg `#0E1A1F`, bg-alt `#122026`, surface `#17272E`, border `#263B44`, text `#F2F5F7`, body `#A3B4BC`, subtle `#7C9099`.
- Primary button: light `#2D556E` / white, hover `#1F3E51`; dark `#4DB7A9` / `#0E1A1F`, hover `#A3E8DE`. Never `#4DB7A9` or `#46C0A9` text or buttons on white.
- Status pill `Collected`: light `#A3E8DE` bg / `#10323B` text; dark `rgba(77,183,169,0.16)` bg / `#A3E8DE` text. Bold band: light `#2D556E` with `#FFFFFF` / `#A3E8DE`; dark `#1B3644` with `#F2F5F7` / `#A3E8DE`.
- Glass: `rgba(255,255,255,0.72)` light / `rgba(23,39,46,0.72)` dark, `blur(18px) saturate(150%)`, border `rgba(255,255,255,0.65)` / `rgba(163,232,222,0.22)`, small localized slate / teal radial glow behind the drawer only; reduced-transparency and high-contrast fallbacks stay.
- Font Inter everywhere (`Inter:opsz,wght@14..32,400..800`); 800 for headlines and big numbers with leading 1.08-1.12, 600 for buttons / labels, 400-500 body. No other font loads.
- Radii: 8px buttons, 12px cards / photo frames, 6px inner images, 4px chips / status tags, 20px dialog.
- Copy: plain English, exact copy swaps from the spec, no exclamation marks or emoji; never invent facts, numbers, quotes, or specs. `$12` leaves Home only; `src/data/inventory.js` figures stay unchanged.
- Theme stays light by default, storage key `pdd:theme`, theme-color `#FAFAF8` / `#0E1A1F` in `index.html`, the pre-paint script, and `useTheme.js`.
- Bans: teal / mint tinted section backgrounds, colored photo borders, accent dashes above headings, pill buttons or nav pills, `font-mono` classes.
- No new dependencies; no route or sitemap changes (9 URLs). Update `HANDOFF.md` and `docs/handoff/*` with the pass.

## Review Focus

- **Responsive heading leading:** `sm:text-*` utilities reset `line-height` to 1 on desktop, so every h1, h2, and big number with a responsive size also carries a matching `sm:leading-[1.08]` or `sm:leading-[1.1]` and keeps the ratio at 1440.
- **CSS variable colors with alpha modifiers:** `bg-canvas/85`, `bg-canvas/95`, `bg-canvas/90`, `text-heading/65`, `border-heading/15`, and focus rings such as `ring-brand-slate/20` still resolve after the triplet `--c-*` tokens are replaced by the spec's hex and `rgba()` variables.
- **Buttons on the dark band:** the white Volunteer button on the Home action band keeps slate text and white fill in both modes, the project's own `.btn-primary` dark teal fill never leaks through, and the hover state stays readable (white on band in light, slate on cyan hover in both).
- **Header at 320px:** the larger bird mark and 16px bold wordmark stay single-line without touching the theme toggle or menu button and without horizontal overflow at 320, 340, 360, 390, and 1024 px.
- **Shared glass dialog:** both the leader bio and the photo viewer use the new glass variables, the localized backdrop glow stays centered behind the centered drawer (no corner-wide wash), and Esc, focus return, and the photo viewer counter still work.

---

### Task 1: Foundation (tokens, fonts, shared CSS)

**Files:**
- Modify: `tailwind.config.js`, `index.html`, `src/index.css`, `src/hooks/useTheme.js`, `src/components/curriculum/curriculum.css`, `src/components/curriculum/curriculum-art.css`

**Interfaces:**
- Produces: CSS variables `--brand-{slate,slate-hover,teal,mid,cyan}`, `--bg`, `--bg-alt`, `--surface`, `--border`, `--text`, `--text-muted`, `--text-subtle`, `--btn-*`, `--pill-*`, `--band-dark-*`, `--glass-*`, `--radius-*`, `--font-sans`, `--focus`; Tailwind keys `brand.{slate, slate-hover, teal, mid, cyan}`, `band.{DEFAULT, text, muted}`, semantic `canvas`, `wash`, `surface`, `heading`, `line`, `ink`, `muted`; `fontFamily.display/sans/mono` all `var(--font-sans)`.
- Produces: updated `.btn-primary`, `.btn-secondary`, `.link-accent`, `.field-label`, `.field-input`, `.status-tag`, `.status-done`, `.status-open`, `.role-pill`, `.photo-frame`, `.leader-dialog`, `.prose-pdd` classes.

- [x] **Step 1:** Replace the `--c-*` token block in `src/index.css` with the spec `:root` and `.dark` blocks, add `--focus` (slate light / teal dark), and replace every `rgb(var(--c-*))` reference in the CSS files with the new variables.
- [x] **Step 2:** Point `tailwind.config.js` at the variables with `rgb(from var(...) r g b / <alpha-value>)`; remove `raised`, the old brand keys, and the `navy` / `teal` / `pale` scales; set all three font families to `var(--font-sans)`.
- [x] **Step 3:** Update the shared classes: `.btn-primary` uses `var(--btn-bg)` / `var(--btn-text)` and `:hover` `var(--btn-hover)` with no `dark:` fill variants (so band overrides work); `.status-done` uses `var(--pill-bg)` / `var(--pill-text)`; `.photo-frame` and `.prose-pdd figure` move to `rounded-xl`; `.leader-dialog` uses the glass variables, `blur(18px) saturate(150%)`, a neutral dim backdrop with a small centered teal / slate glow, and keeps reduced-transparency and contrast fallbacks.
- [x] **Step 4:** Load only Inter in `index.html`; set theme-color to `#FAFAF8` / `#0E1A1F` in `index.html` and `src/hooks/useTheme.js`.
- [x] **Step 5 (verified):** `npm run build` exit 0; built CSS contains `rgb(from var(--bg) r g b / ...)`, `.bg-band`, `.text-band-muted`, `.btn-primary`; Home computed styles match light and dark token values (see Task 6 verification).

---

### Task 2: Chrome (BrandMark, header, footer, skip link)

**Files:**
- Create: `src/components/BrandMark.jsx`
- Modify: `src/components/Navbar.jsx`, `src/components/Footer.jsx`, `src/components/Layout.jsx`

**Interfaces:**
- Produces: `export default function BrandMark({ className = '' })` (cropped `/PDD2048light.jpg` / `/PDD2048dark.jpeg` tile; size from `className`).

- [x] **Step 1:** Add `BrandMark` with `overflow-hidden rounded-[8px]` and `scale-[1.38]` on both images (`dark:hidden` / `hidden dark:block`).
- [x] **Step 2:** In `Navbar.jsx`, replace the links array with About, Numbers, Newsletter, Donate (remove `end` props and the Home / Curriculum links); use `<BrandMark className="h-8 w-9 sm:h-9 sm:w-10" />` inside the home link; wordmark `whitespace-nowrap font-display text-base font-bold leading-none tracking-tight text-brand-slate max-[359px]:text-sm dark:text-heading sm:text-[17px]`; active underline `decoration-brand-teal`; mobile menu shows the same four links plus Volunteer.
- [x] **Step 3:** Move `Footer.jsx` to `border-t border-white/15 bg-band text-band-text` with `text-band-muted` secondary copy, links, and social icons; keep all 7 footer links; use `<BrandMark className="h-10 w-10" />`.
- [x] **Step 4:** Update the skip link in `Layout.jsx` to `focus:bg-brand-slate focus:text-white dark:focus:bg-brand-teal dark:focus:text-[#0E1A1F]`.
- [x] **Step 5 (verified):** Header renders About, Numbers, Newsletter, Donate, toggle, Volunteer at 1024 px; single-line wordmark at 320-1024 px with no overflow; mobile menu lists About, Numbers, Newsletter, Donate, Volunteer.

---

### Task 3: Home page

**Files:**
- Modify: `src/pages/Home.jsx`, `src/components/StatGrid.jsx`, `src/components/WhatWeDo.jsx`

**Interfaces:**
- Keeps `StatGrid({ items, className })`; 3 items render a `grid-cols-3 divide-x` edge-to-edge row, 4 items keep the 2 / 4-column layout and compact value.
- `WhatWeDo` route objects gain an optional `link: { to, label }` rendered as a `.link-accent` `Link`.

- [x] **Step 1:** Hero: h1 "Old school laptops, back in use." (`text-[clamp(2.5rem,5.2vw,4rem)] font-extrabold leading-[1.08] tracking-[-0.03em]`), grid `lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 xl:gap-12`, photo `aspect-[4/3]`, keep `h1Ref` and `BirdPets`.
- [x] **Step 2:** Stats: three items (400, 200, 2), drop `$12` and the `pilotStatus` import from Home; update `StatGrid` for the 3-column edge-to-edge row and `leading-[1.08]` plus `sm:leading-[1.08]`.
- [x] **Step 3:** WhatWeDo: top row h2 "How a laptop gets to a student" + paragraph + larger 4:3 Joshua photo; below, three route cards in `sm:grid-cols-3` (subheading removed), counselor copy swapped, first card links to `/curriculum` as "See the workshop curriculum".
- [x] **Step 4:** Newsletter: heading + "All posts" on one `items-baseline` row, subtitle "Updates from our pickups, fixes, and build sessions." at `max-w-2xl`, card content `pt-6`, dates without `font-mono`.
- [x] **Step 5:** Action band: `bg-band text-band-text`, body `text-band-muted`, `rounded-xl` cards, primary button white with `brand-slate` text and `brand-cyan` hover, secondary outlined `band-text`.
- [x] **Step 6 (verified):** At 1440 light, h1 renders two lines (64px / 69.12px, weight 800); stats row is `grid-cols-3 divide-x`; WhatWeDo cards are three 368px columns; subtitle width 672px; band and footer are `#2D556E` light / `#1B3644` dark; curriculum link navigates to `/curriculum`.

---

### Task 4: Inner pages

**Files:**
- Modify: `src/pages/About.jsx`, `Numbers.jsx`, `Donate.jsx`, `Volunteer.jsx`, `Curriculum.jsx`, `Newsletter.jsx`, `NewsletterPost.jsx`, `NotFound.jsx`

- [x] **Step 1:** Rename all brand tokens (`brand-navy` -> `brand-slate`, `brand-accent` -> `brand-teal`, `brand-accentSoft` -> `brand-cyan`, `brand-navyDeep` -> `brand-slate-hover`) and hard-coded colors (About video scrim `bg-[#0E1A1F]/25`, play button, Volunteer selected option, focus rings).
- [x] **Step 2:** Replace `rounded-[10px]` with `rounded-xl`; remove `font-mono`; set h1 leading 1.08 and h2 / card headings to extrabold with leading 1.1 (plus matching `sm:leading-*`), big numerals to leading 1.08.
- [x] **Step 3:** Keep copy, routes, data, and section structure unchanged (Newsletter page intro is not in the swap list).
- [x] **Step 4 (verified):** All eight pages pass the 1440 / 390 light and dark sweep for one h1, Inter, weight 800, leading 1.08 / 1.1, no overflow, and no console errors.

---

### Task 5: Components and content copy

**Files:**
- Modify: `src/components/WiderCircle.jsx`, `Testimonials.jsx`, `TeamGrid.jsx`, `PhotoGallery.jsx`, `ChargerArt.jsx`, `ContactForm.jsx`, `ErrorBoundary.jsx`, `PhotoPlaceholder.jsx`, `src/components/curriculum/Agenda.jsx`, `WeekExplorer.jsx`, `WeekDot.jsx`, `WeekPanel.jsx`, `PitchFrame.jsx`, `CodeBlock.jsx`, `src/content/posts/welcome.md`, `src/content/posts/klein-isd-pickup.md`, `src/data/photos.js`

- [x] **Step 1:** Token / radius / typography sweep as in Task 4; `bg-raised` -> `bg-surface`; `Agenda` tones become `bg-brand-slate dark:bg-brand-teal`, `bg-brand-mid dark:bg-brand-cyan`, `bg-heading/50`, `bg-heading/25` (mid teal is defined and used only here).
- [x] **Step 2:** Copy swaps: `welcome.md` excerpt ends "...started cleaning them up and getting them to local students."; `klein-isd-pickup.md` frontmatter `imageAlt`, markdown image alt, and counselor bullet use the new copy; `photos.js` `kleinWarehouse.alt` uses the new alt; captions / titles unchanged.
- [x] **Step 3 (verified):** Source greps find no `brand-navy`, `brand-accent`, `brand-accentSoft`, `brand-navyDeep`, `bg-raised`, `rounded-[10px]`, `font-mono`, or the five old copy strings; 20-route sweep passes; the Klein Home card caption shows the new alt text.

---

### Task 6: Docs and verification

**Files:**
- Create: `docs/superpowers/specs/2026-12-23-official-brand-system.md`, `docs/superpowers/plans/2026-12-23-official-brand-system.md`
- Modify: `HANDOFF.md`, `docs/handoff/01-project-and-pages.md`, `02-design-and-system.md`, `03-data-and-seo.md`, `04-photos-and-video.md`, `05-history-checks-open-items.md`

- [x] **Step 1:** Record the spec, plan, and handoff updates (this task).
- [x] **Step 2:** Build and browser verification: `npm run build` exit 0 (1885 modules; CSS 59.22 kB, JS 534.79 kB; sitemap 9 URLs); 10 routes x 1440 / 390 x light / dark sweep passes (one h1, Inter, 800 weight, 1.08 / 1.1 leading, no overflow, no old copy, no console errors); Home light and dark computed tokens confirmed; About leader dialog and PhotoGallery viewer confirmed; header fit at 320 / 340 / 360 / 390 / 1024 px; screenshots viewed for Home (1440 light and dark, 390 light) and the About leader dialog (1440 light).
- [x] **Step 3:** The integrator reruns `npm run build` after the final typography tweak and reviews the diff. On the user's follow-up request the pass was committed as `06e03b9` (`feat(design): apply the official brand system across the site`) and pushed to `origin/freebuff/f75fe105224f98691afb4e93`; not merged into `main` and not deployed.

---

## Execution notes

- Executed on December 23, 2026 with six parallel swarm workers (Foundation, Chrome, Home, Inner pages, Components + content, Docs; the Docs slice ran after a runner restart) on the working tree at base `9ca8696`. Each worker owned disjoint files; the integrator added the responsive `sm:leading-[1.08]` / `sm:leading-[1.1]` fixes after the browser check found that `sm:text-*` reset desktop line-height, then ran the build and browser checks.
- Not checked: live domain in a browser, forms end to end, a screenshot pass of every inner page (screenshots viewed cover Home, the About dialog, the Newsletter listing, Numbers, and the Curriculum weeks section), and reduced-motion / reduced-transparency / high-contrast emulation for this pass (the CSS rules are unchanged from the prior pass and still present).
- Caveats recorded in the spec and handoff: `#66727A` on `--bg-alt` measured 4.40:1 in this pass (resolved in `ac21077` on December 24, 2026: wash-band text now uses `text-ink`, 6.82:1 light / 7.79:1 dark, brand tokens unchanged); code blocks render Inter; the wordmark drops to 14px below 360px; `$12` stays in `src/data/inventory.js` pending the valuation decision while Home no longer shows it.
