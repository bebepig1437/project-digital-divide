# Photo-Led Style Refresh Implementation Plan

> **For agentic workers:** Use superpowers:subagent-driven-development or work inline in this session to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.
>
> **Status (December 25, 2026):** Implemented in commit `8c029c0` on top of `bb3f28a`, pushed straight to `main`; all task checkboxes below are ticked. Final implementation note: the zoom moved into `Photo`'s `zoom` prop and `.photo-zoom` rules in `src/index.css` (see spec section 4.1 and section 6); no Tailwind zoom classes remain in pages. The full Task 7 sweep passed before that move; build, static checks, and browser zoom checks were re-run after it.

**Goal:** Make the site photo-led, with real photos in fixed-ratio rows and an editorial serif for display headings, without changing facts, routes, brand colors, or forms.

**Architecture:** One shared `Photo` component owns aspect ratio, crop, radius, loading, and object position; pages place it in a few repeated row layouts. Newsreader is added as `--font-display` and mapped to Tailwind's `font-display`; each page task changes its own headings to semibold and its own photo markup. No new npm packages and no new image files.

**Tech Stack:** React 18.3, Vite 5.4, Tailwind CSS 3.4, react-router-dom 6, Google Fonts. No test framework is configured; every task's check is a production build of the slice plus the listed static or browser checks.

**Spec:** `docs/superpowers/specs/2026-12-25-photo-led-style-refresh.md`

## Global Constraints

- Real photos only. Do not add or edit image files, and do not use stock, AI, or composite images. No visible captions; every content photo has non-empty alt text.
- Do not change brand colors, tokens, the 85/10/5 balance, light/dark parity, routes, copy facts, totals, forms, or the API. Do not add npm packages. The only new network resource is the Google Fonts link in `index.html`.
- Keep open layouts. No content cards, pill tags, photo frames, mats, borders, shadows, tilts, glass dialogs, carousels, lightboxes, or parallax. Minimum visible text stays 14 px (`text-sm`). Keep reduced-motion support, focus rings, heading order, and one h1 per page.
- Newsreader URL: `https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..800&family=Newsreader:opsz,wght@6..72,500..700&display=swap`. Headings h1–h4 and heading-like titles use Newsreader 600; the About pull quote uses Newsreader 500; Inter stays for body, buttons, labels, forms, dates, code, stats, week numerals, and wordmarks.
- Photo ratios: 3:2 landscape; 4:3 only for the Numbers model row; 4:5 portraits; 16:9 video. Same ratio in every row; `rounded-xl`; `object-cover`. No new placement of an 800 px-wide photo wider than about 600 CSS px; the Home hero is the only full-bleed exception.
- Do not commit or push. The user has not asked for commits.
- Every task leaves `npm run build` or the listed slice build passing. Browser checks run in Task 7.

## Review Focus

- **Faces or subjects cut off** at 390 or 1440 when a photo moves to a new row or ratio: every new landscape placement should show the full native 3:2 frame with all heads visible; fix only with `position` on `Photo` (owners: Tasks 2–3; checked in Task 7).
- **Soft or pixelated large photos** from 800 px sources: no new 800 px-source photo should render wider than about 600 CSS px; `/bench-joshua.jpg` (1600 px) covers the new large Home spot (owners: Tasks 2–5; checked in Task 7).
- **Blank lazy-loaded images or collapsed rows** in browser checks and real use: every content photo should be loaded with a non-zero natural width after scrolling, and rows should hold equal heights (owners: Tasks 3 and 7).
- **Serif headings that overflow, wrap badly, or lose contrast** at 320 px and over the Home hero: long h1/h2 text should stay inside the viewport, h1–h4 weight should be 600, and the white hero h1 should stay readable over the scrim (owners: Tasks 1–2 and 7).
- **Story grid or Workshop print regression**: story extras should never exceed 3 columns, multi-photo sections should pair cleanly, and Workshop photos should stay hidden in print with all 8 weeks still shown (owner: Task 6; checked in Task 7).

---

### Task 1: Type foundation and `Photo` component

**Files:**
- Modify: `index.html`, `tailwind.config.js`, `src/index.css`, `src/data/photos.js`, `src/components/Navbar.jsx`, `src/components/Footer.jsx`, `src/components/StatGrid.jsx`
- Create: `src/components/Photo.jsx`

**Interfaces:**
- Consumes: existing tokens in `src/index.css`, the `photos` map, and the existing wordmark and stat value markup.
- Produces: `--font-display`; Tailwind `font-display` → Newsreader; default export `Photo`; `photos.benchJoshua`; Inter wordmarks in Navbar and Footer and Inter stat values in StatGrid.

- [x] **Step 1: Load Newsreader in `index.html`**

Replace the Inter-only Google Fonts stylesheet link with:

```html
<link href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..800&family=Newsreader:opsz,wght@6..72,500..700&display=swap" rel="stylesheet" />
```

Keep both `preconnect` links and any preload. Change the comment above the link from `<!-- Fonts: Inter (400-800) -->` to `<!-- Fonts: Inter body/UI (400-800), Newsreader display (500-700) -->`.

- [x] **Step 2: Add the font token and Tailwind mapping**

In `src/index.css` `:root`, directly below `--font-sans`, add:

```css
--font-display: "Newsreader", Georgia, "Times New Roman", serif;
```

In `tailwind.config.js`, set `fontFamily.display` to `['var(--font-display)']`. Leave `sans` and `mono` as `['var(--font-sans)']`. Leave the base `h1, h2, h3, h4` rule unchanged (it already applies `font-display`).

- [x] **Step 3: Add the bench photo to `src/data/photos.js`**

Add this entry to the `photos` object:

```js
benchJoshua: { src: '/bench-joshua.jpg', alt: 'Joshua testing laptops at the bench.' },
```

- [x] **Step 4: Create `src/components/Photo.jsx`**

```jsx
const RATIOS = {
  '3/2': 'aspect-[3/2]',
  '4/3': 'aspect-[4/3]',
  '4/5': 'aspect-[4/5]',
  '16/9': 'aspect-video',
}

export default function Photo({
  src,
  alt,
  ratio = '3/2',
  position = '50% 50%',
  loading = 'lazy',
  className = '',
  ...rest
}) {
  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      style={{ objectPosition: position }}
      className={`block w-full rounded-xl object-cover ${RATIOS[ratio] || RATIOS['3/2']} ${className}`.trim()}
      {...rest}
    />
  )
}
```

- [x] **Step 5: Keep wordmarks and stats in Inter**

- In `src/components/Navbar.jsx`, change the wordmark `<span>` class from `font-display text-base font-bold ...` to `font-sans text-base font-bold ...` (keep all other classes).
- In `src/components/Footer.jsx`, change the wordmark `<p>` class from `font-display text-lg font-bold ...` to `font-sans text-lg font-bold ...`.
- In `src/components/StatGrid.jsx`, replace `font-display` with `font-sans` in all three value-class branches (keep `font-extrabold`, `tabular-nums`, and sizes).

- [x] **Step 6: Check**

Run: `npm run build`
Expected: exit 0; build log says `Generated ... with 10 URLs (8 static + 2 posts)`; no build errors. Heading weight changes arrive in Tasks 2–6 and are checked in Task 7.

---

### Task 2: Home page

**Files:**
- Modify: `src/pages/Home.jsx`, `src/components/HomeHero.jsx`, `src/components/WhatWeDo.jsx`, `public/photos/README.md`

**Interfaces:**
- Consumes: `Photo`; `photos.benchJoshua`, `photos.kleinCar`, `photos.joshuaWorking`, `photos.laptopStacks`; the latest post's `image`, `imageAlt`, and `title` fields already used in `Home.jsx`.
- Produces: Home layout for Task 7: hero h1, WhatWeDo trio, latest update linked cover with zoom, help block with `/bench-joshua.jpg`. No new exports.

- [x] **Step 1: Update the hero heading in `src/components/HomeHero.jsx`**

Change only the `<h1>` class to:

```text
font-display text-[clamp(2.125rem,4.5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.02em] text-heading [text-wrap:balance] lg:leading-[1.02] lg:text-white
```

Keep the headline text, hero image, placeholder, scrim, preload, and height classes unchanged.

- [x] **Step 2: Rebuild `src/components/WhatWeDo.jsx` around a photo trio**

- Import `Photo` from `./Photo` and `photos` from `../data/photos`.
- Change the `<h2>` to `font-display text-3xl font-semibold leading-[1.08] tracking-[-0.015em] text-heading sm:text-4xl sm:leading-[1.08]`.
- Replace the current two-column text-plus-single-photo layout with an intro row (`grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-14`) holding the h2 and the existing intro paragraph (`max-w-xl`, no top margin inside the row), followed by the trio:

```jsx
<div className="mt-8 grid gap-4 md:grid-cols-3">
  <Photo src={photos.kleinCar.src} alt={photos.kleinCar.alt} ratio="3/2" />
  <Photo src={photos.joshuaWorking.src} alt={photos.joshuaWorking.alt} ratio="3/2" />
  <Photo src={photos.laptopStacks.src} alt={photos.laptopStacks.alt} ratio="3/2" />
</div>
```

- Delete the old single figure and its image. Keep the wash band, the route list, the Arduino note, and all copy.
- Change the route-name `<p>` from `font-extrabold` to `font-semibold` (keep `font-display text-lg` and the rest). Change the route-list heading weight to `font-semibold`, keeping its size classes.

- [x] **Step 3: Update `src/pages/Home.jsx`**

- Import `Photo` and `photos`.
- Update the proof section `<h2>` and the "latest update" `<h2>` to the standard section pattern (`font-display text-3xl font-semibold leading-[1.08] tracking-[-0.015em] text-heading sm:text-4xl sm:leading-[1.08]`).
- Latest update: wrap the cover in `<figure className="overflow-hidden rounded-xl">` and replace the raw `<img>` with:

```jsx
<Photo
  src={latestPost.image}
  alt={latestPost.imageAlt || latestPost.title}
  ratio="3/2"
  className="transition-transform duration-300 ease-out group-hover:scale-[1.02] group-focus-visible:scale-[1.02] motion-reduce:transform-none"
/>
```

Keep the conditional around the cover, the date, the excerpt, the link, and the `group` class on the link. Change the post-title `<h3>` weight to `font-semibold` (keep `font-display text-2xl`).
- Help block: change the grid wrapper to `grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-16`. First child:

```jsx
<figure className="overflow-hidden rounded-xl">
  <Photo src={photos.benchJoshua.src} alt={photos.benchJoshua.alt} ratio="3/2" />
</figure>
```

Second child is one `<div>` holding the existing `<h2>` (smaller-h2 pattern: `font-display text-2xl font-semibold leading-[1.08] tracking-[-0.015em] text-heading sm:text-3xl sm:leading-[1.08]`), the existing paragraph, and the two existing actions wrapped in `<div className="mt-6 flex flex-wrap items-center gap-3">`. Keep the action labels, order, and `to` paths unchanged. Remove the separate right-hand actions column and its right alignment.

- [x] **Step 4: Update the photo album**

In `public/photos/README.md`, in the "Other project photos" table, change the `bench-joshua.jpg` description from "Not used on the site now." to "Used in the Home help block." Keep the 1600 x 1066 size.

- [x] **Step 5: Check**

Run: `npx vite build --outDir dist-check-home --emptyOutDir && rm -rf dist-check-home`
Expected: exit 0.
Run: `grep -n "bench-joshua" src/pages/Home.jsx src/data/photos.js public/photos/README.md`
Expected: a match in all three files.
Run: `grep -c "Not used on the site now" public/photos/README.md`
Expected: `1` (the older `/team/joshua.jpg` row only).

---

### Task 3: About page

**Files:**
- Modify: `src/pages/About.jsx`, `src/components/TeamGrid.jsx`, `src/components/WiderCircle.jsx`, `src/components/Testimonials.jsx`

**Interfaces:**
- Consumes: `Photo`; `photos.kleinWarehouse`; existing team, contributor, partner, and testimonial data.
- Produces: About header photo with `loading="eager"`; team and contributor portraits rendered through `Photo` with `ratio="4/5"`. No new exports.

- [x] **Step 1: Update the About header and headings in `src/pages/About.jsx`**

- Import `Photo` and `photos`.
- Change the page `<h1>` to `font-display ${existing max-w} text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-heading sm:text-6xl sm:leading-[1.05]` (keep the existing `max-w-*`). Change every section `<h2>` to the standard section pattern.
- Replace the current two-paragraph header grid with:

```jsx
<div className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14">
  <div className="space-y-5">
    {/* the two existing intro paragraphs, in order; the lead keeps text-lg sm:text-xl */}
  </div>
  <figure className="overflow-hidden rounded-xl">
    <Photo src={photos.kleinWarehouse.src} alt={photos.kleinWarehouse.alt} ratio="3/2" loading="eager" />
  </figure>
</div>
```

Keep the paragraph text unchanged. Keep the video section, its poster, and its `rounded-xl` video untouched. Change any h3 weights in the page to `font-semibold`, keeping their sizes.

- [x] **Step 2: Update `src/components/TeamGrid.jsx`**

Import `Photo`; replace each member `<img>` with `<Photo src={member.photo} alt={member.name} ratio="4/5" />` (use the component's existing member variable). Change the `<h2>` to the standard section pattern and the name `<h3>` to `font-semibold` with its existing size classes. Keep the roster filter, copy, and layout.

- [x] **Step 3: Update `src/components/WiderCircle.jsx`**

Import `Photo`; replace each contributor `<img>` with `<Photo src={contributor.photo} alt={existing alt expression} ratio="4/5" />`. In the fallback box, change the initials span from `font-display` to `font-sans` (keep `font-bold` and sizes); leave `aspect-[4/5]` and the "Photo coming soon" text. Change section `<h2>` classes to the standard pattern and `<h3>` classes to `font-semibold`. Keep partner logos (`<img>` with `logoWidth`/`logoHeight`), sponsor rows, and all copy unchanged.

- [x] **Step 4: Update `src/components/Testimonials.jsx`**

Change the `<h2>` to the standard section pattern. Set the `<blockquote>` class to:

```text
max-w-[52ch] font-display text-2xl font-medium leading-[1.25] tracking-[-0.01em] text-heading sm:text-3xl sm:leading-[1.25]
```

Keep the quote text and attribution unchanged.

- [x] **Step 5: Check**

Run: `npx vite build --outDir dist-check-about --emptyOutDir && rm -rf dist-check-about`
Expected: exit 0.

---

### Task 4: Numbers page and batch photos

**Files:**
- Modify: `src/pages/Numbers.jsx`, `src/data/inventory.js`

**Interfaces:**
- Consumes: `Photo`; `inventoryCards`, `batches`, `inventoryTotals`; existing logo markup.
- Produces: `batches[].photo` and `batches[].photoAlt` for both districts.

- [x] **Step 1: Add batch photos in `src/data/inventory.js`**

Add two fields to each `batches` entry, keeping all existing fields and the totals untouched:

- Alvin ISD: `photo: '/photos/alvin-pickup-hand-truck.jpg'`, `photoAlt: 'A hand truck loaded with stacks of Dell Latitude 3130 laptops in a home entryway while a team member carries one laptop to the open front door'`.
- Klein ISD: `photo: '/news/klein-pickup-2.jpg'`, `photoAlt: 'The Project Digital Divide team with the loaded car after the Klein ISD pickup'`.

- [x] **Step 2: Update `src/pages/Numbers.jsx`**

- Import `Photo`. Remove the `photos` import if it becomes unused after the batch change.
- Change the page `<h1>` to the page h1 pattern (keep the existing `max-w-*`). Change every standard section `<h2>` to the standard section pattern. Change `<h3>` weights to `font-semibold` with their existing size classes.
- Model cards: replace each card's raw `<img>` with `<Photo src={card.photo} alt={card.photoAlt} ratio="4/3" />`, keeping the rest of the card layout and text.
- "Where it came from": remove the current two-column grid and the single hand-truck figure. Render the batches as:

```jsx
<ul className="mt-10 grid gap-10 sm:grid-cols-2 sm:gap-8">
  {batches.map((batch) => (
    <li key={batch.district}>
      <figure className="overflow-hidden rounded-xl">
        <Photo src={batch.photo} alt={batch.photoAlt} ratio="3/2" />
      </figure>
      {/* existing logo row (mt-5, keeps logoWidth/logoHeight), name, model, detail, status */}
    </li>
  ))}
</ul>
```

Keep the "Read the Klein ISD pickup story" link after the grid with its existing spacing. Use the existing batch field names for the logo, name, model, detail, and status; do not change text. Keep the logos inside their existing height container so the two columns line up.
- Accordion: change the `<summary>` class from `font-extrabold` to `font-semibold` (keep `font-display` and sizes). Change each value total `<p>` from `font-display text-3xl font-extrabold ...` to `font-sans text-3xl font-extrabold leading-[1.08] tracking-tight tabular-nums text-heading` (Inter stays).
- "Where to go next": change any h3 weights to `font-semibold`. Keep all copy and links.

- [x] **Step 3: Check data and build**

Run:

```bash
node --input-type=module -e "import('./src/data/inventory.js').then(m => { const u = m.inventoryCards.reduce((s, c) => s + c.used.value, 0); const r = m.inventoryCards.reduce((s, c) => s + c.retail.value, 0); if (u !== m.inventoryTotals.usedValue || r !== m.inventoryTotals.retailValue) throw new Error('sums'); for (const b of m.batches) if (!b.photo || !b.photoAlt) throw new Error('batch photo'); console.log('ok', u, r) })"
```

Expected: `ok 9500 27000` and exit 0.

Run: `npx vite build --outDir dist-check-numbers --emptyOutDir && rm -rf dist-check-numbers`
Expected: exit 0.

---

### Task 5: Get involved, Volunteer, Request, NotFound, and shared form headings

**Files:**
- Modify: `src/pages/GetInvolved.jsx`, `src/pages/Volunteer.jsx`, `src/pages/RequestLaptop.jsx`, `src/pages/NotFound.jsx`, `src/components/ContactForm.jsx`, `src/components/ErrorBoundary.jsx`

**Interfaces:**
- Consumes: `Photo`; `photos.alvinTrunk`, `photos.kleinTrunk`, `photos.michelleLaughing`; existing section markup and forms.
- Produces: Get involved photo duet; Volunteer 3:2 photo; serif semibold headings across these pages and shared error/success states. No new exports.

- [x] **Step 1: Update `src/pages/GetInvolved.jsx`**

- Import `Photo` and `photos`.
- Change the page `<h1>` to the page h1 pattern (keep `max-w-3xl`). Change section `<h2>`s to the standard pattern or smaller-h2 pattern (keep size classes such as `text-2xl sm:text-3xl` and add `font-semibold leading-[1.08] tracking-[-0.015em]`). Change `<h3>` and `<h4>` weights to `font-semibold`, keeping sizes and copy.
- Replace the existing 2:1 trunk `<figure>` at the same spot in the page with:

```jsx
<div className="mt-10 grid gap-4 border-t border-line pt-10 sm:grid-cols-2 sm:pt-12">
  <figure className="overflow-hidden rounded-xl">
    <Photo src={photos.alvinTrunk.src} alt={photos.alvinTrunk.alt} ratio="3/2" />
  </figure>
  <figure className="overflow-hidden rounded-xl">
    <Photo src={photos.kleinTrunk.src} alt={photos.kleinTrunk.alt} ratio="3/2" />
  </figure>
</div>
```

Keep the spacing before the next section, the anchor ids, and all links and copy unchanged.

- [x] **Step 2: Update `src/pages/Volunteer.jsx`**

- Import `Photo` and `photos` if not already imported.
- Replace the left-column photo `<img>` with `<Photo src={photos.michelleLaughing.src} alt={photos.michelleLaughing.alt} ratio="3/2" />`. Keep the two-column layout.
- Change the page `<h1>` to the page h1 pattern; change all `<h2>` and `<h3>` weights to `font-semibold` (use the smaller-h2 pattern on small h2s; keep sizes). Do not change the form fields, labels, options, or submit behaviour.

- [x] **Step 3: Update Request, NotFound, ContactForm, and ErrorBoundary**

- `src/pages/RequestLaptop.jsx`: set the `<h1>` to `font-display text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-heading sm:text-6xl sm:leading-[1.05]` (keep `max-w-2xl`). Change both `<h2>`s to `font-display text-2xl font-semibold leading-[1.08] tracking-[-0.015em] text-heading sm:text-3xl sm:leading-[1.08]`. Change the step `<h3>` to `font-semibold` (keep `text-lg leading-snug tracking-tight`). Leave the step number `<span>` at `font-extrabold tabular-nums` (it is a number, not a heading).
- `src/pages/NotFound.jsx`: set the `<h1>` to the page h1 pattern (keep `max-w-2xl`). Add `font-display` explicitly. Do not add photos.
- `src/components/ContactForm.jsx`: change the success `<h3>` from `font-extrabold leading-[1.1]` to `font-semibold leading-[1.08] tracking-[-0.015em]` (keep `mt-4 text-2xl`). Leave fields and logic untouched.
- `src/components/ErrorBoundary.jsx`: change the `<h1>` from `font-extrabold` to `font-semibold` and add `font-display` (keep `mt-4 text-3xl leading-[1.08] tracking-tight text-heading`). Leave the card, text, and button untouched.

- [x] **Step 4: Check**

Run: `npx vite build --outDir dist-check-involved --emptyOutDir && rm -rf dist-check-involved`
Expected: exit 0.

---

### Task 6: Workshop, Newsletter, and story layouts

**Files:**
- Modify: `src/pages/Workshop.jsx`, `src/pages/Newsletter.jsx`, `src/pages/NewsletterPost.jsx`, `src/components/NewsletterStory.jsx`, `src/components/curriculum/Agenda.jsx`, `src/components/curriculum/PitchFrame.jsx`, `src/components/curriculum/WeekExplorer.jsx`, `src/components/curriculum/WeekPanel.jsx`

**Interfaces:**
- Consumes: `Photo`; `photos.laptopStacks`, `photos.michelleLaughing`; post data.
- Produces: Workshop photos at 3:2 inside their `print:hidden` figures; Newsletter featured and earlier thumbnails with hover zoom and mobile-visible thumbnails; story cover, 2-column multi-photo sections, and a 3-column-max extras grid. No new exports.

- [x] **Step 1: Update `src/pages/Workshop.jsx`**

- Import `Photo`.
- Change the page `<h1>` to the page h1 pattern (keep `max-w-2xl`). Change every section `<h2>` to the standard pattern, and every `<h3>`/`<h4>` heading weight to `font-semibold` (keep sizes).
- Hero figure: keep the `print:hidden` class on the figure; replace the photo `<img>` with `<Photo src={photos.laptopStacks.src} alt={photos.laptopStacks.alt} ratio="3/2" />`.
- Capstone figure: keep `print:hidden` on the figure; replace the photo `<img>` with `<Photo src={photos.michelleLaughing.src} alt={photos.michelleLaughing.alt} ratio="3/2" />`.
- In the week overview, change the big week numeral span from `font-display` to `font-sans` (keep `font-extrabold` and `tabular-nums`). Change week title spans that use `font-display ... font-extrabold` to `font-semibold`.
- Do not change the print stylesheet or any print hooks.

- [x] **Step 2: Update the curriculum components**

- `WeekExplorer.jsx`: change the week numeral `<span>` from `font-display` to `font-sans` (keep `font-extrabold tabular-nums`).
- `WeekPanel.jsx`: set `numeral` to use `font-sans` instead of `font-display` (keep `font-extrabold` and `tabular-nums`); set `subHeading` to `font-semibold` instead of `font-extrabold` (keep `font-display`); change every `<h3>`, `<h4>`, `<h5>`, and mission-name `<p>` that uses `font-display ... font-extrabold` to `font-semibold`.
- `Agenda.jsx`: change the `<h4>` from `font-extrabold` to `font-semibold` (keep `font-display` and sizes).
- `PitchFrame.jsx`: change the `Heading` class from `font-extrabold` to `font-semibold` (keep `font-display` and sizes).

- [x] **Step 3: Update `src/pages/Newsletter.jsx`**

- Import `Photo`.
- Change the page `<h1>` to the page h1 pattern (keep `max-w-*`). Change the featured `<h2>` to `font-display text-3xl font-semibold leading-[1.08] tracking-[-0.015em] text-heading sm:text-5xl sm:leading-[1.08]` (keep its `mt-3` and hover color class). Change "Earlier posts" `<h2>` and earlier-post `<h3>` weights to `font-semibold` (keep sizes, leading, and hover color classes).
- Featured cover: change the wrapper to `<figure className="overflow-hidden rounded-xl">` and replace the `<img>` with:

```jsx
<Photo
  src={featured.image}
  alt={featured.imageAlt || featured.title}
  ratio="3/2"
  loading="eager"
  className="transition-transform duration-300 ease-out group-hover:scale-[1.02] group-focus-visible:scale-[1.02] motion-reduce:transform-none"
/>
```

- Earlier posts: keep the outer link grid (`group grid gap-5 border-t border-line py-8 sm:grid-cols-[1fr_auto] sm:items-start sm:gap-10`). Replace the inner `<div className="flex gap-5 sm:gap-7">` with `<div className="grid gap-5 sm:grid-cols-[13rem_1fr] sm:items-start sm:gap-7">`. Replace the hidden thumbnail `<img>` with:

```jsx
<figure className="overflow-hidden rounded-xl">
  <Photo
    src={post.image}
    alt={post.imageAlt || post.title}
    ratio="3/2"
    className="transition-transform duration-300 ease-out group-hover:scale-[1.02] group-focus-visible:scale-[1.02] motion-reduce:transform-none"
  />
</figure>
```

The thumbnail is now visible at every width: full column width at 3:2 on mobile, `13rem` wide at `sm+`. Keep the date, status, title, excerpt, and the "Read" link unchanged.

- [x] **Step 4: Update `src/pages/NewsletterPost.jsx`**

- Import `Photo`.
- Set both `<h1>`s (normal post header and "Post not found") to the page h1 pattern. Keep the existing `mt-4` on the post header h1.
- Change the "Read next" title `<span>` from `font-extrabold` to `font-semibold` (keep `font-display` and sizes).
- In `MarkdownImage`, replace the raw `<img>` with `<Photo src={src} alt={alt || ''} ratio="3/2" />`.
- For the non-story cover, replace the raw `<img>` with `<Photo src={post.image} alt={post.imageAlt || post.title} ratio="3/2" loading="eager" />` inside the existing figure.

- [x] **Step 5: Update `src/components/NewsletterStory.jsx`**

- Import `Photo`.
- `StoryPhoto`: replace the `<img>` inside the figure with `<Photo src={src} alt={alt || ''} ratio="3/2" loading={eager ? 'eager' : 'lazy'} />`. Drop the fixed `width`/`height` attributes; the ratio class now sets the shape.
- `StoryHeading`: change to `font-display font-semibold leading-[1.08] tracking-[-0.015em] text-heading` plus the existing size classes (`compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'`).
- Extras grid: change `mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5` to `mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3` (3 columns at most).
- Section photo wrapper: when `section.photos.length > 1`, render the photo grid as `grid gap-4 sm:grid-cols-2` (keep the `reverse` order class handling); keep a single photo as one full-width `StoryPhoto`. Keep parsing, copy, and the ask card unchanged.

- [x] **Step 6: Check**

Run: `npx vite build --outDir dist-check-workshop-news --emptyOutDir && rm -rf dist-check-workshop-news`
Expected: exit 0.
Run: `grep -c "print:hidden" src/pages/Workshop.jsx` → Expected: `7` (same as before; both photo figures still carry `print:hidden`).
Run: `grep -rn "lg:grid-cols-5" src` → Expected: no output.

---

### Task 7: Whole-site verification and handoff record

**Files:**
- Modify after checks pass: `HANDOFF.md`, `docs/handoff/02-design-and-system.md`, `docs/handoff/04-photos-and-video.md`, `docs/handoff/05-history-checks-open-items.md`, and any December 25 "planned" note in `docs/handoff/01-project-and-pages.md` / `docs/handoff/03-data-and-seo.md` that needs its status changed.

**Interfaces:**
- Consumes: every earlier task's output; the spec's fit checks (§6) and placements (§4.3).
- Produces: a recorded PASS/ISSUES report and handoff entries that describe the implemented pass.

- [x] **Step 1: Full build**

Run: `npm run build`
Expected: exit 0; sitemap prints `10 URLs (8 static + 2 posts)`; `git status` shows no unexpected new files (delete any `dist-check-*` folders).

- [x] **Step 2: Static checks**

Run each and compare to the expected output:

- `grep -rn "font-display" src | grep "font-extrabold"` → no output (all display text is semibold, the pull quote is medium, or numerals moved to `font-sans`).
- `grep -rnE "photo-frame|tilt-(l|r)|PhotoGallery|aspect-\[2/1\]" src` → no output.
- `grep -rn "<figcaption" src` → only `src/components/curriculum/CodeBlock.jsx` (code label) and `src/components/Testimonials.jsx` (quote attribution); no photo figure has a figcaption.
- `grep -rn "lg:grid-cols-5" src` → no output.
- `grep -n "print:hidden" src/pages/Workshop.jsx` → both photo figures are listed.
- `grep -rnE "text-xs|text-\[1[0-3]" src` → only `CodeBlock.jsx`'s code text (`text-[12.5px]` and `sm:text-[13px]`); no page text below 14 px.
- `grep -rn "Not used on the site now" public/photos/README.md` → only `/team/joshua.jpg`.

- [x] **Step 3: Browser sweep on the dev server**

Start the app for browser checks with `npm run dev -- --host 0.0.0.0 --port 3002 --strictPort` (in the cloud preview, use the preview's allowed-host config and open the preview URL). Follow the testing tips in chapter 5: set `document.documentElement.style.scrollBehavior = 'auto'`, step-scroll the whole page so lazy images load, and wait for `document.fonts.ready` before assertions or screenshots.

Routes: `/`, `/about`, `/numbers`, `/workshop`, `/newsletter`, `/newsletter/klein-isd-pickup`, `/newsletter/alvin-isd-100-laptops`, `/get-involved`, `/volunteer`, `/request`, `/nope`.
Widths: 1440×900, 1024×768, 768×1024, 390×844, 320×640. Run both light and dark themes on `/`, `/about`, `/numbers`, `/get-involved`, `/volunteer`, `/workshop`, `/newsletter`, and the Alvin story post.

Assertions for every route and width:

1. No horizontal overflow: `document.documentElement.scrollWidth <= window.innerWidth`.
2. One visible `h1` per route.
3. Every visible `h1`–`h4` computes `font-family` containing `Newsreader` and `font-weight` `600`. The Testimonials `blockquote` computes `Newsreader` and `500`. Body text and `.btn-primary` compute `Inter`.
4. After scrolling to the bottom and waiting for images: every content photo (`img[src^="/photos/"]`, `img[src^="/news/"]`, `img[src^="/team/"]`, `img[src^="/bench-"]`, excluding `.logo-mark`) has `complete === true`, `naturalWidth > 0`, a non-empty `alt`, and `object-fit: cover`. Radius is `12px` on every content photo except the Home hero overlay image.
5. New placements exist in the DOM: Home has the six photos `alvin-pickup-loading.jpg`, `klein-pickup-2.jpg`, `joshua-working-laptop.jpg`, `laptop-stacks.jpg`, the latest post cover (`klein-pickup-1.jpg`), and `bench-joshua.jpg`; About has `klein-pickup-1.jpg` in the header; Numbers has `laptop-stacks.jpg`, `klein-pickup-3.jpg`, `chargers.jpg`, `alvin-pickup-hand-truck.jpg`, and `klein-pickup-2.jpg`; Get involved has `alvin-pickup-trunk.jpg` and `klein-pickup-3.jpg`; Volunteer has `michelle-laughing.jpg`; at 390 px the Newsletter page shows the earlier post thumbnail (`alvin-pickup-loading.jpg`). Also at 1440 px, every `/photos/` or `/news/` photo on Home (except the hero overlay), About, Numbers, Get involved, Volunteer, Workshop, and Newsletter renders at most 640 CSS px wide.
6. Row fit: group the specified photo sets by bounding-box top and compare heights within each row; max minus min height is ≤ 1 px. Sets: Home trio (`klein-pickup-2`, `joshua-working-laptop`, `laptop-stacks`); About team (`michelle`, `joseph`, `josh`) and contributors (`evelyn-headshot`, `rico-straight`); Numbers model row (`laptop-stacks`, `klein-pickup-3`, `chargers`) and batch row (`alvin-pickup-hand-truck`, `klein-pickup-2`); Get involved duet (`alvin-pickup-trunk`, `klein-pickup-3`); story extras (`alvin-pickup-trunk`, `joseph-with-stacks`, `joshua-coffee-break`, `michelle-laughing`, `asleep-on-laptops`). Use page-specific selection so shared srcs do not collide.
7. Hover zoom: on `/newsletter`, hovering the featured link gives the featured image a computed `transform` whose scale is about 1.02 after 400 ms. With `prefers-reduced-motion: reduce` emulated, the same hover leaves the transform `none` (or identity).
8. Hero legibility: capture the Home hero at 1440 and 1024. If the white Newsreader `h1` reads weak over a bright part of the photo, raise the middle stop of `.hero-scrim` in `src/index.css` from `rgb(8 15 18 / 0.42) 46%` to `rgb(8 15 18 / 0.55) 46%` (spec §6) and re-check only the hero.

- [x] **Step 4: Visual fit review**

Take screenshots at 1440 and 390 px (light) for `/`, `/about`, `/numbers`, `/get-involved`, `/volunteer`, `/newsletter`, `/newsletter/klein-isd-pickup`, `/newsletter/alvin-isd-100-laptops`, and `/workshop`, plus dark at 1440 and 390 for `/`, `/about`, `/numbers`, and `/newsletter/alvin-isd-100-laptops`. Look at every changed photo and check:

- All heads and faces are whole in the Home trio, About header, team and contributor portraits, and Numbers batch photos. If a face is clipped, add `position` (for example `position="50% 35%"`) to that `Photo` and re-check that page.
- No visible captions, frames, mats, tilts, or borders around photos; no empty gray holes where a photo should load.
- Serif headings wrap cleanly at 320, 390, 768, and 1440; no heading runs under the navbar or off the screen; the Home hero heading stays readable.
- Dark mode has no new contrast or image-radius problems.
- Record every screenshot path and the result.

- [x] **Step 5: Workshop print check**

In the browser on `/workshop`, emulate print media (or print to PDF) at 1440 width. Expected: both photo figures are hidden by `print:hidden`, all 8 weeks and the Demo Day section still render, and no print CSS changed. If this check fails, fix the class or markup that broke it and rerun only this check.

- [x] **Step 6: Handoff update (only after Steps 1–5 pass)**

- In `HANDOFF.md`, change the December 25 notes from "planned, not implemented" to record the completed pass: date, files changed, `npm run build` result and sitemap count, browser widths/themes checked, print result, and remaining open items (real Arduino photos, high-res originals). Keep the spec and plan links.
- In `docs/handoff/02-design-and-system.md`, replace the "planned" wording with the implemented rules: Newsreader for display headings and the pull quote, Inter for the rest, the `Photo` ratios and fit rules, hover zoom on linked photos only.
- In `docs/handoff/04-photos-and-video.md`, update the usage table and `photos.js` notes: `bench-joshua.jpg` is now used on Home; 12 to 13 entries (the `photos` map now has `benchJoshua`); batches carry `photo`/`photoAlt`; new placements and ratios; the Home hero is `alvin-pickup-loading.jpg`.
- In `docs/handoff/05-history-checks-open-items.md`, add the December 25 completion entry under work history, move resolved items out of open items, and keep the open items for real Arduino photos, higher-res originals, and brand sign-off (if the serif was rejected).
- In `docs/handoff/01-project-and-pages.md` and `docs/handoff/03-data-and-seo.md`, update any December 25 "planned/uncommitted" notes that are now implemented or committed.
- Do not commit or push unless the user asks.

- [x] **Step 7: Report**

Report: build result, static checks, browser sweep results by route/width/theme, screenshots reviewed, print result, and any issue that was fixed or remains. Say plainly if any check was not run.
