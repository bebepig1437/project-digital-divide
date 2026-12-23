# Chapter 2 - Design direction and design system

Part of [HANDOFF.md](../../HANDOFF.md). Section numbers match the full handoff outline.

## 5. Design direction: "The bench log"

The site is an honest workshop field notebook, not a startup landing page. It should feel like the logbook of a bench that actually runs: paper, ink, one accent, evidence, and plain notes. The original brief for the redesign put it this way:

> An honest workshop field notebook. Paper canvas, deep slate ink, ONE accent (brand teal/cyan from the logo), technical mono for data, hairline rules instead of floating cards, real photos with captions, left-aligned editorial layouts.

Ten rules that keep it consistent:

1. **Evidence over adjectives.** Show counts, dates, photos, and captions. Do not write "making a difference"; show 400 items and 8 photos with factual captions.
2. **Paper, ink, one accent.** Warm paper canvas, a deeper paper wash band for contrast sections, deep slate headings and ink. Teal 700 (light) / brand cyan (dark) is the only accent color. Do not add a second accent.
3. **Rules, not cards.** Hairline borders (`border-line/15`, `/20`, `/25`, `/30`) and open grids separate content. Panels (`rounded-md border border-line/20 bg-surface`) exist only for forms and small status boxes. No shadows, no floating cards, no three equal cards in a row.
4. **Type does the hierarchy.** Bricolage Grotesque extrabold for the h1 (tight tracking, 0.98 line-height), bold for section h2, Instrument Sans for body, IBM Plex Mono for data, labels, dates, captions, and kickers. Mono labels are sentence case, never uppercase tracked.
5. **Captions are lab notes.** Every photo gets a mono caption: what it is, where, when. Example: "Stacks of Dell Latitude 3130s during a build session."
6. **Photos are evidence, not decoration.** 3:2 crops, 4px corners, hairline border, real alt text, real photos only. No stock images.
7. **Quiet motion.** `Reveal` (fade plus 8px lift, 300ms, fires once), 150ms hover color shifts, press scale 0.98, mobile menu drops down. Only the small perched birds loop or idle.
8. **Light and dark are equal.** Every surface reads through semantic tokens. Dark mode is the "night bench": near-black teal canvas (#0C181E), warm off-white text, cyan accent. Never hard-code colors in components; the footer is the one intentional fixed deep-slate block.
9. **One playful signature.** The `BirdPets` birds perched on the Home h1 (from the project's bird logo). Keep them subtle and working; do not add more mascots.
10. **Plain voice.** Short declarative sentences, concrete nouns, active voice, real numbers. No hype, no exclamation marks, no emoji, no "Oops", no "revolutionary". Statuses use the team's words: "Collected", "In progress", "First batch".

**Ban list** (things that make a site look generic or AI-made; do not add them):

- gradient hero or gradient text; decorative gradient blobs
- pill "eyebrow" badges; glassmorphism
- three equal cards in a row; four-up card grids with border and shadow
- `rounded-3xl` containers; heavy drop shadows
- quote icons; uppercase-tracked labels everywhere
- decorative 01/02 numbering; icons in colored circles
- emoji; lorem ipsum; invented facts, numbers, quotes, or specs; exclamation marks; "Oops"

**When adding a section:** pick an existing pattern first. Main sections use `border-t border-line/15 py-20 sm:py-28` (or `bg-wash border-y`), inside `.container-content`, with an h2 at `text-3xl sm:text-4xl` and a short lead in `text-muted max-w-xl`. Lead with the photo or the data when that is the point. Keep text measure at `max-w-xl`, `max-w-2xl`, or `max-w-[62ch]`. Use existing tokens and classes; do not add fonts, colors, or radii. Check the result at 390 and 1440 px in both themes.

## 6. Design system

### 6.1 Fonts

Loaded in `index.html` from Google Fonts (with preconnect to `fonts.googleapis.com` and `fonts.gstatic.com`):

- **Bricolage Grotesque** (display, weights 400-800, optical size 12-96) -> Tailwind `font-display`. Headings use it automatically through the base layer.
- **Instrument Sans** (body, 400/500/600/700 plus italic 400) -> `font-sans`, set on `body`.
- **IBM Plex Mono** (data, 400/500/600) -> `font-mono`.

Type scale (copy these classes):

- Kicker: class `.kicker` = `font-mono text-xs font-medium tracking-wide text-teal-700 dark:text-brand-cyan`. Sentence case, sparse, one per page header.
- Page h1: `text-4xl font-extrabold leading-[0.98] tracking-[-0.03em] sm:text-6xl`. Home hero: `font-display text-[clamp(2.75rem,7.5vw,5.5rem)] font-extrabold leading-[0.95] tracking-[-0.035em] text-heading`.
- Section h2: `font-display text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl`.
- Sub-heading h3: `text-xl font-bold leading-snug tracking-tight` (or `font-display text-2xl ...` in rows).
- Lead paragraph: `text-lg leading-relaxed text-ink sm:text-xl`.
- Body: `text-base leading-relaxed text-muted sm:text-[17px]` (intros often use `sm:text-lg`).
- Small note: `text-sm leading-relaxed text-muted`.
- Mono meta / date / caption: `font-mono text-xs text-muted sm:text-[13px]`. Photo captions: `mt-2 font-mono text-xs leading-relaxed text-muted`.
- Article body (`.prose-pdd`): 1.0625rem / 1.75, `sm:text-lg`; h2 `mt-12 mb-3` 2xl/3xl; h3 `mt-9 mb-2` xl/2xl; p `my-5`; links teal underline; `ul` with 6px square teal markers; blockquote with a left teal rule; `figure` `my-9`; images full width, `rounded-[4px]`, `border-line/15`; figcaption mono xs muted.

### 6.2 Color tokens

Defined as RGB triplets in `src/index.css` and exposed in `tailwind.config.js`, so Tailwind opacity modifiers work (`border-line/15`, `bg-canvas/80`). A single `.dark` class on `<html>` swaps the theme.

| Token | Classes | Light (RGB / hex) | Dark (RGB / hex) |
| --- | --- | --- | --- |
| canvas | `bg-canvas` | 243 240 233 / #F3F0E9 | 12 24 30 / #0C181E |
| wash | `bg-wash` | 233 228 217 / #E9E4D9 | 9 19 24 / #091318 |
| surface | `bg-surface` | 250 248 243 / #FAF8F3 | 18 34 42 / #12222A |
| raised | `bg-raised` | 255 255 255 / #FFFFFF | 24 44 54 / #182C36 |
| ink | `text-ink` | 22 38 45 / #16262D | 232 233 226 / #E8E9E2 |
| muted | `text-muted` | 78 98 106 / #4E626A | 158 176 182 / #9EB0B6 |
| heading | `text-heading` | 13 43 54 / #0D2B36 | 243 241 234 / #F3F1EA |
| line | `border-line` | 26 92 117 / #1A5C75 | 163 232 222 / #A3E8DE |
| focus | `--c-focus` | 23 86 95 / #17565F | 70 192 169 / #46C0A9 |

`line` is a base color, always used at low alpha for borders: `border-line/15` for hairlines, `/20` and `/25` for stronger rules and table lines, `/30` for inputs and secondary button borders, `/10` for subtle nav and list lines.

Fixed brand palette from the logo (`tailwind.config.js`):

- `brand.slate` #1A5C75, `brand.teal` #278693, `brand.cyan` #46C0A9, `brand.pale` #A3E8DE
- `teal`: 300 #A3E8DE, 400 #46C0A9, 500 #278693, 600 #1F6F7A, 700 #17565F
- `navy`: 50 #F0F8FA, 700 #226D87, 800 #1A5C75, 900 #134659, 950 #0C2D3A

Usage rules:

- Accent text and links: `text-teal-700 dark:text-brand-cyan`.
- Accent rules and marks: `bg-brand-teal dark:bg-brand-cyan` (for example the small square bullets in lists).
- `.btn-primary`: `bg-heading text-canvas`, hover `bg-teal-700 text-white` (dark hover `bg-brand-cyan text-navy-950`).
- `.btn-secondary`: transparent with `border-line/30`; hover accent border and text.
- Footer: fixed deep slate `bg-[#0D2B36] text-[#F3F0E9]` (dark: `bg-[#091318] text-[#E8E9E2]`), white-alpha text and icons.
- Status tags: `.status-tag` plus `.status-done` (teal-700 background, white text; dark: brand-cyan background, navy-950 text) for "Collected"; `.status-open` (outlined, muted text) for "In progress" and "First batch". In the shared `StatusTag` code only "Collected" gets `status-done`.
- `theme-color` meta: light #F3F0E9, dark #0C181E. `useTheme.js` and the inline script in `index.html` must stay in sync.

### 6.3 Layout, spacing, radius

- Container: `.container-content` = `mx-auto w-full max-w-content px-5 sm:px-8` (max width 76rem = 1216px).
- Section rhythm: `py-20 sm:py-28` (80/112px) for main sections; `py-16 sm:py-24` for bands such as team, wider circle, and testimonials. Wash bands use `border-y border-line/15 bg-wash`; plain sections use `border-t border-line/15`.
- Reading width: `max-w-3xl` (768px) for newsletter articles; `max-w-2xl`, `max-w-xl`, `max-w-[62ch]` for lead and body copy.
- Grids: two-column splits `gap-10 lg:grid-cols-[...] lg:gap-16`; photo grids `gap-5 sm:gap-6`; 3-up strip `sm:grid-cols-3`; 4-up ledger uses a hairline grid (`gap-px bg-line/15` with cells in `bg-wash`).
- Radius: 4px for photos, thumbnails, logo tiles, small icon buttons (`rounded-[4px]` or `rounded-md`); 6px (`rounded-md`) for buttons, inputs, panels, and menus. Nothing larger.
- Breakpoints in use: base (mobile), `sm` 640, `md` 768 (desktop nav links appear, hamburger hides), `lg` 1024 (two-column layouts, 12-column team rows).
- Shadows: none; separation comes from hairlines and the wash band.

### 6.4 Shared classes (`src/index.css`, `@layer components`)

- `.container-content`, `.kicker`
- `.btn-primary`, `.btn-secondary`: inline-flex, `gap-2`, `rounded-md`, `px-5 py-3`, `text-sm font-semibold`, 150ms transitions, `active:scale-[0.98]`, focus ring, disabled opacity.
- `.field-label`, `.field-input`: used by the contact and volunteer forms.
- `.status-tag`, `.status-done`, `.status-open`
- `.prose-pdd`: all article Markdown styling, including `figure`, `figcaption`, and `img`.
- `.grain`: fixed full-screen SVG noise at 4% opacity, `z-30`, `pointer-events-none`, `aria-hidden`. It adds paper texture without touching content.
- Bird animation classes: `.pdd-perched`, `.pdd-land-flare`, `.pdd-idle-tilt`, `.pdd-idle-flick`, `.pdd-idle-ruffle` (4s breathing loop plus one-shot flourishes).

### 6.5 Theme, motion, accessibility

- Theme: light by default. The toggle lives in `Navbar` (desktop beside the links, mobile beside the menu button) and calls `useTheme`, which saves `pdd:theme` ("light" or "dark") in localStorage. An inline script in `index.html` applies the saved class before first paint so the wrong theme never flashes. The OS/browser dark preference is ignored until the visitor toggles. `ThemeToggle` has an `aria-label`, `aria-pressed`, and a title.
- Motion: `Reveal` uses `useInView` (IntersectionObserver, one-shot, threshold 0.12, rootMargin -40px) and switches between `translate-y-2 opacity-0` and `translate-y-0 opacity-100` with a 300ms ease-out transition. An optional `delay` prop staggers siblings (the contact section uses 0 and 80ms). Buttons press to 0.98 scale, small icon buttons to 0.95.
- Reduced motion: a global media query drops animation and transition durations to 0.001ms, disables bird animations, and sets `scroll-behavior: auto`.
- Accessibility: 2px `focus-visible` outline using `--c-focus` with 2px offset; skip link in `Layout`; `aria-label="Main"` on the nav; `aria-expanded` and `aria-controls` on the mobile menu button; `aria-pressed` on the baby-photo toggle; decorative icons `aria-hidden`; real descriptive `alt` text on every photo; empty `alt` on the logo image that sits beside the wordmark; a visually hidden `caption` on the hardware table; status shown as text, not color alone; one `h1` per page, sections use `h2`/`h3`.
- BirdPets (`src/components/BirdPets/`): perched SVG birds on the hero h1, positioned from measured headline boxes (`useLayoutMetrics.js`), with personalities (wanderer, hummer, glider) and idle flourishes. Props: `count` (1-8, default 2; small screens clamp to 2), `containerRef`, `landmarkRef`, `className`. Home reads `?birds=N` (clamped, logs a warning on bad input) and `?birds-seed=N` (repeatable runs). Debug hitboxes: `/?birds-debug-pads`. Reduced motion turns the animation off.

### 6.6 Responsive behavior (as verified)

- Navbar: logo and wordmark on the left; links, theme toggle, and Volunteer button on the right from `md` up. Below `md`: theme toggle and hamburger; the menu opens a bordered panel with large display-font links and a full-width Volunteer button; it closes on route change.
- Home: hero becomes one column below `lg`; stats are 2 columns on mobile and 4 from `sm`; the photo roll is one column on mobile and a 12-column grid from `sm`; ledger cards go 1 -> 2 -> 4 columns.
- Hardware table: scrolls horizontally inside its wrapper below 640px; the page itself never scrolls sideways.
- No page scrolls sideways at 320, 375, 390, 768, 1024, or 1440 px (checked during the redesign pass).
