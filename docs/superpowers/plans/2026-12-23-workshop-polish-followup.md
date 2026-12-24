# Workshop Polish Follow-Up Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Close what is still open from the December 23 design review inside the neutral palette: an interactive photo viewer for the About gallery, a bench drawing for the Numbers chargers card, and an anchored leader-dialog motion.

**Architecture:** Keep the React 18 + Vite 5 + Tailwind 3.4 stack and the neutral token system in `src/index.css`. Add two focused components (`PhotoGallery`, `ChargerArt`), one small `TeamGrid` change, and one CSS rule for the dialog origin. No routes, data figures, or dependencies change. The original review items are already on `main`; do not rebuild them (see the spec's status list).

**Tech Stack:** React 18.3, Vite 5.4, Tailwind CSS 3.4, React Router 6, lucide-react 0.456, react-helmet-async, react-markdown. No new packages.

**Spec:** `docs/superpowers/specs/2026-12-23-workshop-polish-followup.md`

## Global Constraints

- Palette, light (`src/index.css`): canvas `#FAF9F6`, wash `#F4F4F5`, surface `#FFFFFF`, raised `#FFFFFF`, ink `#4B5563`, muted `#656E7A`, heading `#11181C`, line `#E4E4E7`, focus `#2D556E`.
- Palette, dark: canvas `#0E1B1F`, wash `#132227`, surface `#17282E`, raised `#1C3038`, ink `#9FB1B8`, muted `#80969E`, heading `#F3F4F6`, line `#263940`, focus `#4DB7A9`.
- Brand keys in use: `brand-navy` `#2D556E`, `brand-navyDeep` `#1F3F52`, `brand-accent` `#4DB7A9`, `brand-accentSoft` `#67C9BD`. `#4DB7A9` is for small accents only: never small body text on light surfaces, never surfaces, borders, headings, or pills.
- Ban list stays: no teal/mint-tinted surfaces or borders, no `.hero-wash`, `.accent-bar`, `.stat-card`, `.stat-value`, `.stat-bar`, no accent dashes or bars above headings, no pill buttons or nav pills, no boxed stat cards, no hard offset shadows, no thick or colored photo-frame borders. Cards `rounded-[10px] border border-line bg-surface`; chips, status tags, role labels `rounded-md`; buttons and inputs `rounded-lg` (8px). Photos use `.photo-frame` only.
- Fonts stay Bricolage Grotesque (display), Instrument Sans (body), IBM Plex Mono (data, dates). No new fonts.
- Copy: plain English, short active sentences, sentence case headings, real facts only, no exclamation marks, no emoji, no "Oops". Never invent numbers, quotes, specs, events, photos, or partner names. Statuses stay "Collected", "In progress", "First batch". Say "fiscally sponsored by HCB", not "501(c)(3)".
- Valuation figures stay `$9,500` used / `$27,000` retail / `$12` unit cost in `src/data/inventory.js`; `inventoryCards` sums stay 4000+4500+1000 = 9,500 and 14000+10000+3000 = 27,000.
- Keep `data-rh="true"` on managed static SEO tags in `index.html`; titles stay `<Page> | Project Digital Divide` with no `&`; pages use `<Seo {...seo.x} />`; no new routes and no change to `sitemap.xml`.
- Theme stays light by default; storage key `pdd:theme`; theme-color `#FAF9F6` / `#0E1B1F`; `src/hooks/useTheme.js` and the inline script in `index.html` stay in sync.
- Accessibility: 2px `focus-visible` outline using `--c-focus` with 2px offset; native `<dialog>` opened with `showModal()`; Esc, backdrop click, and close button close it; focus returns to the trigger; decorative icons `aria-hidden="true"`; real alt text on every photo; one `h1` per page.
- Reduced motion, reduced transparency, and high contrast must keep working: the global reduced-motion rule zeroes animation and transition durations; `.leader-dialog` already has opaque and heading-border fallbacks.
- No new dependencies. Work on `main`; commit only when the user asks. Pushing to `main` uses `cloud_git` (`operation: push`, `branch: main`). No Freebuff co-author or attribution footer.
- Update `HANDOFF.md` and `docs/handoff/` after every code change; cite commits by subject (no "(this docs commit)" placeholders).

## Review Focus

- **Keyboard and focus in the photo viewer:** ArrowLeft/ArrowRight change the photo only while the dialog is open and must not scroll the page behind it; Esc, the close button, and backdrop click close it; focus returns to the exact gallery button that opened it.
- **Stepping while open:** Previous, Next, and arrow keys must not call `showModal()` again (that throws `InvalidStateError`); the dialog stays open, and the image, alt text, caption, and `1 / 3` counter update and wrap from 3 back to 1.
- **Click target and phone layout:** clicking the photo or the controls must not close the dialog, only the backdrop; at 390 px the portrait photo stays inside the viewport, the controls fit, and the page has no horizontal overflow before or after closing.
- **Reduced settings:** with `prefers-reduced-motion: reduce` the dialogs open without the 220 ms scale/lift animation; with `prefers-reduced-transparency: reduce` the dialog is opaque surface with no blur; with `prefers-contrast: more` its border is heading-colored.
- **Drawing honesty:** the chargers card must not look like a photo: `aria-label` says "Line drawing", the figcaption says "Bench drawing ... Photo coming soon.", no dashed placeholder remains on Numbers, and setting a real `photo` path renders an `<img>` instead. No hard-coded hex colors or new tokens are added.

---

### Task 1: About gallery photo viewer

**Files:**
- Create: `src/components/PhotoGallery.jsx`
- Modify: `src/pages/About.jsx`

**Interfaces:**
- Consumes: `aboutGallery` from `src/data/photos.js` (`Array<{ src, alt, caption }>`), `.leader-dialog` and `.btn-secondary` from `src/index.css`.
- Produces: `export default function PhotoGallery({ photos })` in `src/components/PhotoGallery.jsx`.

- [x] **Step 1: Write `src/components/PhotoGallery.jsx`**

Imports: `{ useEffect, useRef, useState }` from `react`; `{ ChevronLeft, ChevronRight, Maximize2, X }` from `lucide-react`.

State and behavior:

```jsx
const [index, setIndex] = useState(null)
const dialogRef = useRef(null)
const openerRef = useRef(null)
const current = index === null ? null : photos[index]

const openAt = (i, button) => {
  openerRef.current = button
  setIndex(i)
}
const close = () => dialogRef.current?.close()
const show = (delta) =>
  setIndex((i) => (i === null ? i : (i + delta + photos.length) % photos.length))

useEffect(() => {
  const dialog = dialogRef.current
  if (!dialog) return
  if (index !== null && !dialog.open) dialog.showModal()
}, [index])
```

Layout: render a fragment with the existing grid `<div className="grid gap-6 sm:grid-cols-3">`. Keep the current figure markup from `About.jsx`: `<figure className={['photo-frame', i === 0 ? 'tilt-l' : i === 2 ? 'tilt-r' : ''].join(' ')}>` with the same photo, `loading="lazy"`, and `<figcaption>{p.caption}</figcaption>`. Wrap only the `<img>` in a button:

```jsx
<button
  type="button"
  className="relative block w-full cursor-zoom-in rounded-[6px] text-left"
  aria-haspopup="dialog"
  aria-label={`Enlarge photo: ${p.caption}`}
  onClick={(e) => openAt(i, e.currentTarget)}
>
  <img src={p.src} alt={p.alt} loading="lazy" className="aspect-[4/5] w-full object-cover" />
  <span
    aria-hidden="true"
    className="pointer-events-none absolute right-2 top-2 rounded-md border border-line bg-canvas/90 p-1.5 text-muted"
  >
    <Maximize2 size={14} />
  </span>
</button>
```

Dialog: one native `<dialog ref={dialogRef} className="leader-dialog m-auto w-[calc(100%-2rem)] max-w-2xl p-0" aria-labelledby="photo-dialog-caption">` with `onClose={() => { setIndex(null); openerRef.current?.focus() }}`, an `onClick` that calls `close()` only when `e.target === dialogRef.current`, and an `onKeyDown` that calls `e.preventDefault()` and `show(-1)` for `ArrowLeft` or `show(1)` for `ArrowRight`. When `current` is set, render inside one `<div className="relative max-h-[86dvh] overflow-y-auto p-3 sm:p-4">`:

- the close button copied from `TeamGrid.jsx` (`aria-label="Close photo"`, `X` size 18, `absolute right-3 top-3 z-10`),
- `<figure className="rounded-[10px] border border-line bg-surface p-2 sm:p-2.5">` with `<img src={current.src} alt={current.alt} className="mx-auto block max-h-[58dvh] w-auto max-w-full rounded-[6px] object-contain" />` and `<figcaption id="photo-dialog-caption" className="px-1.5 pb-1 pt-2.5 text-[13px] leading-snug text-muted">{current.caption}</figcaption>`,
- a controls row `<div className="mt-3 flex items-center justify-between gap-3 px-1">`: a `btn-secondary px-3 py-2` button `Previous` with `ChevronLeft size={16}` calling `show(-1)` (`aria-label="Previous photo"`), `<span aria-live="polite" className="font-mono text-xs text-muted">{index + 1} / {photos.length}</span>`, and a matching `Next` button with `ChevronRight size={16}` calling `show(1)` (`aria-label="Next photo"`). All icons are `aria-hidden="true"`.

- [x] **Step 2: Use it in `src/pages/About.jsx`**

Add `import PhotoGallery from '../components/PhotoGallery'` and replace the inline `<div className="grid gap-6 sm:grid-cols-3">…</div>` gallery mapping with `<PhotoGallery photos={aboutGallery} />`. Keep the wrapping `<section className="container-content px-6 pb-16 sm:px-10 sm:pb-24" aria-label="Photos from pickups and build sessions">` unchanged. Remove imports that become unused.

- [x] **Step 3: Run `npm run build`**

Expected: exit 0.

- [x] **Step 4: Check in Playwright on `/about` at 1440 and 390 px, light and dark**

Expected: the gallery section has 3 `button[aria-haspopup="dialog"]`; clicking the first opens `dialog.leader-dialog[open]` with `backdrop-filter` containing `blur(18px)`, alt equal to `/photos/michelle-holding-laptops.jpg`'s alt, caption equal to its caption, and `1 / 3`; clicking the photo keeps the dialog open; record `window.scrollY`, press `ArrowRight`, and confirm it shows `/photos/joshua-coffee-break.jpg` and `2 / 3` with the dialog still open and `window.scrollY` unchanged; `Next` on `3 / 3` wraps to `1 / 3`; `Escape` closes and `document.activeElement` is the first gallery button; reopening the second photo and clicking the backdrop at (10, 10) closes and returns focus to the second button; at 390 px the open dialog's bounding box stays inside the 390 px viewport; with `prefers-reduced-motion: reduce` its `animationDuration` is not `0.22s`; with `prefers-reduced-transparency: reduce` its `backdropFilter` is `none` and its background is the opaque surface color; with `prefers-contrast: more` its computed border color is the heading color (`rgb(17, 24, 28)` in light); no page console errors; `scrollWidth - innerWidth <= 0` at 390 px.

- [x] **Step 5: Commit (only when the user asks)**

```bash
git add src/components/PhotoGallery.jsx src/pages/About.jsx
git commit -m "feat(about): add an interactive photo viewer to the bench gallery"
```

---

### Task 2: Bench drawing for the chargers card

**Files:**
- Create: `src/components/ChargerArt.jsx`
- Modify: `src/pages/Numbers.jsx`
- Modify: `src/data/inventory.js`

**Interfaces:**
- Produces: `export default function ChargerArt({ className = '' })` in `src/components/ChargerArt.jsx`.
- Keeps `inventoryCards[2].photo` as `null`; swaps only its `photoCaption`.

- [x] **Step 1: Write `src/components/ChargerArt.jsx`**

Return one inline `<svg viewBox="0 0 400 300" role="img" aria-label="Line drawing of a coiled Dell 65W USB-C charger and Lenovo 45W USB-C charger" preserveAspectRatio="xMidYMid meet">` whose `className` is `['block w-full rounded-[6px] border border-line bg-wash text-brand-navy dark:text-brand-accent', className].join(' ')`. Use `fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"` on the linework. Draw, in a plain bench-manual style: a horizontal bench line near y=245; a larger rounded-rectangle brick with two prongs, a USB-C port, and the label `65W`; a smaller brick at a slight angle with prongs, port, and `45W`; one coiled cable (three loop arcs) ending in a USB-C plug; a few short tick marks. Brick faces use `className="fill-surface"`; label `<text>` uses `className="fill-current font-mono text-[11px] font-semibold"` with `stroke="none"`. No hex values, no new colors, no animation.

- [x] **Step 2: Use it in `src/pages/Numbers.jsx`**

Replace `import PhotoPlaceholder from '../components/PhotoPlaceholder'` with `import ChargerArt from '../components/ChargerArt'`. In the inventory card figure, replace the `<PhotoPlaceholder … />` branch with `<ChargerArt className="aspect-[4/3] w-full" />` (keep the `<img>` branch and its caption unchanged). Change the section lead to: "One card per model, with a real photo where we have one and a drawing where the photo is still to come. Values are low-end estimates, not appraisals."

- [x] **Step 3: Update the caption in `src/data/inventory.js`**

Set the chargers card `photoCaption` to `'Bench drawing: coiled Dell 65W and Lenovo 45W USB-C chargers. Photo coming soon.'`. Leave `photo: null`, the specs, counts, and values unchanged.

- [x] **Step 4: Run `npm run build`**

Expected: exit 0.

- [x] **Step 5: Check in Playwright on `/numbers` at 1440 and 390 px, light and dark**

Expected: the chargers card contains `svg[role="img"]` whose `aria-label` starts with "Line drawing", and no element with `border-dashed` inside `main`; the Dell and Lenovo cards still render `<img>` elements (the `card.photo` branch); the caption reads "Bench drawing: coiled Dell 65W and Lenovo 45W USB-C chargers. Photo coming soon."; `$1,000 used value` and `$15 each` still render; the SVG computed `color` is `rgb(45, 85, 110)` in light and `rgb(77, 183, 169)` in dark; `scrollWidth - innerWidth <= 0` at 390 px; no console errors.

- [x] **Step 6: Commit (only when the user asks)**

```bash
git add src/components/ChargerArt.jsx src/pages/Numbers.jsx src/data/inventory.js
git commit -m "feat(numbers): draw the USB-C chargers card until the photo is shot"
```

---

### Task 3: Leader dialog origin and press feedback

**Files:**
- Modify: `src/components/TeamGrid.jsx`
- Modify: `src/index.css`

**Interfaces:**
- Consumes: existing `dialogRef`, `open(member)`, and the `<dialog className="leader-dialog …">` in `TeamGrid.jsx`.
- Produces: CSS custom properties `--leader-origin-x` and `--leader-origin-y` on the dialog, and the `.leader-dialog` `transform-origin` rule.

- [x] **Step 1: Anchor the dialog to the clicked card in `src/components/TeamGrid.jsx`**

Add `const triggerRef = useRef(null)`. Change `open` to `const open = (member, trigger) => { triggerRef.current = trigger; setAltShown(false); setOpenMember(member) }` and call it from the card button with `onClick={(e) => open(m, e.currentTarget)}`. Extend the existing effect so that after `dialog.showModal()` runs, it computes the trigger center relative to the dialog box and sets the variables:

```jsx
if (openMember && !dialog.open) {
  dialog.showModal()
  const box = dialog.getBoundingClientRect()
  const trigger = triggerRef.current?.getBoundingClientRect()
  if (trigger && box.width && box.height) {
    const x = Math.round(((trigger.left + trigger.width / 2 - box.left) / box.width) * 100)
    const y = Math.round(((trigger.top + trigger.height / 2 - box.top) / box.height) * 100)
    dialog.style.setProperty('--leader-origin-x', `${x}%`)
    dialog.style.setProperty('--leader-origin-y', `${y}%`)
  }
}
```

Add `group-active:scale-[0.99]` to the card `<article>` className (it already has `group`, `hover:-translate-y-1`, and `motion-reduce:transform-none`).

- [x] **Step 2: Apply the origin in `src/index.css`**

Inside the existing `.leader-dialog` rule, add `transform-origin: var(--leader-origin-x, 50%) var(--leader-origin-y, 50%);` after `border-radius: 20px;`. Change nothing else in the rule.

- [x] **Step 3: Run `npm run build`**

Expected: exit 0.

- [x] **Step 4: Check in Playwright on `/about` at 1440 px (and 390 px for layout)**

Expected: clicking the first leader card opens the dialog with `--leader-origin-x` parsed below 15 and clicking the third card (after closing) gives a value above 85; the card `<article>` className contains `group-active:scale-[0.99]`; `Escape` closes and focus returns to the card button; with `prefers-reduced-motion: reduce` emulated, the dialog `animationDuration` is not `0.22s`; at 390 px `scrollWidth - innerWidth <= 0`, the dialog is inside the viewport, and the baby-photo toggle still flips `aria-pressed`.

- [x] **Step 5: Commit (only when the user asks)**

```bash
git add src/components/TeamGrid.jsx src/index.css
git commit -m "feat(about): open the leader dialog from the card and add press feedback"
```

---

### Task 4: Handoff docs and final sweep

**Files:**
- Modify: `HANDOFF.md`
- Modify: `docs/handoff/02-design-and-system.md` (§6.4, §6.6)
- Modify: `docs/handoff/03-data-and-seo.md` (inventory `photoCaption`)
- Modify: `docs/handoff/04-photos-and-video.md` (About gallery viewer; chargers drawing)
- Modify: `docs/handoff/05-history-checks-open-items.md` (history item 32, checks, open item 3, file map)
- Track: `docs/superpowers/specs/2026-12-23-workshop-polish-followup.md`, `docs/superpowers/plans/2026-12-23-workshop-polish-followup.md`

- [x] **Step 1: Update the handoff docs**

`HANDOFF.md`: update the "Last updated" line, the Latest state row, the Change log (workshop polish follow-up, citing the code commits by subject), and open item 3 (the chargers card now shows a bench drawing labeled "Photo coming soon"; real photos still needed). Chapter 2 §6.4/§6.6: document `PhotoGallery`, `ChargerArt`, the `.leader-dialog` origin variables, and the About viewer keys/controls. Chapter 3: note the chargers `photoCaption` text. Chapter 4: note the gallery viewer and the drawing. Chapter 5: add history item 32 with commit subjects and Playwright results, add `src/components/PhotoGallery.jsx` and `src/components/ChargerArt.jsx` to the §14 file map, and update the "Not checked" list only for items actually exercised. Cite commits by subject, never "(this docs commit)".

- [x] **Step 2: Run `npm run build` and the page sweep**

Expected: exit 0; `public/sitemap.xml` still has 9 URLs. In Playwright at 1440 and 390 px in light and dark, on `/`, `/about`, `/numbers`, `/volunteer`, `/donate`: one `h1` per page, all images loaded after a step-scroll, `scrollWidth - innerWidth <= 0`, no console errors; the About photo viewer opens, steps, and closes with focus return; the Numbers chargers drawing is present; no element in `main` has a dashed placeholder except genuine missing-photo fallbacks (none on these routes today).

- [x] **Step 3: Commit (only when the user asks)**

```bash
git add HANDOFF.md docs/handoff docs/superpowers
git commit -m "docs(handoff): record the workshop polish follow-up"
```

---

## Blocked on team input (not tasks)

- **HCB giving URL:** paste the project's HCB donation page URL into `donate.hcbUrl` in `src/config.js` (`null` today; the `/donate` button is a mailto fallback).
- **Valuation sheet:** confirm which figures to publish before changing `$9,500` / `$27,000` / `$12` in `src/data/inventory.js`.
- **Real Numbers photos:** an open Dell Latitude 3130, a Lenovo 500e Gen 3 stack, and a coiled Dell 65W + Lenovo 45W charger flat-lay under `public/photos/`; then set `photo`, `photoAlt`, and `photoCaption` in `inventoryCards` (ChargerArt disappears automatically when `photo` is set).
- **Forms + Search Console + live browser pass:** `RESEND_API_KEY`, `TO_EMAIL`, sender verification, one test send per form; request indexing in Search Console; click through the live domain in a browser.

## Execution notes

- Executed natively on December 23, 2026 (one session): Tasks 1-4 completed. Code commits `008a538`, `a3cd152`, `b474b29` (rebased onto `e94b1b7` before pushing), then docs commit `f14063b` `docs(handoff): record the workshop polish follow-up`. Pushed to `main`; Vercel Production deployment `8805299152` for `b474b29` succeeded at 22:26:51 UTC and the live assets match a local build; the docs-only `f14063b` deployed as `8805433745` at 22:33:30 UTC with the same assets, and the follow-up docs commit `9ca8696` (`docs(handoff): record the workshop polish follow-up deploy`) deployed as `8805508718` at 22:37:16 UTC with the same assets. The history entry for this work is item 33 in chapter 5 (item 32 was taken by the curriculum dark-mode code block fix in the meantime).
- Native execution means the implementer does Tasks 1-4 in order in one session; Subagent-driven means one fresh worker per task with a review gate.
- Deploy is not part of this plan (a push to `main` triggers Vercel). The team reviews first.
