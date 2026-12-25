# Chapter 6 - Hack Club research: brand, design system, styling, and interactivity

Part of [HANDOFF.md](../../HANDOFF.md). Background research record, not a site rule.

**Recorded:** December 25, 2026. **Researched:** December 25, 2026, before the photo-led style refresh.

**Sources:** live [hackclub.com](https://hackclub.com/), [hackclub.com/brand](https://hackclub.com/brand), [design.hackclub.com](https://design.hackclub.com/) and its [tokens](https://design.hackclub.com/tokens), [github.com/hackclub/site](https://github.com/hackclub/site), [github.com/hackclub/design](https://github.com/hackclub/design), the [2025 annual report](https://user-cdn.hackclub-assets.com/019ff180-b929-7834-ad99-e263bcdd9a1d/2025%20Hack%20Club%20Annual%20Report.pdf), and local browser checks at 1440 px and mobile width (sticker drag, envelope hover, 404 game). The live screenshots are in `.freebuff/audit/hc-*.png` (16 files: `hc-home-*`, `hc-d-*`, `hc-404-*`); `.freebuff/` is gitignored and not part of the repo.

**How this relates to our site.** This is reference material. It does not override the Project Digital Divide brand system (chapter 2) or the December 24 design review (no frames, tilts, pills, banners, glass, or decorative clutter). Hack Club is our fiscal sponsor through HCB. The December 25 photo-led style refresh borrowed one idea from this research: serif display headings paired with a sans body (Newsreader for headings, Inter for everything else). The rest was not used: Hack Club's colors, Zarathustra and Phantom Sans fonts, red wash, stickers, polaroids, tilted cards, pills, waves, mascots, rainbow gradients, auto-scrolling rows, draggable toys, games, and multi-locale setup. Our photo zoom stays CSS-only and off under reduced motion, which matches their no-animation-library approach.

## Part A - Deep research notes

I read the source of [hackclub.com](https://hackclub.com/) and its public design system, then checked the live site at desktop size and mobile width. I also dragged a sticker, hovered the envelope, and opened the 404 game.

### 1. What Hack Club is

- A nonprofit network of teen makers, founded in 2014 by Zach Latta and Jonathan Leung. Legal name: The Hack Foundation, a 501(c)(3). HQ moved to Burlington, Vermont, in 2026.
- It is free for teens aged 13-18. The core loop is: **build something real, ship it, get help and rewards.**
- Programs: school clubs (1,000+), a large Slack community, hackathons, project programs where "you ship, we ship" prizes, HCB (fiscal sponsorship for teen teams), and paid gap-year roles for teens.
- Scale, per the [2025 annual report](https://user-cdn.hackclub-assets.com/019ff180-b929-7834-ad99-e263bcdd9a1d/2025%20Hack%20Club%20Annual%20Report.pdf): 100,000+ teens in 99+ countries, 22,394 teen projects shipped, 9,172 hackathon attendees, $2.2M in microgrants, and $110M moved through HCB. A [November 2026 news piece](https://www.sevendaysvt.com/news/at-hack-club-in-burlington-teens-make-cool-stuff-using-big-techs-money) reports 186,000 members and 3,500 weekly signups. 2026 goals: 50,000 projects and NASA as biggest partner.
- Culture: open source (500+ public repos), open finances, design system published publicly, and free stickers as a real reward. The website reflects this: it was designed by teen members and its code is public.

### 2. The styling

**The idea:** a loud, handmade teen scrapbook, kept usable by a strict system underneath. The homepage opens like a zine cover, then settles into a clean layout.

**Colors** ([brand page](https://hackclub.com/brand), [tokens](https://design.hackclub.com/tokens))

- Red is the hero: `#EC3750`. It is used for accents, pills, and highlights, not for body text.
- Supporting accents: orange `#FF8C37`, yellow `#F1C40F`, green `#33D6A6`, cyan `#5BC0DE`, blue `#338EDA`, purple `#A633D6`, gray `#8492A6`.
- Ink `#17171D`, cream `#FFF6EB`, paper white. Light text accents use darker red `#BE1E3A` / lighter red `#FF5C72` in dark mode for contrast.
- Dark mode is a full second palette, not an inverted filter. The footer is black with a faint 50px grid.

**Typography**

- **Zarathustra** for headings. A serif display face with one weight. The hero is 90px at 1440px wide with 0.92 line-height. The word "teens" gets an animated rainbow gradient.
- **Phantom Sans** for everything else. Seven weights, body text around 20px. Short, warm, readable.
- Program pages get their own fonts. The Arcade page uses Slackey, Emblema One and Gaegu. This keeps each campaign fresh without breaking the main site.

**Shapes and motifs**

- Buttons and inputs are always pills. Cards are 16px radius. Photos are 10px radius with a 4px white border, tilted between about -20° and +22°.
- 13 polaroid photos sit around the hero edges. The background is pink blueprint line art with a red wash. Bumpy SVG wave dividers separate sections. Mascot creatures peek over edges. The footer illustration rises out of the grid.
- Stickers are everywhere: die-cut, rotated, cut out with drop shadows. The brand rule says every sticker must include the words "Hack Club".
- Content is mostly real: candid photos of teens, real project cards with names and countries, real donor logos, live numbers.

**Layout**

- 1200px max width, 80px nav, 80-160px vertical section spacing. Wide white gaps between busy moments.
- Homepage order: hero -> teen project cards -> live events -> event videos -> photo collage + signup -> donors -> "what joining gets you" -> final signup + footer.

**Voice**

- Second person, short sentences, no corporate tone: "Where teens make cool stuff." "Every event below is free... Yes, you can go." "No boring lectures, just you building."
- Claims sit next to proof: real numbers, names, photos, open books.

### 3. The interactivity

| Feature | What it does | How it is built |
|---|---|---|
| Draggable stickers | 6 stickers in the hero. Hover lifts them; drag scales to 1.1, tilts 4°, adds a shadow, and raises them above the page. I dragged one 120px; it moved and stayed. | React mouse state, pointer listeners. Hidden below 1024px. `aria-hidden`. |
| Sticker envelope | A tilted airmail envelope with "Get free stickers". On hover or keyboard focus, 4 stickers fly in around it in sequence (0, 50, 100, 150ms delays) with a bounce curve. On touch screens they show landed by default. | CSS transitions, same hover and `:focus-visible`. |
| Polaroids | Hero photos slide out about 160px when hovered. They drift at different speeds while scrolling (0.03-0.15x scroll). | CSS transform + animation frames, only while the hero is on screen. |
| Project row | 15 real projects, copied three times for a seamless auto-scroll. Hover pauses it. There is a real pause/play button. | Pure CSS animation. The pause button is a checkbox. Reduced-motion stops it. |
| Event cards | Live events from their API, in a 2×2 grid. Each card gets its own art and colors. Cards tilt in 3D with the mouse (about ±4°) and spring back. | Mouse position -> CSS perspective transform. |
| Live Slack stats | Four badges count up and roll like odometer digits when scrolled into view. When I looked: 3,534 online, 44,829 channels, 164,741 daily messages, 198,871 members. | Fetch on load, `requestAnimationFrame`, `IntersectionObserver`. |
| Nav + theme | Nav is clear over the hero, then turns blurred with a border after 80px of scroll. Dropdowns fade in 180ms. Mobile menu is a full-screen blurred overlay. Theme button cycles light -> system -> dark and remembers the choice. | CSS transitions, small React state, saved in local storage. |
| 404 game | A glitchy "404" made of cyan/red layers. Tap it three times within 1.8s (three dots show progress) and "Sticker Run" opens: steer a pixel-art sled up and down with mouse, finger, arrows, or W/S, and dodge flying stickers. Score is survival time; speed rises up to 2.5x; crash ends the run. | DOM + animation frames. No canvas, no game library. |

Other pages add their own toys:

- The 404 background has 20 floating stickers placed by a fixed seed (`404404`), so the layout is the same every time.
- The clubs page shuffles its stickers and photos on each visit.
- The Arcade page shuffles project ideas, pops a random sticker on click, and opens prize details in a dialog.
- The HCB page has an interactive credit card and a comparison section.
- The repo contains a small "yapping" voice synth (`yap.js`) that plays a sound for each letter. It is not loaded on the home page.

### 4. Why it works

- **No animation library.** The current site is Next.js 16, React 19, TypeScript and Tailwind 4. It uses no Framer Motion, GSAP, or Lottie. Almost everything is CSS plus small helpers. The source is open at [hackclub/site](https://github.com/hackclub/site).
- **Every effect has an exit.** `prefers-reduced-motion` disables animations. Hero clutter is hidden on screens under 1024px. Decorative images are `aria-hidden` with empty alt text. Controls are real buttons and links with labels. The 404 game works with keyboard and Escape.
- **One shared system.** [design.hackclub.com](https://design.hackclub.com/) publishes the tokens (named color, type, spacing, radius, motion values), fonts, CSS base, and web components such as `<hc-button>`, `<hc-sticker>`, `<hc-polaroid>` and `<hc-theme-toggle>`. The full bundle is about 32 KB gzipped and works without React. [hackclub/design](https://github.com/hackclub/design) is MIT licensed, but the two brand fonts are not.
- **Play is tied to the mission.** Stickers are the reward for shipping projects. The envelope gives real stickers. The 404 game stars the mascot and the stickers. Nothing feels like random confetti.
- **Design credits:** most of the current site design is by Tongyu (@bucketfish) with Rowan (@3kh0), plus many member contributions.

### 5. What I would borrow for our site (research recommendation, written before the style refresh)

We should borrow the structure, not the skin. Do not copy their palette, logo, or fonts.

1. **Typography first.** A big warm serif headline with tight line-height, one accent word, and a clean sans body at 18-20px. This gives the biggest lift for the least effort.
2. **One metaphor.** "Laptop workshop scrapbook" fits us: grid-paper or bench texture, white-bordered polaroids of the team and the car, tape and "Refurbished / Tested" stamp motifs, handwritten bench notes, wave or dotted dividers. Real photos of students and laptops.
3. **Tilted cards and pills.** Keep our palette small: ink, paper, slate, one red or teal accent. Tilt a few cards and photos slightly instead of adding more colors.
4. **Cheap, relevant interactions.** Count up our numbers when they enter view (200 laptops, 2 districts, 0 placed). Slide a photo out on hover. Make one "Refurbished" stamp draggable. Add one or two playful moments, not motion everywhere.
5. **Keep proof close.** Pair each claim with a real number, name, or photo. Hack Club does this on every section.
6. **Skip heavy libraries.** CSS plus a little JavaScript covers most of it. Always respect reduced motion and hide decorative pieces on mobile.

**What was actually adopted (December 25, 2026):** item 1 only, in our own brand: Newsreader 600 for headings and Inter for body (not Zarathustra or Phantom Sans, and no rainbow accent word). Items 2 and 3 (scrapbook textures, polaroids, tilts, pills) were rejected by the December 24 design review and our no-frames/no-tilts/no-pills rules. Item 4 was limited to the 1.02 hover/focus zoom on three linked photos, with reduced motion off. Item 5 is already our rule (real numbers, real photos, no invented facts). Item 6 matches our stack: CSS only, no animation library.

### Sources

- [hackclub.com](https://hackclub.com/) and [hackclub.com/brand](https://hackclub.com/brand)
- [Hack Club design system](https://design.hackclub.com/) and [tokens](https://design.hackclub.com/tokens)
- [github.com/hackclub/site](https://github.com/hackclub/site) and [github.com/hackclub/design](https://github.com/hackclub/design)
- [2025 Annual Report](https://user-cdn.hackclub-assets.com/019ff180-b929-7834-ad99-e263bcdd9a1d/2025%20Hack%20Club%20Annual%20Report.pdf)
- [Wikipedia: Hack Club](https://en.wikipedia.org/wiki/Hack_Club)
- [Seven Days: At Hack Club in Burlington](https://www.sevendaysvt.com/news/at-hack-club-in-burlington-teens-make-cool-stuff-using-big-techs-money)
- [DeepWiki: 404 page and easter eggs](https://deepwiki.com/hackclub/site/3.4-404-page-and-easter-eggs)

## Part B - Design, design system, and interactivity report (source review)

**Scope and method.** This report is based primarily on the current `main` branch of [`hackclub/site`](https://github.com/hackclub/site), the live pages at `hackclub.com`, the official [brand page](https://hackclub.com/brand), and the official [Hack Club design system](https://design.hackclub.com/). I also used third-party technical documentation and brand analysis where noted.

> Methodological note: `hackclub.com` supports content negotiation and served Markdown rather than rendered HTML for many direct page reads. Visual and behavioral claims therefore come mainly from the site's own source and CSS, cross-checked against the design-system documentation and indexed page text.

### 1. Tech stack and architecture

| Layer | Finding | Source |
|---|---|---|
| Framework | Next.js `^16.5.3`, React `19.3.1`, App Router with `app/[locale]/...` | [`package.json`](https://github.com/hackclub/site/blob/main/package.json), [`app/[locale]/page.tsx`](https://github.com/hackclub/site/blob/main/app/%5Blocale%5D/page.tsx) |
| Language | TypeScript `^7.0.2` | [`package.json`](https://github.com/hackclub/site/blob/main/package.json) |
| Styling | Tailwind CSS `^4.3.5` via `@tailwindcss/postcss`; also heavy use of inline `style` objects, CSS Modules, and hand-written keyframes | [`package.json`](https://github.com/hackclub/site/blob/main/package.json), [`globals.css`](https://github.com/hackclub/site/blob/main/app/globals.css) |
| Animation | **No Framer Motion, GSAP, Lottie, or similar dependency.** Motion is CSS keyframes/transitions plus React state, `requestAnimationFrame`, and `IntersectionObserver` | [`package.json`](https://github.com/hackclub/site/blob/main/package.json), [`hero.tsx`](https://github.com/hackclub/site/blob/main/components/landing/hero.tsx), [`joining.tsx`](https://github.com/hackclub/site/blob/main/components/landing/joining.tsx) |
| Localization | `next-intl ^4.17.3`; locales include `en`, `ru`, `it`, `fr`, `de`, `es`, `az`, `hi`, with separate locale domains such as `ru.hackclub.com` | [`layout.tsx`](https://github.com/hackclub/site/blob/main/app/%5Blocale%5D/layout.tsx), [`package.json`](https://github.com/hackclub/site/blob/main/package.json) |
| Fonts | Local fonts via `next/font/local`: Phantom Sans 0.8 in 12 cuts, Zarathustra, plus Russian-locale substitutes Geologica and Cormorant/Remark | [`app/fonts.ts`](https://github.com/hackclub/site/blob/main/app/fonts.ts) |
| UI/icon utilities | `@hackclub/icons`, `@hackclub/meta`, `prismjs`, `react-markdown` | [`package.json`](https://github.com/hackclub/site/blob/main/package.json) |
| Analytics | `next-plausible` and Vercel Speed Insights | [`layout.tsx`](https://github.com/hackclub/site/blob/main/app/%5Blocale%5D/layout.tsx), [`package.json`](https://github.com/hackclub/site/blob/main/package.json) |
| Tooling | Bun lockfile/tests, `oxlint`, `oxfmt`; production source maps enabled | [`package.json`](https://github.com/hackclub/site/blob/main/package.json), [`next.config.ts`](https://github.com/hackclub/site/blob/main/next.config.ts) |

The repo is explicitly "the fourth iteration" of the Hack Club site. Legacy routes such as `/minecraft`, `/onboard`, `/replit`, `/sponsorship`, `/amas`, `/ship`, and `/pizza` redirect to `v3.hackclub.com` ([`next.config.ts`](https://github.com/hackclub/site/blob/main/next.config.ts)).

#### Design system vs. site code

Hack Club publishes its design system separately at [design.hackclub.com](https://design.hackclub.com/) and on GitHub at [`hackclub/design`](https://github.com/hackclub/design). The system says:

- v1 was a **Theme UI** theme for the previous `hackclub.com`.
- v2 follows the current site and drops Theme UI and React entirely, shipping CSS tokens and Lit-based web components.
- Packages: `@hackclub/tokens`, `@hackclub/css-base`, `@hackclub/components`, `@hackclub/theme`, and `@hackclub/meta`. The CDN bundle is about **32 KB gzipped**.
- Current `hackclub.com` still uses Next.js and React, but its `package.json` no longer depends on Theme UI or `@hackclub/theme`; it implements the same visual tokens locally through Tailwind/CSS variables.

Sources: [design.hackclub.com](https://design.hackclub.com/), [Get started](https://design.hackclub.com/getting-started), [`package.json`](https://github.com/hackclub/site/blob/main/package.json).

### 2. Visual identity and design tokens

#### 2.1 Official palette

From the [brand guide](https://hackclub.com/brand) and [design tokens](https://design.hackclub.com/tokens):

| Colour | Token | Hex |
|---|---|---|
| Hack Club Red | `--hc-red` | `#ec3750` |
| Orange | `--hc-orange` | `#ff8c37` |
| Yellow | `--hc-yellow` | `#f1c40f` |
| Green | `--hc-green` | `#33d6a6` |
| Cyan | `--hc-cyan` | `#5bc0de` |
| Blue | `--hc-blue` | `#338eda` |
| Purple | `--hc-purple` | `#a633d6` |
| Muted gray | `--hc-gray` | `#8492a6` |
| Ink | `--hc-ink` | `#17171d` |
| Ink 2 | `--hc-ink2` | `#2e1719` |
| Black | `--hc-black` | `#000000` |
| Paper | `--hc-paper` | `#ffffff` |
| Cream | `--hc-cream` | `#fff6eb` |
| Red Dark | `--hc-red-dark` | `#be1e3a` |
| Red Light | `--hc-red-light` | `#ff5c72` |

The brand guide says: **"Red is the hero; the rest are supporting accents."** ([hackclub.com/brand](https://hackclub.com/brand)).

Accessibility rule: brand red is only about **4.0:1 on white**, so small text uses `--hc-red-text`, which is `#be1e3a` in light mode and `#ff5c72` in dark mode ([tokens](https://design.hackclub.com/tokens)).

#### 2.2 Semantic light/dark colours

| Semantic token | Light | Dark |
|---|---|---|
| `background` | `#ffffff` | `#17171d` |
| `foreground` | `#17171d` | `#fff6eb` |
| `surface` | `#f9fafc` | `#1f1f27` |
| `surface-hover` | `#f1f2f5` | `#2a2a33` |
| `border` | `rgba(0,0,0,0.08)` | `rgba(255,255,255,0.08)` |
| `muted` | `rgba(23,23,29,0.7)` | `rgba(255,246,235,0.7)` |
| `nav-bg` | `rgba(255,255,255,0.82)` | `rgba(23,23,29,0.82)` |
| `red-text` | `#be1e3a` | `#ff5c72` |

These values also appear verbatim in the site's [`globals.css`](https://github.com/hackclub/site/blob/main/app/globals.css). The footer is black with a faint grid-paper overlay: `--footer-bg: #000000` and `--grid-line: rgba(255,255,255,0.1)`, with a 50px × 50px grid ([`globals.css`](https://github.com/hackclub/site/blob/main/app/globals.css), [`Footer.tsx`](https://github.com/hackclub/site/blob/main/components/Footer.tsx)).

#### 2.3 Typography

| Role | Face | Details |
|---|---|---|
| Display/headings | **Zarathustra** | Serif display, effectively single weight `400`; site uses `zarathustra-kerned.ttf` |
| Body/UI | **Phantom Sans** | Weights **100, 300, 350, 400, 500, 600, 700**, with italics; body text is **20px** |
| Russian locale subtitles | **Geologica** for sans; **Cormorant / Remark Bold** for display | Substituted for Cyrillic coverage |
| Small margin notes | **Caveat** 600 | Imported for a specific DI page |

Sources: [tokens](https://design.hackclub.com/tokens), [`fonts.ts`](https://github.com/hackclub/site/blob/main/app/fonts.ts), [`layout.tsx`](https://github.com/hackclub/site/blob/main/app/%5Blocale%5D/layout.tsx).

Official type scale from the design system includes:

- `--hc-text-display: clamp(3.25rem, 12vw, 5.625rem)`
- `--hc-text-title: clamp(2.2rem, 4vw, 3.4rem)`
- `--hc-text-heading: 2.5rem`
- body `1.25rem`, medium `1.125rem`, small `1rem`, XS `0.8rem`
- Line heights: display `0.92`, heading `1`, snug `1.2`, normal `1.5`, prose `1.7`

On the actual homepage, most section headings are **40px Zarathustra**, the hero is `clamp(52px, 12vw, 90px)` with `line-height: 0.92`, and the `/clubs` hero goes as large as `clamp(68px, 10.2vw, 148px)` ([hero.tsx](https://github.com/hackclub/site/blob/main/components/landing/hero.tsx), [clubs CSS](https://github.com/hackclub/site/blob/main/app/%5Blocale%5D/clubs/page.module.css)).

Font provenance:

- **Phantom Sans** is a commercial/"in progress" typeface from **Phantom Foundry**, described as "a geometric sans with attitude." A Hack Club comment on its Future Fonts page says Hack Club has used it since **2018** ([Future Fonts](https://www.futurefonts.com/phantom-foundry/phantom-sans?tab=comments), [Phantom Foundry](http://phantom-foundry.com/project/phtm-sans)).
- **Zarathustra** is Lorène Ceccon/Picard's revival of Georges Lemmen's typeface for the 1908 *Thus Spoke Zarathustra*; the upstream font is SIL OFL ([GitHub](https://github.com/lorene-cn/zarathustra-typeface), [Fonts In Use](https://fontsinuse.com/typefaces/152844/zarathustra)).
- Hack Club's design repo explicitly says its Phantom Sans and Zarathustra files are brand typefaces **not covered by the repo's MIT license** ([hackclub/design](https://github.com/hackclub/design)).
- The brand page currently serves Phantom Sans **0.7** webfont CSS, while the site repo self-hosts **0.8** (`PhantomSans0.8-*.ttf`) ([brand](https://hackclub.com/brand), [`fonts.ts`](https://github.com/hackclub/site/blob/main/app/fonts.ts)).

#### 2.4 Shape, spacing, motion, layout

From [design.hackclub.com/tokens](https://design.hackclub.com/tokens):

- Spacing is a 4px-based scale: `--hc-space-1` = 4px through `--hc-space-32` = 128px.
- Radii: 6, 8, 10 (photos), 12, 16 (cards), 24, 28px, and `9999px` pills. **Buttons and inputs are pills; cards are typically 16px.**
- Named shadows: card, raised, photo, pill, glow, offset, sticker, sticker-hover, focus, popover. Gradients: brand, brand-deep, rainbow, ink, red-wash. The documentation exposes these as token names, though the rendered page I extracted did not expose every exact shadow/gradient value.
- Motion:
  - `--hc-ease-out`: `cubic-bezier(0.23, 1, 0.32, 1)`
  - `--hc-ease-playful`: `cubic-bezier(0.25, 0.46, 0.45, 0.94)`
  - durations: 150ms, 200ms, 300ms, 400ms
- Layout:
  - max width **1200px**, prose **800px**, nav height **80px**
  - gutter `clamp(16px, 6vw, 80px)`
  - section vertical spacing `clamp(80px, 12vw, 160px)`
  - breakpoints: 640, 768, 1024, 1200px
- Every component is documented as respecting `prefers-reduced-motion`; the site's CSS repeatedly disables animations under that media query.

#### 2.5 Brand assets and rules

The [brand page](https://hackclub.com/brand) specifies:

- Always write **"Hack Club"**, never `hackclub`, `Hackclub`, `HackClub`, or `hackClub`; likewise "Hack Clubber(s)."
- Every sticker design must include the text **"Hack Club"** somewhere, even subtly.
- Logos are named **Orpheus Flag Top**, **Orpheus Flag Left**, **Flag Standalone**, black-and-white variants, **Icon Rounded**, **Icon Square**, **Icon Progress Rounded**, and **Icon Progress Square**, each offered as SVG/PNG/PDF.
- HCB has its **own identity**, with separate light/dark logos and separate branding guidelines at `hcb.hackclub.com/branding`.
- Drop-in HTML banners use `flag-orpheus-top.svg`, `flag-orpheus-left.svg`, or a `2026.svg` year banner; there is also a React banner component at `hackclub.com/banner`.
- Custom icons are published as `@hackclub/icons` and showcased at `icons.hackclub.com`.

The actual site uses `/assets/hackClubLogoRed.svg` in the navbar and `/assets/hackClubFlag.svg` in the footer and on the envelope stamp ([`Navbar.tsx`](https://github.com/hackclub/site/blob/main/components/Navbar.tsx), [`Footer.tsx`](https://github.com/hackclub/site/blob/main/components/Footer.tsx), [`stickers.tsx`](https://github.com/hackclub/site/blob/main/components/landing/stickers.tsx)).

#### 2.6 Visual motifs

The design system explicitly packages these motifs as components ([components](https://design.hackclub.com/components)):

- `<hc-polaroid>` and `<hc-sticker>`
- `<hc-wave>` and `<hc-grid-paper>`
- Gradient text, kicker/heading, cards, callouts, code blocks
- Site chrome: nav, footer, theme toggle

The live site reflects this with:

- Rotated, white-bordered **polaroid photos**
- **Die-cut sticker** images, rotated and sometimes draggable
- Hand-drawn **mountain/bump wave dividers** in SVG between sections
- **Grid-paper** backgrounds in the footer and `/clubs` hero
- Oversized Zarathustra headlines, often mixing black with red->orange gradient text
- Red-to-transparent washes at section tops/bottoms
- Candid community photos and a "magazine" background image
- Creature/mascot illustrations named `creature1.webp` and `creature2.webp`
- Light and dark variants of the footer illustration (`footer.webp` / `footer-dark.webp`)

A third-party Brandfetch summary similarly describes the visual identity as "expressive, oversized display lettering," "candid maker-community photography," and "playful illustrated details such as doodles, stickers, and hand-drawn borders" ([Brandfetch](https://brandfetch.com/hackclub.com)). Its extracted `#1F2D3D` should not be treated as authoritative; the official ink is `#17171d`.

### 3. Homepage anatomy

The homepage is composed, in exact order, of:

1. `<Navbar />`
2. `<HeroSection />`
3. `<ProjectsSection />`
4. `<EventsSection />`
5. `<HerePhotosSection />`
6. `<VideoSection />`
7. `<DonorsSection />`
8. `<JoiningSection />`
9. `<ReadySection />`
10. `<Footer />`

Source: [`app/[locale]/page.tsx`](https://github.com/hackclub/site/blob/main/app/%5Blocale%5D/page.tsx).

#### 3.1 Navigation

- Fixed/absolute top bar, **80px** tall, z-index 1100.
- Left: red Hack Club logo at 48px height.
- Desktop links from source: **About** (dropdown: Philosophy, Philanthropy, Team & Board, Jobs, Branding Guide, Press Inquiries, Parents), **Programs**, **Clubs**, **HCB**, **Hackathons**, **Resources** (Toolbox, Code of Conduct, Privacy, Safety), **Donate**.
- Right: theme toggle and a pill CTA to `slack.hackclub.com` labelled "Join the community."
- Dropdowns fade/slide in over **180ms** with `cubic-bezier(0.23,1,0.32,1)`; links indent and turn red-text on hover.
- Mobile hamburger collapses into a full-screen blurred overlay; menu items rise and fade in with **staggered 40/65/90/115/140ms delays**.

Source: [`Navbar.tsx`](https://github.com/hackclub/site/blob/main/components/Navbar.tsx), with link labels visible in the [live homepage](https://hackclub.com/).

#### 3.2 Hero: "Where teens make cool stuff."

Visible structure:

- Two-line Zarathustra H1: **"Where teens / make cool stuff."**
- Phantom Sans subtext: **"Hack Club is the world's largest nonprofit movement of teenagers making cool projects."**
- Email signup with a **"Join!"** action.
- Small italic line: "For all teens aged 13-18. By continuing, you agree to our terms." Inside a translucent, blurred pill.
- An airmail-envelope sticker callout reading **"HACK CLUB HQ / BURLINGTON, VT / TO: you, a teenager anywhere on Earth / Get free stickers"**, linking to a sticker request form.
- Background: a faint red wash from 4% at the top to 40% at the bottom, a magazine-image backdrop, **13 polaroid photos**, **6 draggable stickers**, a large illustrated creature at lower right, and an SVG bump-wave divider.

Source: [live homepage](https://hackclub.com/), [`hero.tsx`](https://github.com/hackclub/site/blob/main/components/landing/hero.tsx), [`stickers.tsx`](https://github.com/hackclub/site/blob/main/components/landing/stickers.tsx).

Exact visual details from source:

- Hero minimum height: `100vh`.
- Background gradient: `linear-gradient(180deg, rgba(236,55,80,0.04) 60%, rgba(236,55,80,0.40) 100%)`.
- H1: Zarathustra, `clamp(52px, 12vw, 90px)`, `line-height: 0.92`.
- The hero stylesheet also defines a `teens-gradient` background-position animation, suggesting an animated gradient treatment for the word "teens"; the text extraction did not preserve the relevant inline span.
- Photos are 4px white-bordered, 10px-radius, rotated between roughly -20° and +22°.
- The magazine background is masked with `linear-gradient(to top, black 40%, transparent 75%)`.
- On screens under 1024px, the hero photos and draggable stickers are hidden.

#### 3.3 "Imagine a world where you made this:"

- Heading in Zarathustra with an accent phrase in a `#b3203d -> #d96b1d` text gradient.
- Intro: **"100,000 teens started exactly where you are. We're here to help you build your first crazy thing."**
- Auto-scrolling wall of project cards: screenshot, bold student name/age/country/program attribution, "Try it out" link, and a source-code icon link.
- Card design: **290px wide**, 200px image, 16px radius, `rgba(0,0,0,0.10)` shadow, `var(--surface)` background.
- Data comes from Airtable through `lib/projects.ts`; the card list is tripled to make a seamless loop.
- CTA: link to `magazine.hackclub.com` ("See more projects in the 2025 magazine").
- A `creature2.webp` illustration and wave divider sit at the bottom.

Sources: [homepage](https://hackclub.com/), [`projects.tsx`](https://github.com/hackclub/site/blob/main/components/landing/projects.tsx), [DeepWiki](https://deepwiki.com/hackclub/site/3.1-homepage-and-landing-sections).

#### 3.4 "Imagine a world where you were here:"

- Right-aligned heading, with accent text in an `#ec3750 -> #ff8c37` gradient.
- Subcopy: **"Every event below is free, open to any teen, and happening right now. Yes, you can go."**
- A **2×2 grid** of live program/event cards fetched from `/api/v1/events?status=ongoing`.
- Cards can receive per-event colours, logos, backgrounds, text colours, and button styling from API data. Defaults include `#ec3750` buttons, 44px radius, and 16px card radius.
- Red wash at the top of the section and a vertically flipped, 12%-opacity magazine background behind it.
- Closing CTA: **"Don't see something you like?"** -> "Explore all programs."

Source: [`events.tsx`](https://github.com/hackclub/site/blob/main/components/landing/events.tsx), [homepage](https://hackclub.com/).

#### 3.5 "We've done this countless times before." (videos)

- Three-column showcase of 16:9 embedded YouTube videos.
- Event logos and captions for **Daydream**, **Undercity**, and **Juice**.
- Copy: **"See more on our YouTube."**
- Video IDs in source: `vvdoW2gh9YU`, `kaEFv7e49mo`, `Gtjyyu82pw4`.

Source: [`photos.tsx`](https://github.com/hackclub/site/blob/main/components/landing/photos.tsx), [homepage](https://hackclub.com/).

#### 3.6 Photo-collage video section

- A dense background collage: one large `bigCollage.webp` plus **17 community photos repeated three times**, laid out in a six-column grid.
- A centered white card with 24px radius floats over the collage.
- Heading: **"We've done this countless times before."** with a red->orange gradient accent.
- Embedded YouTube video `YQOjl_NyeZc`.
- Another email signup and italic terms line.
- Large white gradient fades at top and bottom blend the collage into adjacent sections.

Source: [`video.tsx`](https://github.com/hackclub/site/blob/main/components/landing/video.tsx), [homepage](https://hackclub.com/).

#### 3.7 Donors

- Centered Zarathustra headline: **"Run by teens, made possible by donors, successful with partners."**
- Subcopy: **"Hack Club is free for every teenager, forever."**
- A shrinking, centred wall of five donor logos, with dark-mode inversion for some logos.
- Donor name pills include **Musk Foundation**, **Michael Dell**, **Dr. Lisa Su**, **Tobi Lutke**, and **Tom Preston-Werner**.
- Copy explicitly notes Hack Club is a **501(c)(3)** and links to open books on HCB.
- A red radial wash fills the lower 30% of the section, ending in another SVG wave.

Source: [`donors.tsx`](https://github.com/hackclub/site/blob/main/components/landing/donors.tsx), [homepage](https://hackclub.com/).

#### 3.8 "Everything that comes with joining."

Four full-width, stacked image cards with:

- `border-radius: 16px`
- a photograph background covered by a **70% black overlay**
- white Zarathustra titles and Phantom body copy
- red pill CTAs with arrow hover motion

The four cards are:

1. **Slack / Our online community** - chat, collaboration, AMAs; CTA to Slack.
2. **HCB - run a nonprofit** - 501(c)(3) umbrella, finances; CTA to HCB application.
3. **400+ in-person clubs** - start or join a school club.
4. **Free stuff, just for joining** - GitHub Education, Brilliant Premium, etc.

The first card also displays **live Slack statistics** as animated odometer pills along its right edge. Values are fetched from `https://slack-data.hackclub.dev/full` with `cache: "no-store"`: daily readers, active channels, daily messages, and total members.

Source: [`joining.tsx`](https://github.com/hackclub/site/blob/main/components/landing/joining.tsx), [homepage](https://hackclub.com/).

#### 3.9 "Ready?" and footer

- "Ready?" in 40px Zarathustra, email pill, **"Get started with building something real."**, and a dark pill CTA to `/programs`.
- Footer is black with a **50px × 50px grid** in `rgba(255,255,255,0.1)`.
- A large footer illustration (`footer.webp` in light mode, `footer-dark.webp` in dark mode) is positioned above the footer's top edge, so it appears to rise out of the grid.
- Contents: Hack Club flag logo, tagline **"For teens, by teens."**, phone number **1-855-625-HACK**, GitHub/YouTube/Instagram/LinkedIn/email icons, two link columns, locale switcher, theme toggle, copyright, a link to The Hack Foundation, and the **current commit SHA** linked in the footer.

Source: [`Footer.tsx`](https://github.com/hackclub/site/blob/main/components/Footer.tsx), [homepage](https://hackclub.com/).
