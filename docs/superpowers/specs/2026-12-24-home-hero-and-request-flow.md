# Home Hero and Request Flow (December 24, 2026)

Design direction and decisions for the Home page hero, the Home sections below it, the header, and the "Request a laptop" destination. This spec supersedes earlier decisions that Home opens with text above a full-width photo, that "Request a laptop" goes to `/donate#contact`, that Home marks each placement route "Planned", that Home carries an Arduino note, that the header lists Numbers and Volunteer, and that header and footer link sets must match.

The matching plan is `docs/superpowers/plans/2026-12-24-home-hero-and-request-flow.md`.

## What is wrong now

Measured on the current build at 1440x900 and 390x844:

- **The hero is three stacked blocks.** At 1440 the headline starts at y=153, the trunk photo starts at y=553 (1152x768, inside the page gutters), and the 200-laptop line is a separate section at y=1377. The opening section is 1304 px tall, about 1.45 screens. At 390 the photo starts at y=596 and is only 223 px tall; the first screen is text and the top of the photo. The headline, photo, and button are never one composition.
- **The 200 line floats.** It is a 24-30 px bold statement with its own vertical padding between two sections, so it reads as a caption for the photo above and a divider before "How a laptop gets to a student".
- **The status copy deflates the page.** Each route says "Planned" and the list ends with "None of the three routes has placed a laptop yet." The same caveat appears four times in one view.
- **The Arduino block is an afterthought.** It is appended below the three laptop routes with a separate link, while Curriculum is already a primary header link.
- **The request path does not match its label.** Every "Request a laptop" link lands at `/donate#contact`: a page headed "Donate", led by "We run on donated gear and small parts", then scrolled to a generic "Send us a note" form. Nothing at the destination says no laptops have been placed yet or what happens after a family asks.
- **The header carries too much.** Six text links, a theme toggle, and a filled button sit in one row at 1024 px and up. Volunteer is also a filled button in the hero and a full "Join the bench" block near the bottom, so the quieter ask is buried under louder copies of itself.
- **The placement section is lopsided.** Its two-column grid uses `lg:items-center`, so the heading and paragraph sit lower than the top of the photo.
- **The closing band repeats the hero.** "Join the bench" and "Request a laptop or donate parts" duplicate the hero actions side by side. Once Volunteer becomes a quiet hero link and a footer link, the loud closing Volunteer block should go.
- **Known limit:** the trunk photo is 800x531. At 1440 full-bleed it is upscaled about 1.8x. No higher-resolution original is in the repo. Do not replace it with a stock or generated image; ask the team for the original later.

## Design direction

Keep the existing editorial brand system: Inter, off-white canvas, wash sections, slate and teal accents, open sections, no cards or pills. The change is structural: one photo-led opening, a quieter and shorter read below it, and an honest destination for the main action.

### Hero

One `<section>` contains the photo, the headline, and both actions. The desktop photo is full-bleed viewport width, 85% of the viewport height; the phone hero stacks a short photo above dark text on the canvas.

| Property | Desktop and tablet landscape, 1024 px and up | Phone and portrait tablet, below 1024 px |
| --- | --- | --- |
| Section | `position: relative; overflow: hidden; height: 85svh; min-height: 34rem; background: #0E1A1F` | Normal flow. Photo first, text below. No fixed viewport height. |
| Photo | `position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center bottom` | `width: 100%; aspect-ratio: 3 / 2; object-fit: cover`. Uses the whole photo; no crop and no overlay. |
| Scrim | Full-hero overlay, `linear-gradient(to top, rgb(8 15 18 / 0.94) 0%, rgb(8 15 18 / 0.82) 20%, rgb(8 15 18 / 0.42) 46%, rgb(8 15 18 / 0) 70%)` | None. |
| Text block | Absolute, bottom, full width, inside `.container-content`; bottom padding 3rem; white text | In flow inside `.container-content`; `padding-block: 1.75rem` (1.75rem / 2.25rem at `sm`); dark heading text on canvas |
| Headline | `clamp(2.125rem, 4.5vw, 4rem)`, weight 800, line-height 1.02, tracking -0.035em, white, no narrow max-width; two lines at 1024 and 1440 | Same size and tracking, line-height 1.04, `text-heading`; four lines at 390 |
| Primary action | "Request a laptop" in a white button with `#14191C` text; hover `brand-cyan`; white focus ring with `#0E1A1F` offset | "Request a laptop" in the normal theme-aware `.btn-primary` |
| Secondary action | "Volunteer" as a plain white underlined text link; underline at 55% white, full white on hover; white focus outline | "Volunteer" as dark heading text with a 2 px teal underline, matching the site's inline link treatment |

Why these values:

- **Bottom crop keeps the bumper under the text.** The trunk bumper is at the bottom of the original photo. Anchoring the cover crop to the bottom shows the bumper and keeps the laptop stacks in frame at 1024, 1440, and 1920. The fade covers the bottom 30-54% gradually, so the upper stacks stay clear and the text sits on a dark lower band. The top 30% of the photo has no fade.
- **A full-hero scrim, not a background on the text box.** The fade is smooth from the photo into the dark lower band and does not clip at the text block's edge. `pointer-events: none` keeps the photo and links unaffected.
- **Text stays at the page gutter.** "Bottom left" means aligned to the same container left edge as the rest of the site, not flush to the viewport edge on wide screens.
- **No lead paragraph in the hero.** The headline is the one sentence. The 200-laptop line moves down to introduce the placement section.
- **Phones stack.** An overlay at 390 would cover the laptop stacks and turn the 3:2 photo into a tall, heavily cropped box. A 3:2 photo at full width is about 250 px tall at 390, and the stacked hero ends about 516 px below the header, so photo, headline, and button all fit in the first 844 px screen. At 320 the same structure stays in one screen.

The rendered prototype of this hero was checked at 1440x900, 1024x768, 1920x1080, and 390x844: two headline lines at 1024 and 1440, hero height exactly 85% at 1440, all laptop stacks readable above the fade, and bumper visible behind the text.

Exact hero copy and links:

- H1: `Free laptops for Houston students, fixed up by three high schoolers`
- Primary link: `Request a laptop` to `/request`
- Quiet link: `Volunteer` to `/volunteer`
- Remove the old hero lead paragraph and "See the numbers" link.

The image keeps the existing alt text from `photos.kleinTrunk`: "Stacks of Lenovo 500e Gen 3 Chromebooks and chargers in the car trunk". It is the first content image, so load it eagerly with `fetchpriority="high"` (lowercase JSX attribute for React 18) and do not lazy-load it.

### Home below the hero

1. **Hero** (no border, photo edge to edge).
2. **How a laptop gets to a student** (`WhatWeDo`, `bg-wash`, `py-12 sm:py-16`):
   - The 200 line is the first child, directly under the hero, at `text-base font-semibold text-heading sm:text-lg`: `200 laptops from Alvin and Klein ISD so far.` It is the intro to this section, not its own section.
   - Below it, a two-column grid with `lg:items-start`, so the section heading and paragraph top-align with the photo.
   - Paragraph ends with the single status sentence: `Next: getting these to students. We're planning three ways.` Remove "Then we plan to place each one through one of three routes."
   - Route list keeps the three names and details. Remove the `status` field, the "Planned" label on each row, and the closing "None of the three routes has placed a laptop yet." line. The new status sentence is the only statement of where placement stands.
   - Remove the Arduino block and its link from Home. `/curriculum` and the header link stay.
3. **Latest from the newsletter**: unchanged.
4. **Closing ask** (`bg-wash`): one left-aligned block, not two columns. Heading `Request a laptop or donate parts.`, the existing "Have spare chargers, parts, or retired laptops?" copy, primary `Request a laptop` to `/request`, secondary `Donate or contact us` to `/donate`. Remove the "Join the bench." half. Volunteer then appears on Home only as the quiet hero link and in the footer.

### Header and footer

The header becomes a short primary menu. Footer stays the full directory.

- Header desktop and mobile menu links: About `/about`, Curriculum `/curriculum`, Newsletter `/newsletter`, Donate `/donate`. Then the theme toggle and the `Request a laptop` button to `/request`.
- Remove Numbers and Volunteer from the header only. Both pages stay live at `/numbers` and `/volunteer`, and both stay in the footer.
- Footer links: Home `/`, About `/about`, Numbers `/numbers`, Curriculum `/curriculum`, Newsletter `/newsletter`, Volunteer `/volunteer`, Donate `/donate`, Request a laptop `/request`.
- It is intentional that header and footer link sets no longer match.

### Request a laptop page

The primary action gets its own page at `/request`. Sending a family asking for a laptop to a page headed "Donate" is the mismatch behind this fix; adding more copy inside Donate would leave the page title wrong. The page reuses the existing contact form, so the API and email flow do not change.

Layout at `lg` is a two-column open grid inside `.container-content`, `py-12 sm:py-16`, `gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16`. No cards. On phones, the promise and steps come first and the form stacks below them.

Left column:

- H1: `Request a laptop` (same display scale as the Donate H1: `text-4xl sm:text-6xl`, weight 800).
- Lead, `mt-5 max-w-xl text-lg leading-relaxed text-ink sm:text-xl`: `We have not placed any laptops with students yet. We are planning three ways to get them there, so we cannot promise a laptop or a date.`
- H2, `mt-10`: `What happens after you ask`
- Ordered list with hairline rows, number in the left column (same pattern as the Donate handover list):
  1. **We reply by email.** We will write back to the email address you give us.
  2. **We ask about the student.** Tell us the student's school and what they need a computer for. Leave student names out for now.
  3. **We check the three planned routes.** Finished laptops will go through Build It, Keep It workshops, school counselor referrals, or community lending. None of the three has started yet.

Right column:

- H2: `Send a request`
- `<ContactForm defaultReason="Request a laptop for a student" />` below it. The reason stays selected so the request is routed correctly, and it resets to that same value after "Send another message". Donate keeps using `<ContactForm />` with no default.

Every "Request a laptop" link on the site goes to `/request`: header desktop, mobile menu, footer, Home hero, Home closing ask, and the Donate Laptops section. On Donate, "Donate laptops" stays an in-page link to `#contact`; the Laptops paragraph says no laptops have been placed yet and points requests to `/request`. On Volunteer, the "Other ways to help" line splits the two jobs: contact form for donating, `/request` for asking. Existing `/donate#contact` links and bookmarks keep working because the Donate contact section is unchanged.

SEO and routing: add `/request` to `src/App.jsx`, add `seo.request` with title `Request a laptop | Project Digital Divide` and description `Request a laptop for a Houston-area student from Project Digital Divide in Pearland, Texas. We have not placed any laptops yet; here is what happens after you ask.`, and add `/request` to the static routes in `scripts/generate-sitemap.mjs` (monthly, priority 0.9). The sitemap goes from 9 to 10 URLs after the build.

## Accessibility and quality floor

- One `h1` per page. Request page order: H1, H2 ("What happens after you ask"), H3 steps, H2 ("Send a request"), form.
- White hero text sits on the scrim at every breakpoint; the white button uses dark text. Focus is visible on both: white ring/outline on the photo, theme focus color on canvas.
- Existing active press feedback, 150-200 ms transitions, and reduced-motion rules apply. No new animation.
- Minimum visible text stays 14 px. No new cards, pills, badges, shadows, or decorative rules.
- Light and dark modes: desktop hero is theme-independent over the photo; stacked mobile hero and the whole Request page use existing tokens.
- No new dependencies, no new image files, no API changes.

## Files

- Create `src/pages/RequestLaptop.jsx`, `src/components/HomeHero.jsx`.
- Modify `src/App.jsx`, `src/lib/seo.js`, `scripts/generate-sitemap.mjs` (generates `public/sitemap.xml`).
- Modify `src/components/ContactForm.jsx`, `src/components/Navbar.jsx`, `src/components/Footer.jsx`.
- Modify `src/pages/Home.jsx`, `src/components/WhatWeDo.jsx`, `src/index.css`.
- Modify `src/pages/Donate.jsx`, `src/pages/Volunteer.jsx`.
- Not changed: `/numbers`, `/curriculum`, `/about`, newsletter pages, API handler, form payload shape, header link sets in docs/handoff (docs update is a separate follow-up if requested).

## Out of scope

- No folding Numbers into About. Numbers leaves the header and stays a live page in the footer.
- No new routes beyond `/request`. No redirect from `/donate#contact`.
- No high-resolution photo replacement, stock photo, or generated image.
- No push, deploy, or handoff rewrite unless requested.
