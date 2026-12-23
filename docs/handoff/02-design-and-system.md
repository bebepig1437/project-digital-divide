# Chapter 2 - Design direction and design system

Part of [HANDOFF.md](../../HANDOFF.md). Section numbers match the full handoff outline.

## 5. Design direction: "Clean Workshop"

The site is an intentional student workshop, closer to iFixit meets a crisp field notebook than to an AI editorial brochure or a corporate charity template. The December 23, 2026 review replaced the warm "bench log" skin (beige newsprint, hairline rules, mono kickers) with the **Clean Workshop** layout: five-section Home, the Numbers page, the Donate page, framed photos with captions, and the frosted-glass expandable leader cards on About. The first build of that pass tinted surfaces, borders, and pills with mint-teal and read as clinical. The **neutral revision** ("90% neutral, 10% color", December 23, 2026) kept the layout and replaced the color choices: warm off-white paper, charcoal headings, hairline borders, soft photo frames, an open stat row, square-ish buttons, no accent dashes, and one bold navy block (the Home action footer, with the deeper navy footer below it). Brand teal `#4DB7A9` appears only in small hits.

The design line: **neutral paper + charcoal carries 90% of the page. `#2D556E` navy is the one bold color block (Home CTA + footer). `#4DB7A9` appears only as small accent hits** (link underlines, the "Collected" tag, small check icons, bullet dots, the active-nav underline, hero birds, and the dark-theme focus ring). Headlines are charcoal (light) or near-white (dark), never teal.

The original decisions live in `docs/superpowers/specs/2026-12-23-clean-workshop-review.md`; the task breakdown and checks are in `docs/superpowers/plans/2026-12-23-clean-workshop-redesign.md`. Those two files are the dated brief and were not rewritten for the neutral revision; this chapter and the other handoff chapters are the current reference.

Ten rules that keep it consistent:

1. **Evidence over adjectives.** Show counts, dates, photos, and captions. Do not write "making a difference"; show 400 items, the OSes in testing, and real photos with factual captions.
2. **Neutral paper + charcoal in both themes; color in small hits.** Light is a warm off-white (`#FAF9F6`) with pure light-gray bands (`#F4F4F5`), white cards (`#FFFFFF`), near-black charcoal headings (`#11181C`), and hairline borders (`#E4E4E7`). Dark returns to the deep slate base (`#0E1B1F`) with slightly lifted bands (`#132227`), cards (`#17282E`), near-white headings (`#F3F4F6`), and hairline borders (`#263940`). No mint-tinted surfaces, no tinted borders, no tinted headline text. The only large color block is the navy Home action footer (`#2D556E`) above the deeper navy footer (`#1F3F52`).
3. **Framed photos, not floating rectangles.** Every photo sits in the `.photo-frame` system: 10px radius, 8-10px white surface padding, a plain 1px `#E4E4E7` hairline (dark `#263940`), a soft neutral drop shadow, and a caption inside the frame bottom strip in muted 13px text. No colored frame border, no offset shadow. Markdown figures use the same frame through `.prose-pdd figure`.
4. **Type does the hierarchy.** Bricolage Grotesque extrabold for the h1 (tight tracking), bold for section h2, Instrument Sans for body, IBM Plex Mono for data, dates, and values. No tiny uppercase or mono "kicker" eyebrow labels, no gradient dashes or bars above headings, and no "The ledger"-style corporate section names. Headings start directly at the top of the page header.
5. **Words are plain and human.** Short declarative sentences, concrete nouns, active voice, real numbers. No hype, no exclamation marks, no emoji, no "Oops". Statuses use the team's words: "Collected", "In progress", "First batch". Research memos, market-band essays, and internal trivia (like the charger code note) stay off public pages; methodology goes in a single "How we estimated these values" `<details>` accordion.
6. **Cards exist where they help, with hairline borders.** Cards use `rounded-[10px]`, `border border-line bg-surface` (1px). The `line` token is the actual hairline color (`#E4E4E7` light / `#263940` dark); do not use `border-line/15` style alpha borders. The stat bar is an open row, not cards: `.stat-card` and its classes were removed.
7. **Light and dark are equal.** Every surface reads through semantic tokens. Never hard-code colors in components except the fixed navy action block and footer values, the About video scrim (`bg-[#0E1B1F]/25`), the white/translucent overrides on buttons inside the navy block, the neutral photo-frame shadow, and the dialog/selection/bullet values in `index.css`.
8. **Restrained, tactile motion.** 150ms hover color shifts, `active:scale-[0.97]` press feedback, 200ms card lift, 200ms gallery tilt straighten, 220ms glass dialog enter. Reduced motion stops animations, transitions, and tilts.
9. **Two signature touches.** The `BirdPets` birds perched on the Home h1 (from the project's bird logo, in `text-brand-accent`) and the liquid-glass leader `<dialog>` on About with the "Show baby photo" toggle inside it. Keep both subtle and working; do not add more mascots.
10. **Real photos, real facts.** No stock photos, no AI-generated images, no invented numbers, quotes, specs, events, or partner names.

**Ban list** (things that make the site look generic or AI-made, or that the reviews cut; do not add them):

- teal- or mint-tinted page surfaces and bands; tinted borders around photos or cards; tinted headlines; mint pills around nav links, chips, tags, or buttons
- accent dashes/bars or gradient kickers above headings; hero gradient wash bands
- pill buttons or pill nav links; boxed stat cards (the stats stay an open row with hairline dividers)
- thick or colored photo-frame borders and hard offset shadows (the frame is a 1px hairline plus a soft neutral shadow)
- warm beige newsprint bands, hairline-divided stacked lists, tiny monospace eyebrow labels / kickers
- "The ledger", "About you", "Your help", and other template section names
- internal research memos, market-band walls, warehouse sticker trivia on public pages
- pill "eyebrow" badges on headers; quote icons; decorative 01/02 numbering; icons in colored circles; uppercase-tracked labels everywhere
- generic blur drop shadows on cards (the only shadows are the photo-frame soft shadow, the leader card's `hover:shadow-md`, and the glass dialog's soft shadow); `rounded-3xl` containers
- generic three-card feature rows (the Donate options are three cards on purpose; do not copy that pattern to marketing sections)
- emoji; lorem ipsum; invented facts; exclamation marks; "Oops"; dead links

**When adding a section:** pick an existing pattern first. Main sections use `border-t border-line py-16 sm:py-20` or `border-y border-line bg-wash py-16 sm:py-20`, inside `.container-content`, with an h2 at `text-3xl sm:text-4xl` and a short lead in `text-muted max-w-xl`. Lead with the photo or the data when that is the point. Keep text measure at `max-w-xl`, `max-w-2xl`, or `max-w-[62ch]`. Use existing tokens and classes; do not add fonts, colors, or radii. Check the result at 390 and 1440 px in both themes.

## 6. Design system

### 6.1 Fonts

Loaded in `index.html` from Google Fonts (with preconnect to `fonts.googleapis.com` and `fonts.gstatic.com`):

- **Bricolage Grotesque** (display, weights 400-800, optical size 12-96) -> Tailwind `font-display`. Headings use it automatically through the base layer.
- **Instrument Sans** (body, 400/500/600/700 plus italic 400) -> `font-sans`, set on `body`.
- **IBM Plex Mono** (data, 400/500/600) -> `font-mono`.

Type scale (copy these classes):

- Page header: h1 directly at the top, `text-4xl font-extrabold leading-[0.98] tracking-[-0.03em] sm:text-6xl`. No accent bar above it. Home hero h1: `font-display text-[clamp(2.6rem,6.4vw,4.75rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-heading`.
- Section h2: `font-display text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl`.
- Sub-heading h3: `text-xl font-bold leading-snug tracking-tight` (route cards use `font-display text-lg`).
- Lead paragraph: `text-lg leading-relaxed text-ink sm:text-xl`.
- Body: `text-base leading-relaxed text-muted sm:text-[17px]` (intros often use `sm:text-lg`).
- Small note: `text-sm leading-relaxed text-muted`.
- Data / dates: `font-mono text-xs text-muted sm:text-[13px]`.
- Photo captions (inside `.photo-frame`): `px-1.5 pb-1 pt-2.5 text-[13px] leading-snug text-muted`.
- Article body (`.prose-pdd`): 1.0625rem / 1.75, `sm:text-lg`; h2 `mt-12 mb-3` 2xl/3xl; h3 `mt-9 mb-2` xl/2xl; p `my-5`; links use `.link-accent` (charcoal heading text, 2px accent underline); `ul` with 6px round `#4DB7A9` markers in both themes; blockquote with a left `border-brand-accent` rule; `figure` `my-9` with the photo-frame treatment (10px radius, hairline, soft neutral shadow); figcaption inside the frame at 13px muted.

### 6.2 Color tokens

Defined as RGB triplets in `src/index.css` and exposed in `tailwind.config.js`, so Tailwind opacity modifiers still work where they make sense (for example `bg-canvas/85` on the sticky nav). A single `.dark` class on `<html>` swaps the theme.

| Token | Classes | Light (RGB / hex) | Dark (RGB / hex) |
| --- | --- | --- | --- |
| canvas | `bg-canvas` | 250 249 246 / #FAF9F6 | 14 27 31 / #0E1B1F |
| wash | `bg-wash` | 244 244 245 / #F4F4F5 | 19 34 39 / #132227 |
| surface | `bg-surface` | 255 255 255 / #FFFFFF | 23 40 46 / #17282E |
| raised | `bg-raised` | 255 255 255 / #FFFFFF | 28 48 56 / #1C3038 |
| ink | `text-ink` | 75 85 99 / #4B5563 | 159 177 184 / #9FB1B8 |
| muted | `text-muted` | 101 110 122 / #656E7A | 128 150 158 / #80969E |
| heading | `text-heading` | 17 24 28 / #11181C | 243 244 246 / #F3F4F6 |
| line | `border-line` | 228 228 231 / #E4E4E7 | 38 57 64 / #263940 |
| focus | `--c-focus` | 45 85 110 / #2D556E | 77 183 169 / #4DB7A9 |

`line` is a hairline border color, not an alpha base. Structural borders use `border-line` at 1px (`border`). Do not write `border-line/15`, `/20`, `/25`, or `/30` on borders, dividers, or input outlines. Low-alpha use of `line` is only for subtle fills such as `hover:bg-line/10`; `::selection` uses `rgb(77 183 169 / 0.32)`, and `.grain` sits at `0.03` opacity. `--c-frame-shadow`, `.hero-wash`, `.accent-bar`, `.stat-card`, `.stat-value`, and `.stat-bar` were removed in the neutral revision.

Fixed brand palette from the logo (`tailwind.config.js`):

- `brand.navy` #2D556E, `brand.navyDeep` #1F3F52 (bird-logo dark blue), `brand.accent` #4DB7A9, `brand.accentSoft` #67C9BD
- Legacy keys stay defined for safety but are no longer used by components: `brand.slate` #1A5C75, `brand.teal` #278693, `brand.cyan` #46C0A9, `brand.pale` #A3E8DE
- `teal` scale: 300 #A3E8DE, 400 #46C0A9, 500 #278693, 600 #1F6F7A, 700 #17565F
- `navy` scale: 50 #F0F8FA, 700 #226D87, 800 #1A5C75, 900 #134659, 950 #0C2D3A

Usage rules:

- Headlines and large numbers: `text-heading` (charcoal `#11181C` in light, near-white `#F3F4F6` in dark). Never teal.
- Links: `.link-accent` everywhere (inline and standalone). It applies `font-medium text-heading underline decoration-brand-accent decoration-2 underline-offset-4 transition-colors hover:decoration-brand-navy dark:hover:decoration-brand-accentSoft`. Email links add `[overflow-wrap:anywhere]` (Donate card 3, Donate contact block, ContactForm "Prefer email", Volunteer "Other ways to help") so `/donate` and `/volunteer` do not overflow at 320px. Standalone links add `font-semibold`.
- Small accent hits (`#4DB7A9`): link underlines, the "Collected" tag, the small check icons in Numbers, the post-title hover color (navy in light, accent in dark), bullet dots, the blockquote rule, the active-nav underline, the `BirdPets` birds (`text-brand-accent`), and the dark-theme focus ring. Do not use `#4DB7A9` for small body text on light surfaces (about 2.4:1 on `#FAF9F6`).
- `.btn-primary`: `rounded-lg` (8px), light `bg-brand-navy` (#2D556E) with white text, hover `bg-brand-navyDeep` (#1F3F52); dark `bg-brand-accent` (#4DB7A9) with `#0E1B1F` text, hover `bg-brand-accentSoft` (#67C9BD). Focus ring `brand-navy` with canvas offset (dark `brand-accent`). Contrast is about 7.9:1 in light and 7.2:1 in dark, so the earlier `#278693` 4.27:1 caveat no longer applies.
- `.btn-secondary`: `rounded-lg`, `border border-line bg-surface text-heading`; hover `border-heading/25 bg-wash` (dark hover `border-heading/30`); focus ring `brand-navy` (dark `brand-accent`).
- Footer: light `bg-brand-navyDeep` (#1F3F52) with white text, no top border (it sits directly under the navy Home action block and is a slightly deeper navy so the two separate). Dark `bg-[#0B171B] text-[#E7ECEE]` with `border-t border-line`. Secondary text is `text-white/75` or `/80`; social icon buttons are `rounded-lg border-white/25` with hover `bg-white/10`; bottom divider `border-white/15`.
- Navbar: sticky `border-b border-line bg-canvas/85 backdrop-blur-md` (scrolled `bg-canvas/95`). Active link: plain semibold heading text with a 2px accent underline (`font-semibold text-heading underline decoration-brand-accent decoration-2 underline-offset-[7px]` on desktop; `underline-offset-4` in the mobile menu), no background pill. Inactive: `font-medium text-ink hover:text-heading`. The mobile menu button is `rounded-lg`; `ThemeToggle` hover is `hover:bg-wash`.
- Status tags: `.status-tag` is `rounded-md`; `.status-done` = `bg-brand-accent` (#4DB7A9) with `#0E1B1F` text in both themes, used only for "Collected"; `.status-open` = outlined `border-line`, muted text for "In progress", "In testing", and "First batch".
- `.role-pill`: `rounded-md border border-line bg-wash text-ink` (neutral chip, 12px semibold; no teal tint). Used for team focus labels, contributor roles, and the Volunteer "Where you can help" labels.
- `theme-color` meta: light `#FAF9F6`, dark `#0E1B1F`. `useTheme.js` and the inline script in `index.html` must stay in sync.
- Page headers are plain canvas: no `.hero-wash`, no `.accent-bar`, h1 at the top. Newsletter, Donate, and Volunteer headers keep `border-b border-line`; Home, About, Numbers, and Curriculum headers have no border.
- The Home action footer is the one bold dark block: `bg-brand-navy` (#2D556E) full width with white headings, `text-white/80` body, and two translucent cards (`rounded-[10px] border border-white/15 bg-white/[0.06]`). The primary button is overridden to white background with navy text; the secondary is an outlined white button; both use `focus-visible:ring-brand-accent focus-visible:ring-offset-brand-navy`. In dark mode the block stays navy `#2D556E` against canvas `#0E1B1F`.

### 6.3 Layout, spacing, radius

- Container: `.container-content` = `mx-auto w-full max-w-content px-5 sm:px-8` (max width 76rem = 1216px).
- Section rhythm: `py-16 sm:py-20` or `py-16 sm:py-24` for main sections; wash bands use `border-y border-line bg-wash`; plain sections use `border-t border-line`. Home hero uses `pb-14 pt-12 sm:pb-20 sm:pt-16 lg:pt-20`.
- Reading width: `max-w-3xl` (768px) for newsletter articles; `max-w-2xl`, `max-w-xl`, `max-w-[62ch]` for lead and body copy.
- Grids: two-column splits `gap-10 lg:grid-cols-[...] lg:gap-14/16`; photo grids `gap-5 sm:gap-6`; 3-column grids for the About gallery and leader cards (`sm:grid-cols-3`); Numbers inventory cards `gap-5 lg:grid-cols-3`; Donate cards `gap-5 sm:gap-6 lg:grid-cols-3`; action footer `md:grid-cols-2`.
- Radius: 10px for cards, photo frames, the methodology `<details>`, and post cards; 8px (`rounded-lg`) for buttons, inputs, Volunteer radio options, the mobile menu button, and the dialog close button; 6px for inner images, thumbnails, avatar tiles, and the video overlay; 4px (`rounded-md`) for chips, status tags, role labels, the OS rows, and the small value boxes inside the accordion; 20px for the leader dialog; play button and avatars stay circular. Buttons are not pills.
- Breakpoints in use: base (mobile), `sm` 640, `md` 768, `lg` 1024 (desktop nav links appear at `lg`; two-column layouts).
- Shadows: the photo-frame soft neutral shadow (`0 1px 2px rgb(17 24 28 / 0.05), 0 10px 24px -16px rgb(17 24 28 / 0.28)`; dark `0 1px 2px rgb(0 0 0 / 0.35), 0 12px 26px -16px rgb(0 0 0 / 0.65)`), the leader card hover `hover:shadow-md`, and the glass dialog's soft shadow. No other shadows.

### 6.4 Shared classes (`src/index.css`, `@layer components`)

- `.container-content`
- `.btn-primary`, `.btn-secondary`: inline-flex, `gap-2`, `rounded-lg`, `px-5 py-3`, `text-sm font-semibold`, 150ms transitions, `active:scale-[0.97]`, focus ring, disabled opacity. Colors as in 6.2.
- `.link-accent`: the shared text-link treatment (charcoal heading text, 2px accent underline, navy hover decoration in light, soft accent in dark).
- `.field-label`, `.field-input`: plain labels and `rounded-lg border border-line bg-canvas` inputs; focus `border-brand-navy ring-2 ring-brand-navy/20` (dark `border-brand-accent ring-brand-accent/25`).
- `.status-tag`, `.status-done`, `.status-open`, `.role-pill` (see 6.2).
- `.logo-mark`: partner and batch logos (About "Districts & sponsors", Numbers "Where it came from"). Light: `h-9 w-auto max-w-[8rem] object-contain object-left`, transparent. Dark (`.dark .logo-mark`): `h-8 rounded-md bg-white p-1` with `box-sizing: content-box` (a 40px white plate that fits the `h-10` logo row) so dark-navy logos such as Klein ISD stay readable. Logos take intrinsic `width`/`height` from `logoWidth`/`logoHeight` in `partners` and `batches`, so the plate holds its full 40x40 / 51x40 size before the lazy image loads (no white sliver, no layout shift).
- `.photo-frame`: `rounded-[10px] border border-line bg-surface p-2 sm:p-2.5`; soft neutral shadow (see 6.3); `img`/`video` are `w-full rounded-[6px] object-cover`; `figcaption` is `px-1.5 pb-1 pt-2.5 text-[13px] leading-snug text-muted`.
- `.tilt-l`, `.tilt-r`: -1deg / +1deg rotate with a 200ms transform transition, straighten on hover, none under 640px.
- `.leader-dialog`: the liquid-glass drawer. Light: `background: rgba(255,255,255,0.68)`, `border: 1px solid rgba(255,255,255,0.55)`, `backdrop-filter: blur(18px) saturate(160%)`, `border-radius: 20px`, soft neutral shadow (`0 30px 70px -24px rgb(17 24 28 / 0.45)`). Dark: `background: rgba(23,40,46,0.72)`, `border-color: rgba(255,255,255,0.18)`, black-based shadow. `::backdrop` is a `#4DB7A9` and `#2D556E` radial-gradient over dark slate with a 3px blur so the glass reads (light and dark variants). `[open]` runs `leader-in` (opacity + 10px lift + scale 0.97, 220ms `cubic-bezier(0.2,0,0,1)`). `prefers-reduced-transparency: reduce` swaps to `rgb(var(--c-surface))` with no blur; `prefers-contrast: more` uses the surface color and a heading-colored border.
- `.prose-pdd`: all article Markdown styling, including the framed `figure`, `figcaption`, and `img` (same neutral frame), `.link-accent`-style links, `#4DB7A9` bullets, and the accent blockquote rule.
- `.stat-*` classes do not exist: `StatGrid` renders a plain `<ul>` open row with `sm:divide-x sm:divide-line`, items `sm:px-6 sm:first:pl-0 sm:last:pr-0`, value `font-display font-extrabold leading-none tracking-tight tabular-nums text-heading` (compact `text-2xl sm:text-3xl leading-tight`, normal `text-4xl`), label `mt-2 text-sm leading-snug text-muted`. Both value variants carry `min-h-[2.25rem] sm:min-h-[2.375rem]` so labels under a compact value (`In progress`) sit on the same line as the neighbor column.
- `.grain`: fixed full-screen SVG noise at 3% opacity, `z-30`, `pointer-events-none`, `aria-hidden`. It adds a light paper texture without touching content.
- Bird animation classes: `.pdd-perched`, `.pdd-land-flare`, `.pdd-idle-tilt`, `.pdd-idle-flick`, `.pdd-idle-ruffle` (4s breathing loop plus one-shot flourishes).
- `.kicker`, `.hero-wash`, `.accent-bar`, `.stat-card`, `.stat-value`, and `.stat-bar` were deleted. Do not reintroduce mono eyebrow labels, wash bands, accent dashes, or boxed stat cards.

### 6.5 Theme, motion, accessibility

- Theme: light by default. The toggle lives in `Navbar` (desktop beside the links, mobile beside the menu button) and calls `useTheme`, which saves `pdd:theme` ("light" or "dark") in localStorage. An inline script in `index.html` applies the saved class before first paint so the wrong theme never flashes. The OS/browser dark preference is ignored until the visitor toggles. `ThemeToggle` has an `aria-label`, `aria-pressed`, and a title. `theme-color` is `#FAF9F6` in light and `#0E1B1F` in dark, in the meta tag, the pre-paint script, and `useTheme.js`.
- Motion: `Reveal` uses `useInView` (IntersectionObserver, one-shot, threshold 0.12, rootMargin -40px) and switches between `translate-y-2 opacity-0` and `translate-y-0 opacity-100` with a 300ms ease-out transition (used on the Newsletter page; Home, About, and Numbers do not use it for above-the-fold content). Buttons press to 0.97 scale, small icon buttons to 0.95. Cards lift 4px on hover (`hover:-translate-y-1`); leader cards gain `hover:shadow-md`. The leader dialog opens with the 220ms `leader-in` animation. Gallery photos lean 1 degree and straighten on hover (200ms).
- Reduced motion: a global media query drops animation and transition durations to 0.001ms, disables bird animations, sets `scroll-behavior: auto`, and forces `.tilt-l`/`.tilt-r` to `transform: none`.
- Reduced transparency / contrast: `.leader-dialog` becomes opaque without backdrop blur under `prefers-reduced-transparency: reduce`, and uses the surface color with a heading-colored border under `prefers-contrast: more`.
- Accessibility: 2px `focus-visible` outline using `--c-focus` with 2px offset; skip link in `Layout`; `aria-label="Main"` on the nav; `aria-expanded` and `aria-controls` on the mobile menu button; leader cards are real buttons with `aria-haspopup="dialog"` and `aria-label="Read more about ..."`; the native `<dialog>` traps focus, closes on Esc, backdrop click, or the "Close bio" button, and returns focus to the card; `aria-pressed` on the baby-photo toggle; decorative icons `aria-hidden`; real descriptive `alt` text on every photo; empty `alt` on the logo image that sits beside the wordmark; status shown as text, not color alone; one `h1` per page, sections use `h2`/`h3`.
- BirdPets (`src/components/BirdPets/`): perched SVG birds on the hero h1, positioned from measured headline boxes (`useLayoutMetrics.js`), with personalities (wanderer, hummer, glider) and idle flourishes. Props: `count` (1-8, default 2; small screens clamp to 2), `containerRef`, `landmarkRef`, `className`. Home reads `?birds=N` (clamped, logs a warning on bad input) and `?birds-seed=N` (repeatable runs). Debug hitboxes: `/?birds-debug-pads`. Reduced motion turns the animation off. The birds use `text-brand-accent`.
- Volunteer role radios: each option is a `<label>` wrapping a visually hidden `<input type="radio" name="interest_area" required>` with a `peer` class; the visible span is `rounded-lg border px-4 py-2 text-sm font-semibold`, focus-visible ring `brand-navy` (dark `brand-accent`), selected `border-brand-navy bg-brand-navy text-white` (dark `border-brand-accent bg-brand-accent text-[#0E1B1F]`), idle `border-line bg-canvas text-ink hover:border-heading/30 hover:text-heading`, and `active:scale-[0.97]`. The form is controlled (`interest` state) so the helper hint under the group updates.

### 6.6 Responsive behavior (as verified)

- Navbar: logo and wordmark on the left; links, theme toggle, and Volunteer button on the right from `lg` (1024 px) up. Below `lg`: theme toggle and hamburger; the menu opens a `border-t border-line bg-canvas` panel with large display-font links (active link gets the accent underline, inactive links hover to heading color) and a full-width Volunteer button; it closes on route change.
- Home: hero becomes one column below `lg`; stats are 2 columns on mobile and 4 from `sm`, all top-aligned, with hairline dividers between columns (on mobile, odd items get a left border and items 3-4 get a top border); What We Do stacks below `lg`; newsletter cards are 1 column on mobile, 2 from `sm`; action cards stack below `md` inside the navy block.
- About: gallery is 3 columns from `sm` (tilts disabled below `sm`); video feature stacks below `lg`; leader grid is 3 columns from `sm` and 1 column on phones; the dialog is `w-[calc(100%-2rem)] max-w-3xl` with `max-h-[86dvh] overflow-y-auto` and a single column below `sm`; contributor and partner cards go 1 -> 2 columns from `sm`.
- Numbers: stat grid 2 -> 4 columns; inventory cards 1 -> 3 columns from `lg`; bench cards 1 -> 2 from `lg`; "Where it came from" batches + hand truck photo stack below `lg`; the value-method accordion is full width with internal `sm:grid-cols-2`.
- Donate: three cards stack on phones/tablets and sit side by side from `lg`; buttons are pinned to the bottom of equal-height cards; the contact section is 1 -> 2 columns from `lg`.
- Volunteer: photo + role labels column and form column stack below `lg`; the form's name/email, grade/school, and parent/availability pairs are 2 columns from `sm`.
- No page scrolls sideways at 320, 390, or 1440 px in the neutral revision sweep (scrollWidth - innerWidth <= 0 at every width).
- 390 px review: light-mode About, Numbers, Donate, Newsletter, and both posts, plus Home in dark mode, have no sideways scroll and no clipped text. Home stats stay 2x2 (dark mode checked), and Numbers keeps the `In progress` label on the same line as `school districts`. On the light Newsletter page the earlier-post thumbnail is hidden below `sm` (`hidden sm:block`), so only the featured post shows a cover on phones and that thumbnail stays unloaded. The open light leader dialog is 343 px wide inside the 390 px viewport with a 726 px scroll body; the dark Home mobile menu is 349 px tall with 48 px links.
- Curriculum: hero (heading, lead, bench-art card, facts) stacks below `lg`; the facts grid is 2x2 on phones and 4 across from `sm`; week tabs are a horizontal scrolling row on phones (8 tabs, 2252 px wide in a 343 px tab row at 390 px) and a sticky 250 px left column from `lg` with the active panel on the right; the capstone section stacks below `lg`. After the neutral pass no page scrolls sideways at 1440 or 390 px in either theme (scrollWidth - innerWidth = -15; page height about 6600 px at 1440 and 11282 px at 390); the desktop header with the Curriculum link fit at 1024 px in the pre-pass check (max right edge 977 px).

### 6.7 Curriculum page additions (December 23, 2026; neutral palette pass on `d14f29e`; dark-mode code block fix on `7911eea`)

- Files: `src/pages/Curriculum.jsx`, `src/data/curriculum.js`, and `src/components/curriculum/*` (`Agenda`, `CodeBlock`, `CurriculumArt`, `PitchFrame`, `WeekDot`, `WeekExplorer`, `WeekPanel`, `curriculum.css`, `curriculum-art.css`).
- Classes in `curriculum.css`: `.curriculum-dots` (breadboard-hole dot texture), `.curriculum-wire` (dashed signal-path wire), `.week-tabs` (hidden scrollbar for the phone tab row), `.week-panel` (200ms enter fade and lift; none under reduced motion). `.curriculum-tape` was removed in the neutral pass. `curriculum-art.css` scopes the `.ca-*` fill and stroke classes: token fills (`surface`, `wash`, `canvas`, `line`, `heading`, `muted`), `.ca-fill-accent` / `.ca-stroke-accent` follow `--c-focus` (navy `#2D556E` light / accent `#4DB7A9` dark), `.ca-fill-soft` / `.ca-stroke-soft` use `line`, `.ca-fill-white` / `.ca-stroke-white` are gloss highlights, and small fixed classes keep the physical LED and resistor colors (`.ca-fill-red`, `.ca-stroke-red`, `.ca-fill-yellow`, `.ca-stroke-yellow`, `.ca-fill-green`, `.ca-stroke-brown`). These are the only hex values in the art; the JSX has none. Motion classes (`.ca-hero-led`, `.ca-target`, `.ca-beam`, `.ca-wave`, `.ca-glow`) stop under reduced motion. All art is inline SVG (`HeroBenchArt`, `WeekArt`, `MissionArt`, `SafetyIcon`); there are no photos on this page.
- Neutral tokens and shared classes: the header and hero sit on plain canvas (no `hero-wash`, no accent bar). The hero bench art, week art tile, and capstone art sit in `.photo-frame` figures (soft neutral shadow, `rounded-[10px]`, caption inside the frame) on a `bg-wash` inner mat with the neutral dot texture and `text-brand-navy dark:text-brand-accent` linework. Cards are `rounded-[10px] border border-line` (`bg-surface` on canvas/wash, `bg-wash` inside the week panel); the fact row, safety cards, track/extras/mission/V1 rule/instructor cards, week tablist, active tab, and panel follow the same hairline. Small buttons (week overview rows, previous/next week, code copy) use `rounded-lg`; the step numeral badge is `rounded-md`. Materials chips use `rounded-md border border-line px-2.5 py-0.5 text-xs font-medium` (`bg-surface` on the capstone wash band, `bg-wash` inside the week panel); mission concepts use `.role-pill`; minutes use `.status-tag status-open`; quick links use `.link-accent` with accent bullet dots. Active/selected numerals and key labels use `text-heading`. `brand-navy` (light) / `brand-accent` (dark, with `brand-accentSoft` for the second agenda tone) is limited to small accents: signal-path and week dots, the active week tab border, the `SignalNode` and `WeekDot` states, agenda bar segments and bullets, small Lightbulb/Wrench/Chevron icons, safety icon linework, the active capstone title hover, and art linework. `Agenda` tones are `bg-brand-navy dark:bg-brand-accent`, `bg-brand-accent dark:bg-brand-accentSoft`, `bg-heading/50`, and `bg-heading/25`. `PitchFrame` bracket highlights use neutral inline chips (`rounded-md border border-line bg-canvas text-heading`), and the V1 rule box has no left accent bar. `CodeBlock` is a neutral ink card: light mode is an inverted ink card (`rounded-[10px] border border-line bg-heading text-canvas`, header `border-canvas/15`, `rounded-lg` copy button with `focus-visible:ring-canvas`); dark mode keeps the dark card with `dark:bg-canvas dark:text-heading`, header `dark:border-heading/15`, label `dark:text-heading/65`, and copy button `dark:text-heading/85 dark:hover:bg-heading/10 dark:hover:text-heading dark:focus-visible:ring-heading` (fixed December 23, 2026, `7911eea`). The older brand keys (`brand-slate`, `brand-teal`, `brand-cyan`, `brand-pale`, still defined in `tailwind.config.js` and unused by components), 1.5px borders, pill chips, offset shadows, `.curriculum-tape`, `hero-wash`, `accent-bar`, and `--c-frame-shadow` are gone from the page.
