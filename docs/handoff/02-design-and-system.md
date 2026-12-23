# Chapter 2 - Design direction and design system

Part of [HANDOFF.md](../../HANDOFF.md). Section numbers match the full handoff outline.

## 5. Design direction: "Clean Workshop"

The site is an intentional student workshop, closer to iFixit meets a crisp field notebook than to an AI editorial brochure or a corporate charity template. The December 23, 2026 review replaced the warm "bench log" skin (beige newsprint, hairline rules, mono kickers) with one cool slate-to-teal family in both themes, real brand teal on buttons and stats, framed "printed bench photo" images, and the frosted-glass expandable leader cards restored on About.

The decisions live in `docs/superpowers/specs/2026-12-23-clean-workshop-review.md`; the task breakdown and checks are in `docs/superpowers/plans/2026-12-23-clean-workshop-redesign.md`.

Ten rules that keep it consistent:

1. **Evidence over adjectives.** Show counts, dates, photos, and captions. Do not write "making a difference"; show 400 items, the OSes in testing, and real photos with factual captions.
2. **One cool slate-to-teal family in both themes.** Light is a barely cool off-white (`#F7FBFA`) with white cards and a soft mint band (`#EBF5F4`); dark keeps the deep slate-charcoal base (`#0D1B20`) with elevated slate cards (`#14272E`). Brand teals (`#1A5C75`, `#278693`, `#46C0A9`, `#A3E8DE`) carry CTAs, stats, borders, and accents in both modes. Do not mix warm beige back in.
3. **Framed photos, not floating rectangles.** Every photo sits in the `.photo-frame` system: 14px radius, 8-10px surface padding, 1.5px pale-teal border, hard offset teal shadow (`6px 6px 0`), caption inside the frame bottom strip. Markdown figures use the same frame through `.prose-pdd figure`.
4. **Type does the hierarchy.** Bricolage Grotesque extrabold for the h1 (tight tracking), bold for section h2, Instrument Sans for body, IBM Plex Mono for data, dates, and values. No tiny uppercase or mono "kicker" eyebrow labels on page headers, and no "The ledger"-style corporate section names. Use accent bars (`.accent-bar`, `#1A5C75` to `#46C0A9`) as the small brand mark above headings.
5. **Words are plain and human.** Short declarative sentences, concrete nouns, active voice, real numbers. No hype, no exclamation marks, no emoji, no "Oops". Statuses use the team's words: "Collected", "In progress", "First batch". Research memos, market-band essays, and internal trivia (like the charger code note) stay off public pages; methodology goes in a single "How we estimated these values" `<details>` accordion.
6. **Cards exist where they help, with crisp pale-teal borders.** Cards use `rounded-[14px]` to `rounded-[18px]`, `border-[1.5px] border-line bg-surface`. The `line` token is the actual border color (`#CBE4E0` light / `#264550` dark); do not use `border-line/15` style alpha borders. Stat cards use `.stat-card` (tinted glass: `bg-surface/90 backdrop-blur-md`).
7. **Light and dark are equal.** Every surface reads through semantic tokens. Never hard-code colors in components except the fixed footer dark value, hero wash, frame shadow, and accent/selection values in `index.css`.
8. **Restrained, tactile motion.** 150ms hover color shifts, `active:scale-[0.97]` press feedback, 200ms card lift, 200ms gallery tilt straighten, 220ms glass dialog enter. Reduced motion stops animations, transitions, and tilts.
9. **Two signature touches.** The `BirdPets` birds perched on the Home h1 (from the project's bird logo) and the liquid-glass leader `<dialog>` on About with the "Show baby photo" toggle inside it. Keep both subtle and working; do not add more mascots.
10. **Real photos, real facts.** No stock photos, no AI-generated images, no invented numbers, quotes, specs, events, or partner names.

**Ban list** (things that make the site look generic or AI-made or that the review cut; do not add them):

- warm beige newsprint bands, hairline-divided stacked lists, tiny monospace eyebrow labels / kickers
- "The ledger", "About you", "Your help", and other template section names
- internal research memos, market-band walls, warehouse sticker trivia on public pages
- pill "eyebrow" badges on headers; quote icons; decorative 01/02 numbering; icons in colored circles; uppercase-tracked labels everywhere
- generic blur drop shadows on cards (the only shadows are the photo-frame hard offset shadows and the glass dialog's soft shadow); `rounded-3xl` containers
- generic three-card feature rows (the Donate options are three tactile cards on purpose; do not copy that pattern to marketing sections)
- emoji; lorem ipsum; invented facts; exclamation marks; "Oops"; dead links

**When adding a section:** pick an existing pattern first. Main sections use `border-t border-line py-16 sm:py-20` or `border-y border-line bg-wash py-16 sm:py-20`, inside `.container-content`, with an h2 at `text-3xl sm:text-4xl` and a short lead in `text-muted max-w-xl`. Lead with the photo or the data when that is the point. Keep text measure at `max-w-xl`, `max-w-2xl`, or `max-w-[62ch]`. Use existing tokens and classes; do not add fonts, colors, or radii. Check the result at 390 and 1440 px in both themes.

## 6. Design system

### 6.1 Fonts

Loaded in `index.html` from Google Fonts (with preconnect to `fonts.googleapis.com` and `fonts.gstatic.com`):

- **Bricolage Grotesque** (display, weights 400-800, optical size 12-96) -> Tailwind `font-display`. Headings use it automatically through the base layer.
- **Instrument Sans** (body, 400/500/600/700 plus italic 400) -> `font-sans`, set on `body`.
- **IBM Plex Mono** (data, 400/500/600) -> `font-mono`.

Type scale (copy these classes):

- Page header: accent bar (`h-1.5 w-14` or `w-16`, `.accent-bar`, `rounded-full`), then h1 `text-4xl font-extrabold leading-[0.98] tracking-[-0.03em] sm:text-6xl`. Home hero h1: `font-display text-[clamp(2.6rem,6.4vw,4.75rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-heading`.
- Section h2: `font-display text-3xl font-bold leading-[1.05] tracking-tight sm:text-4xl`.
- Sub-heading h3: `text-xl font-bold leading-snug tracking-tight` (route cards use `font-display text-lg`).
- Lead paragraph: `text-lg leading-relaxed text-ink sm:text-xl`.
- Body: `text-base leading-relaxed text-muted sm:text-[17px]` (intros often use `sm:text-lg`).
- Small note: `text-sm leading-relaxed text-muted`.
- Data / dates: `font-mono text-xs text-muted sm:text-[13px]`.
- Photo captions (inside `.photo-frame`): `px-1.5 pb-1 pt-2.5 text-[13px] leading-snug text-ink`.
- Article body (`.prose-pdd`): 1.0625rem / 1.75, `sm:text-lg`; h2 `mt-12 mb-3` 2xl/3xl; h3 `mt-9 mb-2` xl/2xl; p `my-5`; links `text-brand-slate dark:text-brand-cyan` underline; `ul` with 6px round teal markers (`#278693` light, `#46C0A9` dark); blockquote with a left teal rule; `figure` `my-9` with the photo-frame treatment; figcaption inside the frame at 13px ink.

### 6.2 Color tokens

Defined as RGB triplets in `src/index.css` and exposed in `tailwind.config.js`, so Tailwind opacity modifiers still work where they make sense (for example `bg-canvas/85` on the sticky nav). A single `.dark` class on `<html>` swaps the theme.

| Token | Classes | Light (RGB / hex) | Dark (RGB / hex) |
| --- | --- | --- | --- |
| canvas | `bg-canvas` | 247 251 250 / #F7FBFA | 13 27 32 / #0D1B20 |
| wash | `bg-wash` | 235 245 244 / #EBF5F4 | 20 39 46 / #14272E |
| surface | `bg-surface` | 255 255 255 / #FFFFFF | 20 39 46 / #14272E |
| raised | `bg-raised` | 255 255 255 / #FFFFFF | 24 47 55 / #182F37 |
| ink | `text-ink` | 45 69 80 / #2D4550 | 183 205 210 / #B7CDD2 |
| muted | `text-muted` | 79 107 118 / #4F6B76 | 143 171 179 / #8FABB3 |
| heading | `text-heading` | 26 92 117 / #1A5C75 | 242 250 250 / #F2FAFA |
| line | `border-line` | 203 228 224 / #CBE4E0 | 38 69 80 / #264550 |
| focus | `--c-focus` | 26 92 117 / #1A5C75 | 70 192 169 / #46C0A9 |
| frame shadow | `--c-frame-shadow` | 163 232 222 / #A3E8DE | 26 92 117 / #1A5C75 |

`line` is now the full border color, not an alpha base. Structural borders use `border-line` (1px or `border-[1.5px]`). Do not write `border-line/15`, `/20`, `/25`, or `/30` on borders, dividers, or input outlines: those alphas were retired with the old token. Low-alpha use of `line` is only for subtle fills such as `hover:bg-line/10` or `::selection`.

Fixed brand palette from the logo (`tailwind.config.js`):

- `brand.slate` #1A5C75, `brand.teal` #278693, `brand.cyan` #46C0A9, `brand.pale` #A3E8DE
- `teal`: 300 #A3E8DE, 400 #46C0A9, 500 #278693, 600 #1F6F7A, 700 #17565F
- `navy`: 50 #F0F8FA, 700 #226D87, 800 #1A5C75, 900 #134659, 950 #0C2D3A

Usage rules:

- Large stat numbers and values: `text-brand-teal dark:text-brand-cyan` (`.stat-value`, Numbers card values, decorative icons). Small accent text and links: `text-brand-slate dark:text-brand-cyan` (passes AA on white; `#278693` small text is about 4.3:1).
- Accent bars and marks: `.accent-bar` = `linear-gradient(90deg, #1A5C75 0%, #46C0A9 100%)`; `.stat-bar` = `bg-brand-pale dark:bg-brand-cyan/70`.
- `.btn-primary`: pill (`rounded-full`), `bg-brand-teal text-white`, hover `bg-brand-slate`; dark `bg-brand-cyan text-canvas`, hover `bg-brand-pale`. Note: white on `#278693` is about 4.27:1, slightly under AA 4.5:1 for 14px bold labels; the brief pins `#278693`, so keep it unless the team approves `#1F6F7A` for stricter contrast.
- `.btn-secondary`: pill, `border-[1.5px] border-line bg-surface text-heading`; hover `border-brand-teal text-brand-slate` (dark `border-brand-cyan text-brand-cyan`).
- Footer: light `bg-brand-slate text-white` with `border-t border-brand-cyan/40`; dark `bg-[#0A161B] text-[#E6F3F3]`. Secondary text is `text-white/75` or `/80`; social icon buttons are round `border-white/20` with hover `bg-white/10`.
- Navbar: sticky `border-b border-line bg-canvas/85 backdrop-blur-md` (scrolled `bg-canvas/95`). Active link: `rounded-full bg-brand-pale/60 px-3 py-1.5 font-semibold text-brand-slate` (dark `bg-brand-cyan/15 text-brand-cyan`); inactive `font-medium text-ink/80 hover:bg-wash hover:text-heading`.
- Status tags: `.status-tag` is a rounded pill; `.status-done` = `bg-brand-slate text-white` (dark `bg-brand-cyan text-canvas`) for "Collected"; `.status-open` = outlined `border-line`, muted text for "In progress", "In testing", and "First batch". Only "Collected" gets `status-done`.
- `.role-pill`: `rounded-full bg-brand-pale/60 px-3 py-1 text-xs font-semibold text-brand-slate` (dark `bg-brand-cyan/15 text-brand-cyan`).
- `theme-color` meta: light #F7FBFA, dark #0D1B20. `useTheme.js` and the inline script in `index.html` must stay in sync.
- Hero wash: `.hero-wash` = `linear-gradient(180deg, #EBF5F4 0%, #F7FBFA 78%)` (dark `#14272E` to `#0D1B20`). The Home hero also has a pale panel behind the photo: `bg-brand-pale/45 dark:bg-brand-slate/50`.

### 6.3 Layout, spacing, radius

- Container: `.container-content` = `mx-auto w-full max-w-content px-5 sm:px-8` (max width 76rem = 1216px).
- Section rhythm: `py-16 sm:py-20` or `py-16 sm:py-24` for main sections; wash bands use `border-y border-line bg-wash`; plain sections use `border-t border-line`. Home hero uses `pb-14 pt-12 sm:pb-20 sm:pt-16 lg:pt-20`.
- Reading width: `max-w-3xl` (768px) for newsletter articles; `max-w-2xl`, `max-w-xl`, `max-w-[62ch]` for lead and body copy.
- Grids: two-column splits `gap-10 lg:grid-cols-[...] lg:gap-14/16`; photo grids `gap-5 sm:gap-6`; 3-column grids for the About gallery and leader cards (`sm:grid-cols-3`); Numbers inventory cards `gap-5 lg:grid-cols-3`; Donate cards `gap-5 sm:gap-6 lg:grid-cols-3`; action footer `md:grid-cols-2`.
- Radius: 14px (`.photo-frame`, `.stat-card`), 16px (most cards, forms, buttons inside cards), 18px (Home action cards), 24px (leader dialog), 12px/10px/8px for inner images, pills (`rounded-full`) for buttons, status tags, role pills, chips, and nav links, `rounded-xl` for inputs and option cards inside the accordion. `rounded-3xl` (24px) is only the dialog; do not go larger.
- Breakpoints in use: base (mobile), `sm` 640, `md` 768, `lg` 1024 (desktop nav links appear at `lg`; two-column layouts).
- Shadows: the photo-frame hard offset shadow (`6px 6px 0 rgb(var(--c-frame-shadow))`), the leader card hover shadow (`hover:shadow-[6px_6px_0_rgb(var(--c-frame-shadow))]`), and the glass dialog shadow. No generic blur shadows on cards.

### 6.4 Shared classes (`src/index.css`, `@layer components`)

- `.container-content`, `.hero-wash`, `.accent-bar`
- `.btn-primary`, `.btn-secondary`: inline-flex, `gap-2`, `rounded-full`, `px-5 py-3`, `text-sm font-semibold`, 150ms transitions, `active:scale-[0.97]`, focus ring, disabled opacity.
- `.field-label`, `.field-input`: plain labels and `rounded-xl border-[1.5px] border-line bg-canvas` inputs used by the contact and volunteer forms.
- `.status-tag`, `.status-done`, `.status-open`, `.role-pill`
- `.photo-frame`: `rounded-[14px] border-[1.5px] border-line bg-surface p-2 sm:p-2.5`; `box-shadow: 6px 6px 0 rgb(var(--c-frame-shadow))`; `img`/`video` are `w-full rounded-[8px] object-cover`; `figcaption` is `px-1.5 pb-1 pt-2.5 text-[13px] leading-snug text-ink`.
- `.stat-card` (`flex h-full flex-col items-start gap-2 rounded-[14px] border-[1.5px] border-line bg-surface/90 p-5 backdrop-blur-md sm:p-6`), `.stat-value` (`font-display text-4xl font-extrabold leading-none tracking-tight tabular-nums text-brand-teal dark:text-brand-cyan`), `.stat-bar` (`h-1 w-8 rounded-full bg-brand-pale dark:bg-brand-cyan/70`). Used through `StatGrid` (`items: [{ value, label, compact? }]`).
- `.tilt-l`, `.tilt-r`: -1deg / +1deg rotate with a 200ms transform transition, straighten on hover, none under 640px.
- `.leader-dialog`: the liquid-glass drawer. Light: `background: rgba(255,255,255,0.65)`, `border: 1px solid rgba(255,255,255,0.5)`, `backdrop-filter: blur(18px) saturate(160%)`, `border-radius: 24px`, soft teal-tinted shadow. Dark: `background: rgba(20,39,46,0.68)`, `border-color: rgba(255,255,255,0.24)`. `::backdrop` is a teal radial-gradient (light) or deep slate/teal gradient (dark) with a 3px blur so the glass reads. `[open]` runs `leader-in` (opacity + 10px lift + scale 0.97, 220ms `cubic-bezier(0.2,0,0,1)`). `prefers-reduced-transparency: reduce` swaps to `rgb(var(--c-surface))` with no blur; `prefers-contrast: more` uses the surface color and a heading-colored border.
- `.prose-pdd`: all article Markdown styling, including the framed `figure`, `figcaption`, and `img`.
- `.grain`: fixed full-screen SVG noise at 3.5% opacity, `z-30`, `pointer-events-none`, `aria-hidden`. It adds a light workshop texture without touching content.
- Bird animation classes: `.pdd-perched`, `.pdd-land-flare`, `.pdd-idle-tilt`, `.pdd-idle-flick`, `.pdd-idle-ruffle` (4s breathing loop plus one-shot flourishes).
- `.kicker` was deleted in the clean workshop pass. Do not reintroduce mono eyebrow labels.

### 6.5 Theme, motion, accessibility

- Theme: light by default. The toggle lives in `Navbar` (desktop beside the links, mobile beside the menu button) and calls `useTheme`, which saves `pdd:theme` ("light" or "dark") in localStorage. An inline script in `index.html` applies the saved class before first paint so the wrong theme never flashes. The OS/browser dark preference is ignored until the visitor toggles. `ThemeToggle` has an `aria-label`, `aria-pressed`, and a title.
- Motion: `Reveal` uses `useInView` (IntersectionObserver, one-shot, threshold 0.12, rootMargin -40px) and switches between `translate-y-2 opacity-0` and `translate-y-0 opacity-100` with a 300ms ease-out transition (still used on the Newsletter page; Home, About, and Numbers do not use it for above-the-fold content). Buttons press to 0.97 scale, small icon buttons to 0.95. Cards lift 4px on hover (`hover:-translate-y-1`) and leader cards gain the hard offset shadow. The leader dialog opens with the 220ms `leader-in` animation. Gallery photos lean 1 degree and straighten on hover (200ms).
- Reduced motion: a global media query drops animation and transition durations to 0.001ms, disables bird animations, sets `scroll-behavior: auto`, and forces `.tilt-l`/`.tilt-r` to `transform: none`.
- Reduced transparency / contrast: `.leader-dialog` becomes opaque without backdrop blur under `prefers-reduced-transparency: reduce`, and uses the surface color with a heading-colored border under `prefers-contrast: more`.
- Accessibility: 2px `focus-visible` outline using `--c-focus` with 2px offset; skip link in `Layout`; `aria-label="Main"` on the nav; `aria-expanded` and `aria-controls` on the mobile menu button; leader cards are real buttons with `aria-haspopup="dialog"` and `aria-label="Read more about ..."`; the native `<dialog>` traps focus, closes on Esc, backdrop click, or the "Close bio" button, and returns focus to the card; `aria-pressed` on the baby-photo toggle; decorative icons `aria-hidden`; real descriptive `alt` text on every photo; empty `alt` on the logo image that sits beside the wordmark; status shown as text, not color alone; one `h1` per page, sections use `h2`/`h3`.
- BirdPets (`src/components/BirdPets/`): perched SVG birds on the hero h1, positioned from measured headline boxes (`useLayoutMetrics.js`), with personalities (wanderer, hummer, glider) and idle flourishes. Props: `count` (1-8, default 2; small screens clamp to 2), `containerRef`, `landmarkRef`, `className`. Home reads `?birds=N` (clamped, logs a warning on bad input) and `?birds-seed=N` (repeatable runs). Debug hitboxes: `/?birds-debug-pads`. Reduced motion turns the animation off.
- Volunteer role pills: each pill is a `<label>` wrapping a visually hidden `<input type="radio" name="interest_area" required>` with a `peer` class; the visible span uses `peer-focus-visible:ring-2`, selected state `bg-brand-teal text-white` (dark `bg-brand-cyan text-canvas`), and `active:scale-[0.97]`. The form is controlled (`interest` state) so the helper hint under the group updates.

### 6.6 Responsive behavior (as verified)

- Navbar: logo and wordmark on the left; links, theme toggle, and Volunteer button on the right from `lg` (1024 px) up. Below `lg`: theme toggle and hamburger; the menu opens a `border-t border-line bg-canvas` panel with large display-font links (active pill or hover wash) and a full-width Volunteer button; it closes on route change.
- Home: hero becomes one column below `lg`; stats are 2 columns on mobile and 4 from `sm`, all cards equal height with the value at the top; What We Do stacks below `lg`; newsletter cards are 1 column on mobile, 2 from `sm`; action cards stack below `md`.
- About: gallery is 3 columns from `sm` (tilts disabled below `sm`); video feature stacks below `lg`; leader grid is 3 columns from `sm` and 1 column on phones; the dialog is `w-[calc(100%-2rem)] max-w-3xl` with `max-h-[86dvh] overflow-y-auto` and a single column below `sm`; contributor and partner cards go 1 -> 2 columns from `sm`.
- Numbers: stat grid 2 -> 4 columns; inventory cards 1 -> 3 columns from `lg`; bench cards 1 -> 2 from `lg`; "Where it came from" batches + hand truck photo stack below `lg`; the value-method accordion is full width with internal `sm:grid-cols-2`.
- Donate: three cards stack on phones/tablets and sit side by side from `lg`; buttons are pinned to the bottom of equal-height cards; the contact section is 1 -> 2 columns from `lg`.
- Volunteer: photo + role pills column and form column stack below `lg`; the form's name/email, grade/school, and parent/availability pairs are 2 columns from `sm`.
- No page scrolls sideways at 390 or 1440 px in the clean workshop sweep (scrollWidth - innerWidth = -15, the scrollbar allowance). Earlier passes checked 320, 375, 390, 768, 1024, and 1440 px.
