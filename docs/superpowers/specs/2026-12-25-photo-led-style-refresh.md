# Photo-led style refresh (December 25, 2026)

Working name: **Workshop Album**

**Status:** Implemented and committed in `8c029c0` on `main` (December 25, 2026, on top of `bb3f28a`; pushed straight to `main`). This spec is recorded in the handoff. No route, copy fact, form, or API changes.

**Matching plan:** [2026-12-25-photo-led-style-refresh.md](../plans/2026-12-25-photo-led-style-refresh.md)

## 1. Where this comes from

On December 25, 2026 the team reviewed research on Hack Club's site and chose a new direction: "we might be more heavy on pictures but make sure they fit." This spec plans the style pass only. It sits on top of the current working tree, which has an uncommitted hierarchy redo (branch `freebuff/d8ede560a903c87f80a4a442`, base `0a38f8d`): routes `/workshop`, `/get-involved`, `/volunteer`, `/request`; redirects from `/curriculum` and `/donate`.

The site today is careful and plain: open editorial layouts, Inter everywhere, and a few large photos on each page. The next step is not a new brand. It is a photo-led editorial style that keeps the slate and teal system and lets real photos carry the story.

## 2. Direction: Workshop Album

The site becomes a workshop album: an editorial record of three students turning retired school laptops into ready machines. Real people and real work lead. The look stays calm and open.

Three moves:

1. **Photos carry the story.** Every content page gets more real photos, in a small set of repeatable layouts. Photos in the same row share one ratio, so they line up and keep their subjects whole.
2. **A display voice.** Headings and pull quotes use one editorial serif, **Newsreader**. Body text, buttons, labels, forms, stats, dates, and wordmarks stay **Inter**. This is the only change to the "Inter only" brand rule.
3. **Quiet interaction.** Only photos that are links react to hover or keyboard focus, with a small zoom. Nothing else moves. No carousels, lightboxes, parallax, or new widgets.

### What we take from Hack Club, and what we leave

- Take: the serif headline with a clean sans body, the confidence of photos as layout (not decoration), generous whitespace, and motion that is small and useful.
- Leave: Hack Club's red palette, fonts, stickers, doodles, drag interactions, mini-games, and dense collage. We keep our brand: 85% neutral, 10% Slate Blue `#2D556E`, 5% Teal `#4DB7A9`, open layouts, plain words.

## 3. Decisions

| # | Decision |
| --- | --- |
| D1 | **Display serif.** Add Newsreader (Google Fonts, weights 500–700, optical size 6–72) for h1–h4 and pull quotes. Headings use semibold 600; the About pull quote uses medium 500. Inter stays for everything else. This supersedes the "Inter everywhere" rule for display headings only. |
| D2 | **No color or token changes.** Brand colors, semantic tokens, the 85/10/5 balance, light and dark themes, buttons, links, and focus rings stay as they are. |
| D3 | **Keep the December 24 protections.** Open layouts; no content cards, pill tags, photo frames, mats, borders, shadows, tilts, or visible captions; real photos only (no stock, AI, or composites); alt text on every photo; 14 px minimum visible text; equal light and dark quality; reduced-motion support; one h1 per page. |
| D4 | **One photo component and four ratios.** All page photos render through `Photo` with `object-cover` and `rounded-xl` (12 px). Landscape photos are 3:2. Portraits are 4:5. Video stays 16:9. The only 4:3 row is the Numbers "What we collected" row, because `chargers.jpg` is a native 4:3 crop. |
| D5 | **Photos fit by rule.** Photos in one row always share one ratio, so their heights match. Every new landscape placement shows its photo at native 3:2, so no face or subject is cropped. No new 800 px-wide LinkedIn photo is shown wider than about 600 CSS px. The Home hero remains the one full-bleed exception, and `/bench-joshua.jpg` (1600 px) is used for the new large Home photo. |
| D6 | **Lazy below the fold, eager above it.** `Photo` defaults to `loading="lazy"` with `decoding="async"`. Above-the-fold photos pass `loading="eager"` (the Home hero keeps its own tag and preload; the About header and the Newsletter featured cover are eager). |
| D7 | **Zoom only on linked photos.** The Home latest update, the Newsletter featured post, and the Newsletter earlier posts zoom their photo to 1.02 over 300 ms ease-out on hover and focus-visible, inside an `overflow-hidden rounded-xl` wrapper. The zoom is off under reduced motion. No other photo moves. |
| D8 | **More photos, no filler.** Add or widen photos on Home, About, Numbers, Get involved, and Newsletter. Keep the existing photos on Volunteer, Workshop, and story posts in the new system. Request and 404 stay photo-free. Workshop gets no new photos because no real Arduino workshop photos exist yet. |
| D9 | **Small data additions.** Add `photos.benchJoshua`. Add `photo` and `photoAlt` to both `batches` entries in `src/data/inventory.js` so Numbers renders the two pickup photos from data. No other content-data changes. |
| D10 | **One new file, no new assets.** Create `src/components/Photo.jsx`. No new image files or crops; no new npm packages. The only new network resource is the Newsreader web font in `index.html`. |
| D11 | **Handoff records the plan.** `HANDOFF.md` and chapters 1–5 carry a dated note for the working-tree redo and this plan. The plan's last task records completion after implementation. |

## 4. Photo system

### 4.1 Component

`src/components/Photo.jsx`:

- Signature: `Photo({ src, alt, ratio = '3/2', position = '50% 50%', loading = 'lazy', zoom = false, className = '', ...rest })`.
- Renders one `<img>` with `decoding="async"`, `style={{ objectPosition: position }}`, and the base classes `block w-full rounded-xl object-cover` plus the ratio class.
- Ratio map: `3/2` → `aspect-[3/2]`, `4/3` → `aspect-[4/3]`, `4/5` → `aspect-[4/5]`, `16/9` → `aspect-video`. Unknown ratios fall back to `aspect-[3/2]`.
- `zoom` adds the `photo-zoom` class for linked photos (see section 6). `className` is appended. `alt` is required on every content photo. `...rest` passes through (`width`, `height`, and so on).
- No captions, captions props, frames, or wrappers inside `Photo`. Callers own the layout.

### 4.2 Fit rules

1. Same ratio in every row: trio, grid, and duet photos share one ratio; no manual heights.
2. 3:2 for landscape; 4:3 only for the Numbers model row (native `chargers.jpg`); 4:5 for team and contributor portraits; 16:9 for video.
3. New placements of 800 px LinkedIn photos stay in columns about 600 CSS px wide or less. Use `/bench-joshua.jpg` (1600×1066) where a larger new photo is needed. Do not add a new full-container photo from an 800 px source. The Home hero is the only exception; story covers stay at their current width.
4. `object-position` defaults to center. Change it only when the browser review shows a clipped face.
5. Radius is `rounded-xl` everywhere, including story photos (formerly `rounded-lg`).
6. Keep the existing alt strings from `src/data/photos.js`, `inventoryCards`, `batches`, team and contributor data, post frontmatter, and Markdown. The alt for `bench-joshua.jpg` is "Joshua testing laptops at the bench."

### 4.3 Placements

| Page | Placement and layout | Photo(s) | Ratio | Change |
| --- | --- | --- | --- | --- |
| Home | Hero overlay; keep scrim, preload, placeholder, height | `/photos/alvin-pickup-loading.jpg` | 3:2 mobile, cover desktop | Keep; heading only |
| Home | WhatWeDo intro row (h2 left, paragraph right), then a photo trio below spanning the container (`grid gap-4 md:grid-cols-3`, stacked below `md`) | `photos.kleinCar` (`/news/klein-pickup-2.jpg`), `photos.joshuaWorking`, `photos.laptopStacks` | 3:2 | Replaces the single right-hand 4:3 photo; +2 photos |
| Home | Latest update linked cover; `overflow-hidden rounded-xl` wrapper, zoom on hover and focus | latest post cover (today `/news/klein-pickup-1.jpg`) | 3:2 | Keep via `Photo`; add zoom |
| Home | Help block: left photo, right heading, paragraph, and buttons (wash band; `lg:grid-cols-2 lg:items-center lg:gap-16`) | `photos.benchJoshua` (`/bench-joshua.jpg`) | 3:2 | New; +1 large photo |
| About | Header: h1, then a two-column row (two stacked intro paragraphs left; photo right, eager) | `photos.kleinWarehouse` (`/news/klein-pickup-1.jpg`) | 3:2 | New; +1 photo |
| About | Team grid (3 portraits) | `/team/michelle.jpg`, `/team/joseph.jpg`, `/team/josh.jpg` | 4:5 | Keep via `Photo` |
| About | First-meeting video | `/media/first-meeting-poster.jpg` + mp4 | 16:9 | Keep |
| About | Wider circle (2 contributor portraits) | `/team/evelyn-headshot.jpg`, `/team/rico-straight.jpg` | 4:5 | Keep via `Photo` |
| Numbers | "What we collected": three model cards with photo, then text | `/photos/laptop-stacks.jpg`, `/news/klein-pickup-3.jpg`, `/photos/chargers.jpg` | 4:3 | Keep via `Photo` |
| Numbers | "Where it came from": two batch columns (`mt-10 grid gap-10 sm:grid-cols-2 sm:gap-8`), each with a 3:2 photo above logo, name, model, detail, and status | Alvin: `/photos/alvin-pickup-hand-truck.jpg`; Klein: `/news/klein-pickup-2.jpg` (from `batches[].photo`) | 3:2 | Replaces the list plus single side photo; +1 photo |
| Get involved | "Give" section closing photo duet, after the rows (`mt-10 grid gap-4 border-t border-line pt-10 sm:grid-cols-2 sm:pt-12`) | `photos.alvinTrunk` (`/photos/alvin-pickup-trunk.jpg`), `photos.kleinTrunk` (`/news/klein-pickup-3.jpg`) | 3:2 | Replaces the single 2:1 trunk photo; +1 photo |
| Volunteer | Left column photo beside the form (same position) | `photos.michelleLaughing` (`/photos/michelle-laughing.jpg`) | 3:2 (was 4:3) | Keep via `Photo` |
| Workshop | Hero photo (`print:hidden` figure stays) | `photos.laptopStacks` | 3:2 (was 4:3) | Keep via `Photo` |
| Workshop | Capstone photo (`print:hidden` figure stays) | `photos.michelleLaughing` | 3:2 (was 4:3) | Keep via `Photo` |
| Newsletter | Featured post cover, linked; wrapper `overflow-hidden rounded-xl`, zoom on hover and focus | featured post cover | 3:2 | Keep via `Photo`; add zoom |
| Newsletter | Earlier post rows: thumbnail visible at every width (3:2 full width on mobile, `13rem` column at `sm+`); linked, zoom on hover and focus | earlier post cover (today `/photos/alvin-pickup-loading.jpg`) | 3:2 | Was `hidden sm:block`; now shows on mobile |
| Story post (`alvin-isd-100-laptops`) | Cover; section photos (2-column grid inside the half-width column when a section has 2+ photos); extras grid 2 columns on mobile, 3 columns from `sm` (was up to 5) | existing story photos | 3:2 | `NewsletterStory` layout update; radius `rounded-xl` |
| Request, 404 | No photos | — | — | No change |

Photo counts after this pass: Home 6, About 6 content photos plus the video poster, Numbers 5, Get involved 2, Volunteer 1, Workshop 2, Newsletter 2.

## 5. Type rules

### 5.1 Loading and tokens

- `index.html`: one Google Fonts link:
  `https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..800&family=Newsreader:opsz,wght@6..72,500..700&display=swap`
  Keep the two `preconnect` hints and `display=swap`.
- `src/index.css`: add `--font-display: "Newsreader", Georgia, "Times New Roman", serif;` beside `--font-sans`. Base `h1–h4` stay `@apply font-display text-heading; text-wrap: balance;`.
- `tailwind.config.js`: `fontFamily.display: ['var(--font-display)']`; `sans` and `mono` stay `['var(--font-sans)']` (code remains Inter).

### 5.2 Heading patterns

| Role | Face and weight | Classes |
| --- | --- | --- |
| Page h1 | Newsreader 600 | `font-display text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-heading sm:text-6xl sm:leading-[1.05]` (keep per-page `max-w-*`). About, Numbers, Get involved, Volunteer, Workshop, Newsletter, story post, Request, and NotFound use this pattern. |
| Home hero h1 | Newsreader 600, white on desktop | `font-display text-[clamp(2.125rem,4.5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.02em] text-heading [text-wrap:balance] lg:leading-[1.02] lg:text-white` |
| Standard section h2 | Newsreader 600 | `font-display text-3xl font-semibold leading-[1.08] tracking-[-0.015em] text-heading sm:text-4xl sm:leading-[1.08]` |
| Smaller h2 (Home help, Newsletter "Earlier posts", story headings, Request steps, and similar) | Newsreader 600 | Keep the existing size classes; use `font-semibold leading-[1.08] tracking-[-0.015em]` |
| h3, h4, h5 | Newsreader 600 | Change `font-extrabold` to `font-semibold`; keep size, `leading-snug`, and `tracking-tight`. Base CSS supplies the face for h1–h4; keep `font-display` where present. |
| About pull quote | Newsreader 500 | `max-w-[52ch] font-display text-2xl font-medium leading-[1.25] tracking-[-0.01em] text-heading sm:text-3xl sm:leading-[1.25]` |
| Heading-like `<p>`, `<summary>`, and `<span>` titles (WhatWeDo route names, WeekPanel sub-headings and mission names, Numbers accordion summary, NewsletterPost "Read next" title) | Newsreader 600 | Keep `font-display`; change `font-extrabold` to `font-semibold`. |

### 5.3 Inter stays

- Body, paragraphs, links, buttons, labels, form controls, dates, statuses, `.story-copy`, and code stay Inter.
- **Stats and big numerals stay Inter ExtraBold with `tabular-nums`:** `StatGrid` values, Numbers value totals inside the accordion, and the week numerals in `Workshop.jsx`, `WeekExplorer.jsx`, and `WeekPanel.jsx` switch from `font-display` to `font-sans` and keep `font-extrabold`.
- **Wordmarks stay Inter Bold:** change the wordmark spans in `Navbar.jsx` and `Footer.jsx` from `font-display` to `font-sans` (keep `font-bold`). The WiderCircle initials fallback also switches to `font-sans`.
- Everything else currently using `font-display` stays Newsreader.

## 6. Motion, accessibility, and fit checks

- Zoom: linked photos (Home latest cover, Newsletter featured cover, Newsletter earlier thumbnails) pass `zoom` to `Photo`; the image gets `.photo-zoom`, and the parent link has `group` plus an `overflow-hidden rounded-xl` image wrapper. In `src/index.css` `@layer components`: `.photo-zoom { transition: transform 300ms ease-out; }`, `@media (hover: hover) { .group:hover .photo-zoom { transform: scale(1.02); } }`, and `.group:focus-visible .photo-zoom { transform: scale(1.02); }`. The reduced-motion block keeps `.photo-zoom { transform: none !important; }` and the global rule drops transition durations, so the zoom stays off under reduced motion. No other photo moves.
- Existing press states, focus rings, skip link, heading order, and one h1 per page stay.
- Hero contrast: keep the scrim. If the serif h1 reads weak over the photo at 1440 or 1024, raise the middle stop of `.hero-scrim` from `rgb(8 15 18 / 0.42) 46%` to `rgb(8 15 18 / 0.55) 46%` and re-check.
- Fit checks after implementation (plan Task 7): every photo loaded and with alt; no horizontal overflow at 1440, 1024, 768, 390, and 320; equal heights (±1 px) inside each photo row; faces not cut at 390 and 1440; reduced motion disables the zoom; Workshop photos stay hidden in print; no visible captions.

## 7. Open items

1. **Real Arduino workshop photos.** None exist. When the team supplies real photos, add them to the Workshop page at 3:2 in the same system. Do not substitute laptop or stock photos.
2. **Higher-resolution originals.** Most pickup and build photos are 800 px wide. They fit at current column widths; replace them with camera originals at the same paths when available.
3. **Newsreader in the brand record.** The December 23 official brand spec says "Inter everywhere". This spec supersedes that line for display headings only. If the team rejects the serif during review, stop before Task 1; do not mix serif and sans headings.

## 8. Completion record (December 25, 2026)

- Implemented in commit `8c029c0` (`feat(site): move to new routes and photo-led Workshop Album style`) on top of `bb3f28a`, pushed straight to `main`. The route hierarchy redo (renamed routes, redirects, header/footer links) shipped in the same commit. Handoff updates are in `HANDOFF.md` and chapters 1-5 (work history item 43).
- Build: `npm run build` exit 0; sitemap 10 URLs (8 static + 2 posts); 1881 modules; CSS 58.36 kB / 10.41 kB gzip; JS 494.28 kB / 149.22 kB gzip.
- Checks: static checks passed; the Task 7 browser sweep passed before the final zoom cleanup (11 routes at 1440/1024/768/390/320 light, 8 routes at 1440/390 dark; print; focus ring; screenshots). After the zoom moved into `Photo`'s `zoom` prop and `.photo-zoom` rules, build, static checks, and browser zoom checks passed: hover = 1.02 on the Home latest cover and Newsletter featured and earlier thumbnails; keyboard focus-visible = 1.02; `prefers-reduced-motion: reduce` = `none`. The full sweep was not re-run after that cleanup.
- Open items: real Arduino workshop photos (none exist yet), higher-resolution originals (all 13 LinkedIn photos are 800 px wide, including the Home hero source `/photos/alvin-pickup-loading.jpg`), and Newsreader brand sign-off.
