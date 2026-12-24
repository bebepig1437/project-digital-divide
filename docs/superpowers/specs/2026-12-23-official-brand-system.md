# Official Brand System and Layout Pass - Spec (December 23, 2026)

Source: the December 23, 2026 brand brief and site review (re-sent with the header, layout, and
copy concerns). This pass replaces the old "90% neutral, 10% color" neutral palette and the three
typefaces with one official system anchored to the bird logo, applies the 85 / 10 / 5 surface rule
in both themes, trims the header, fixes the Home layout gaps, and swaps the six robotic copy lines.

Status: implemented on branch `freebuff/f75fe105224f98691afb4e93` (base `9ca8696`) on
December 23, 2026, committed as `06e03b9`, pushed to `origin`, and verified on the local dev
server. Not merged into `main` and not deployed; the live site still serves the previous design. Plan: `docs/superpowers/plans/2026-12-23-official-brand-system.md`.

## 1. Core brand colors

| Role | Color | Hex | Where it goes |
| --- | --- | --- | --- |
| Primary Brand | Logo Slate Blue | `#2D556E` | Light-mode primary buttons, bold band, light wordmark, big print accents (hover `#1F3E51`) |
| Brand Accent | Logo Teal | `#4DB7A9` | Dark-mode primary buttons (with `#0E1A1F` text), status indicators, active underlines, icons, chart highlights |
| Secondary Teal | Mid Teal | `#278693` | Flyer footers, chart bars, secondary visual accents, gradients (site: Agenda second bar tone only) |
| Highlight Tint | Pale Cyan | `#A3E8DE` | Subtitle text on `#2D556E` dark banners, light `Collected` pill fill (with `#10323B` text), dark-mode hover state |
| Legacy / Print Only | Deep Slate and Cyan-Teal | `#1A5C75` -> `#46C0A9` | Optional banner / poster gradient alongside `#2D556E` and `#4DB7A9`; not used on site UI |

Contrast guardrail: never put `#46C0A9` or `#4DB7A9` text on a white button (about 2.2:1 to 2.4:1).
Use `#2D556E` for text and buttons on light backgrounds (about 8:1 on `#FFFFFF`) and save `#4DB7A9`
for fills against dark `#0E1A1F` (about 7.3:1). Measured pairs: white on `#2D556E` 7.97:1; `#4DB7A9`
on `#0E1A1F` 7.30:1; `#10323B` on `#A3E8DE` 9.83:1; `#A3E8DE` on `#2D556E` 5.75:1; `#A3E8DE` on
`#1B3644` 9.14:1; `#4A555C` on `#FAFAF8` 7.32:1; `#66727A` on `#FAFAF8` 4.72:1; `#A3B4BC` on
`#0E1A1F` 8.27:1; `#7C9099` on `#0E1A1F` 5.32:1. Banned: `#4DB7A9` on `#FFFFFF` 2.42:1, `#46C0A9` on
`#FFFFFF` 2.24:1.

Near-duplicate teals are removed from the UI: `#67C9BD` (old `accentSoft`), `#1F3F52` (old
`navyDeep`), `#1A5C75` / `#46C0A9` legacy keys, and the old `navy` / `teal` / `pale` scales.

## 2. Website surfaces: the 85 / 10 / 5 rule

Keep about 85% neutral, 10% Slate Blue (`#2D556E`), and 5% Teal (`#4DB7A9`).

| UI role | Light mode | Dark mode |
| --- | --- | --- |
| Page background | `#FAFAF8` | `#0E1A1F` |
| Alternating band | `#F2F2EE` | `#122026` |
| Card / photo mat | `#FFFFFF` | `#17272E` |
| Borders / dividers | `#E4E4DF` | `#263B44` |
| Headings | `#14191C` | `#F2F5F7` |
| Body copy | `#4A555C` | `#A3B4BC` |
| Captions / labels | `#66727A` | `#7C9099` |
| Primary button | `#2D556E` bg, `#FFFFFF` text | `#4DB7A9` bg, `#0E1A1F` text |
| Active nav link | `#14191C` text + 2px `#4DB7A9` underline | `#F2F5F7` text + 2px `#4DB7A9` underline |
| Status pill (`Collected`) | `#A3E8DE` bg, `#10323B` text | `rgba(77, 183, 169, 0.16)` bg, `#A3E8DE` text |
| Bold color block | `#2D556E` bg, `#FFFFFF` / `#A3E8DE` text | `#1B3644` bg, `#F2F5F7` / `#A3E8DE` text |

The bold block on every page is the footer (moved onto the band tokens); on Home the action band
above the footer uses the same band tokens, separated by a `border-t border-white/15` hairline.
Primary button hover: `#1F3E51` light, `#A3E8DE` dark.

## 3. Typography and guardrails

- **Font:** Inter everywhere (Google Fonts `Inter:opsz,wght@14..32,400..800`). ExtraBold (800) for
  headlines and big numbers with line-height 1.08-1.12; SemiBold (600) for buttons and labels;
  Regular / Medium (400-500) for body copy. Bricolage Grotesque, Instrument Sans, and IBM Plex Mono
  are removed. Header and footer wordmark stay 700 bold ("~16-18px bold").
- **More color, safely:** one solid `#2D556E` band per page (the footer; on Home the action band meets
  it) plus `#4DB7A9` on status badges, active underlines, icons, and chart bars. Mid teal `#278693`
  is defined and used for the Agenda second bar tone; no chart bars exist yet.
- **Banned:** teal / mint tinted section backgrounds; colored borders around photos (white mat plus
  `1px solid` border only); floating decorative dashes above headings; near-duplicate teals;
  `#4DB7A9` or `#46C0A9` text or buttons on white.
- **Liquid glass (About leader cards and the photo viewer):** translucent neutral cards
  `rgba(255,255,255,0.72)` light / `rgba(23,39,46,0.72)` dark, `backdrop-filter: blur(18px) saturate(150%)`,
  `--glass-border`, over a neutral dim backdrop with a small localized `#2D556E` / `#4DB7A9` radial
  glow centered behind the drawer only.
- **Radii:** 8px buttons, 12px cards and photo frames, 6px inner images, 4px chips / status tags,
  20px dialog; buttons are not pills.

### CSS variables (single source in `src/index.css`)

```css
:root {
  /* Core Brand */
  --brand-slate: #2D556E;
  --brand-slate-hover: #1F3E51;
  --brand-teal: #4DB7A9;
  --brand-mid: #278693;
  --brand-cyan: #A3E8DE;

  /* Light Mode (Default) */
  --bg: #FAFAF8;
  --bg-alt: #F2F2EE;
  --surface: #FFFFFF;
  --border: #E4E4DF;

  --text: #14191C;
  --text-muted: #4A555C;
  --text-subtle: #66727A;

  --btn-bg: var(--brand-slate);
  --btn-hover: var(--brand-slate-hover);
  --btn-text: #FFFFFF;

  --pill-bg: var(--brand-cyan);
  --pill-text: #10323B;

  --band-dark-bg: var(--brand-slate);
  --band-dark-text: #FFFFFF;
  --band-dark-muted: var(--brand-cyan);

  --glass-bg: rgba(255, 255, 255, 0.72);
  --glass-border: rgba(255, 255, 255, 0.65);

  --radius-btn: 8px;
  --radius-card: 12px;
  --font-sans: "Inter", system-ui, -apple-system, sans-serif;
}

.dark {
  --bg: #0E1A1F;
  --bg-alt: #122026;
  --surface: #17272E;
  --border: #263B44;

  --text: #F2F5F7;
  --text-muted: #A3B4BC;
  --text-subtle: #7C9099;

  --btn-bg: var(--brand-teal);
  --btn-hover: var(--brand-cyan);
  --btn-text: #0E1A1F;

  --pill-bg: rgba(77, 183, 169, 0.16);
  --pill-text: var(--brand-cyan);

  --band-dark-bg: #1B3644;
  --band-dark-text: #F2F5F7;
  --band-dark-muted: var(--brand-cyan);

  --glass-bg: rgba(23, 39, 46, 0.72);
  --glass-border: rgba(163, 232, 222, 0.22);
}
```

The site keeps its `.dark` class on `<html>` (the spec's `.dark` alternative; no `data-theme`
attribute is added because Tailwind's `dark:` variants key off `.dark`). `--focus` is
`var(--brand-slate)` in light and `var(--brand-teal)` in dark. `tailwind.config.js` maps the brand
and semantic colors through `rgb(from var(...) r g b / <alpha-value>)` so opacity modifiers keep
working: `brand.{slate, slate-hover, teal, mid, cyan}`, `band.{DEFAULT, text, muted}`, and the
unchanged class names `canvas` (`--bg`), `wash` (`--bg-alt`), `surface`, `heading` (`--text`),
`line` (`--border`), `ink` (`--text-muted`), `muted` (`--text-subtle`). `fontFamily.display`,
`sans`, and `mono` all resolve to `var(--font-sans)`.

## 4. Header, logo, navigation

- Header links: **About, Numbers, Newsletter, Donate** (spec order), then the theme toggle and the
  Volunteer button. Home and Curriculum leave the header; the logo links home. The mobile menu has
  the same four links plus the full-width Volunteer button.
- Curriculum moves to the "Build It, Keep It" route card on Home as the link "See the workshop
  curriculum" -> `/curriculum`; the Footer keeps its full 7-link directory including Home and
  Curriculum. No dropdown is added.
- Logo: new `BrandMark` component crops the padded logo tiles with `scale-[1.38]` so the bird itself
  reads about 30px at `h-8 w-9` (mobile) and about 33px at `sm:h-9 sm:w-10`; footer uses `h-10 w-10`.
- Wordmark: `text-base sm:text-[17px]` bold (700), `text-brand-slate dark:text-heading`,
  `whitespace-nowrap`; drops to 14px below 360px so it stays one line at 320px. The header row height
  stays `h-16 md:h-[72px]`.

## 5. Home layout

- **Hero:** h1 becomes "Old school laptops, back in use." (`clamp(2.5rem,5.2vw,4rem)`, 800,
  leading 1.08, tracking -0.03em). Grid `lg:grid-cols-[1.1fr_0.9fr]` with `lg:gap-10 xl:gap-12`;
  photo `/news/klein-pickup-2.jpg` at `aspect-[4/3]`. Renders two balanced lines at 1440 (64px,
  607px column, 69.12px leading) and three at 390.
- **Stats row:** 3-column edge-to-edge row with vertical hairline dividers at all widths: 400 items
  collected, 200 laptops sourced, 2 school districts. `$12` is dropped from Home because it reads
  bare without the parts context; `pilotStatus.laptopUnitCost: 12` stays in `src/data/inventory.js`
  (valuation sheet still a pending team decision; no figures changed). `StatGrid` keeps
  `{ items, className }` and picks the 3-column layout for 3 items; Numbers keeps the 4-item layout
  with the compact "In progress" value.
- **What We Do:** heading "How a laptop gets to a student" and the paragraph sit beside a larger
  4:3 Joshua photo on top; the three route cards sit in a horizontal `sm:grid-cols-3` row underneath
  (the "Three ways to place a laptop" subheading is removed). Counselor copy swapped. Card radius
  12px; card titles 800.
- **Newsletter row:** heading and "All posts" share one baseline row (`items-baseline`); subtitle
  "Updates from our pickups, fixes, and build sessions." at `max-w-2xl` (one line at 1440); card
  content top padding `pt-6` (+8px between the photo caption and the date / Collected row); dates
  render in Inter.
- **Action band:** `bg-band text-band-text` (light `#2D556E`, dark `#1B3644`), body
  `text-band-muted` (`#A3E8DE`), translucent cards `rounded-xl border-white/15 bg-white/[0.06]`,
  primary button white with `brand-slate` text and `brand-cyan` hover (both modes), secondary button
  outlined `band-text`.

## 6. Copy swaps (exact)

| Current line | New line | File(s) |
| --- | --- | --- |
| "started building a logistics bridge for local students." | "started cleaning them up and getting them to local students." | `src/content/posts/welcome.md` (excerpt) |
| "Four people holding laptops outside the Klein ISD warehouse." | "The team outside the Klein ISD warehouse with the new Chromebooks." | `src/content/posts/klein-isd-pickup.md` (frontmatter `imageAlt` + markdown image alt), `src/data/photos.js` (`kleinWarehouse.alt`) |
| "Notes from the bench: what we picked up, what we fixed, and what we learned." | "Updates from our pickups, fixes, and build sessions." | `src/pages/Home.jsx` |
| "Partner school staff route finished laptops to the students who need them most." | "School counselors match finished laptops with students who need one." | `src/components/WhatWeDo.jsx`; `src/content/posts/klein-isd-pickup.md` bullet |
| "Good laptops, back in students' hands." / "From pickup to a student's desk" | "Old school laptops, back in use." / "How a laptop gets to a student" | `src/pages/Home.jsx`; `src/components/WhatWeDo.jsx` |

The Klein markdown caption "Outside the Klein ISD warehouse after the pickup, December 2026." was left
unchanged in this pass; on December 24, 2026 (`ac21077`) it became "Klein ISD warehouse, December
2026." along with other caption trims. The Newsletter page intro and `src/lib/seo.js` newsletter
description then still said "What we picked up, what we fixed, and what we learned." / "Notes from the
bench on pickups..."; `ac21077` aligned them with the Home wording ("Updates from our pickups, fixes,
and build sessions. Written by the three of us in Pearland." / "Updates on laptop pickups, repairs,
and placing devices with Houston-area students."). No facts, numbers, statuses, or dates changed.

## 7. Out of scope: flyers and social graphics

No flyer, poster, social template, or slide source lives in this repo. This pass locks the token
block, type weights, and guards above so flyers, posters, and social graphics can reuse them; the
website itself never uses the print-only `#1A5C75 -> #46C0A9` gradient.

## 8. Verification

- Build (after the main pass): `npm run build` exit 0; 1885 modules; CSS 59.22 kB (10.63 kB gzip),
  JS 534.79 kB (158.91 kB gzip, pre-existing chunk-size warning); sitemap 9 URLs.
- Playwright on the local dev server at 1440 and 390 px in light and dark across `/`, `/about`,
  `/curriculum`, `/newsletter`, `/newsletter/klein-isd-pickup`, `/newsletter/welcome`, `/numbers`,
  `/volunteer`, `/donate`, and `/nope`: one h1 each, Inter only loaded, h1 weight 800 with leading
  1.08 (64.8px at 60px, 43.2px at 40px, 69.12px at 64px), h2 weight 800 with leading 1.1
  (39.6/36, 33/30), no horizontal overflow, no old copy strings, no console errors.
- Home tokens confirmed: light body `#FAFAF8`, pill `#A3E8DE` / `#10323B`, header button `#2D556E` /
  white, band and footer `#2D556E` with `#FFFFFF` / `#A3E8DE`, cards 12px radius; dark body
  `#0E1A1F`, surface `#17272E`, border `#263B44`, pill `rgba(77,183,169,0.16)` / `#A3E8DE`, header
  button `#4DB7A9` / `#0E1A1F`, band and footer `#1B3644` with `#F2F5F7` / `#A3E8DE`, dark logo tile
  loaded; theme-color meta `#FAFAF8` / `#0E1A1F`.
- About leader dialog: background `rgba(255,255,255,0.72)`, border `rgba(255,255,255,0.65)`,
  `backdrop-filter: blur(18px) saturate(1.5)`, radius 20px, h2 weight 800; Esc closes and focus
  returns to the card button. PhotoGallery viewer opens with the same glass, caption, and `1 / 3`.
- Header fits at 320, 340, 360, 390, and 1024 px (single-line wordmark: 14px under 360px, 16px
  360-639px, 17px from `sm`; no overflow). Mobile menu lists About, Numbers, Newsletter, Donate,
  Volunteer. The WhatWeDo curriculum link navigates to `/curriculum`.
- Visual review: full-page Home at 1440 light and dark and 390 light, and the About leader dialog at
  1440 light, were viewed. Not checked: live domain in a browser, forms, and a screenshot pass of
  every page.

## 9. Caveats and open items

- `#66727A` on `--bg-alt` (`#F2F2EE`) measured 4.40:1 in this pass (just under 4.5:1 AA). Resolved
  December 24, 2026 in `ac21077` without changing the tokens: text on `bg-wash` uses `text-ink` or
  `text-heading` (light `#F2F2EE`: 6.82:1 body `#4A555C`, 15.78:1 heading `#14191C`; dark `#122026`:
  7.79:1 body `#A3B4BC`, 15.22:1 heading `#F2F5F7`), and `--text-subtle` stays on surface, canvas, and
  photo-frame mats.
- Code blocks, dates, and counters render Inter per "Inter everywhere".
- The wordmark drops to 14px below 360px to avoid wrapping; header and footer wordmark stay 700 per
  the brief's "bold".
- The pass is committed as `06e03b9` on branch `freebuff/f75fe105224f98691afb4e93` and pushed to `origin`, but not merged or deployed. The valuation sheet ($12 $9,500 /
  $27,000), HCB giving URL, three Numbers photos, Search Console indexing, and form env remain open
  in `HANDOFF.md`.

## 10. Files changed

`tailwind.config.js`, `index.html`, `src/index.css`, `src/hooks/useTheme.js`,
`src/components/BrandMark.jsx` (new), `src/components/Navbar.jsx`, `Footer.jsx`, `Layout.jsx`,
`StatGrid.jsx`, `WhatWeDo.jsx`, `TeamGrid.jsx`, `PhotoGallery.jsx`, `ChargerArt.jsx`,
`ContactForm.jsx`, `ErrorBoundary.jsx`, `PhotoPlaceholder.jsx`, `WiderCircle.jsx`, `Testimonials.jsx`,
`src/components/curriculum/Agenda.jsx`, `CodeBlock.jsx`, `PitchFrame.jsx`, `WeekDot.jsx`,
`WeekExplorer.jsx`, `WeekPanel.jsx`, `curriculum.css`, `curriculum-art.css`,
`src/pages/Home.jsx`, `About.jsx`, `Numbers.jsx`, `Donate.jsx`, `Volunteer.jsx`, `Curriculum.jsx`,
`Newsletter.jsx`, `NewsletterPost.jsx`, `NotFound.jsx`, `src/content/posts/welcome.md`,
`src/content/posts/klein-isd-pickup.md`, `src/data/photos.js`, plus these docs.
