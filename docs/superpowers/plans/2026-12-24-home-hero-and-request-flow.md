# Home Hero and Request Flow Implementation Plan

> **For agentic workers:** Use superpowers:subagent-driven-development or work inline in this session to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Make the Home hero one photo-led screen, shorten and quiet the Home copy below it, trim the header, and give "Request a laptop" a dedicated page that states what the team can and cannot promise.

**Architecture:** Keep the existing React 18 + Vite 5 + Tailwind 3.4 single-page app, brand tokens, Inter, and routes. Add one new page (`/request`) that reuses `ContactForm` through a new optional `defaultReason` prop, add one focused `HomeHero` component with a CSS gradient scrim, and rewrite `Home` and `WhatWeDo` in place. No new dependencies and no API changes.

**Tech Stack:** React 18.3, Vite 5.4, Tailwind CSS 3.4, React Router 6, lucide-react. No test framework is configured; every task's check is the production build plus the stated browser assertions (console-free, overflow-free, computed text and layout).

**Spec:** `docs/superpowers/specs/2026-12-24-home-hero-and-request-flow.md`

## Global Constraints

- Use only facts and photos already in the repo. Do not invent timelines, placement promises, numbers, or images.
- Keep brand tokens, Inter, slate/teal palette, light and dark parity, AA contrast, focus rings, reduced motion, 14 px minimum visible text, one `h1` per page, and open layouts (no new cards, pills, badges, shadows, or photo frames).
- Hero copy, exact: H1 `Free laptops for Houston students, fixed up by three high schoolers`; primary CTA `Request a laptop`; quiet text link `Volunteer`. No lead paragraph and no `See the numbers` in the hero.
- Hero photo stays `photos.kleinTrunk` (`/news/klein-pickup-3.jpg`), eager with `fetchpriority="high"` (lowercase JSX attribute for React 18).
- 200 line, exact: `200 laptops from Alvin and Klein ISD so far.` It moves inside `WhatWeDo` as the first child and its small intro.
- Route status copy, exact: `Next: getting these to students. We're planning three ways.` Remove all three `Planned` labels and `None of the three routes has placed a laptop yet.`
- Remove the Arduino block from Home only. `/curriculum` and its header link stay.
- Header desktop and mobile menu links: About, Curriculum, Newsletter, Donate, then theme toggle and `Request a laptop` to `/request`. Footer links: Home, About, Numbers, Curriculum, Newsletter, Volunteer, Donate, Request a laptop. Numbers and Volunteer leave the header only; `/numbers` and `/volunteer` stay live.
- Every `Request a laptop` link points to `/request`. Donate keeps `#contact` for donations and general contact; old `/donate#contact` URLs must still work.
- Commit after each task on the working branch with the message given. Do not push or deploy unless the user asks.

## Review Focus

- **Hero contrast and crop over the bright bumper:** at 1024x768, 1440x900, and 1920x1080, white headline and button must stay readable while multiple laptop stacks remain visible above the fade. (Task 3, Step 5)
- **Phone hero at 320 and 390 px:** photo must stay whole at 3:2 above the text, the text must not overlay the laptops, and the hero must end inside the first screen. (Task 3, Step 5; Task 5, Step 3)
- **Form reason persistence:** `/request` must preselect "Request a laptop for a student" and show that same value after a successful submit and "Send another message". (Task 1, Step 4)
- **Header fit and old request URL:** at 1024 px the four links, toggle, and button must fit on one row without wrapping; `/donate#contact` must still scroll to the Donate form. (Task 2, Step 4)
- **Hidden-but-live pages:** after Numbers and Volunteer leave the header, both must still load from footer links. (Task 2, Step 4)

---

### Task 1: Request page, route, and form default

**Files:**
- Create: `src/pages/RequestLaptop.jsx`
- Modify: `src/App.jsx`, `src/lib/seo.js`, `src/components/ContactForm.jsx`, `scripts/generate-sitemap.mjs`
- Generated on build: `public/sitemap.xml`

**Interfaces:**
- Consumes: existing `ContactForm`, `Seo`, and `seo` exports.
- Produces: default export `RequestLaptop()`; route `/request`; `seo.request`; `ContactForm({ defaultReason = '' })`; `/request` in the generated sitemap.

- [x] **Step 1: Add the optional default reason to `ContactForm`**

  In `src/components/ContactForm.jsx`, change the signature to `export default function ContactForm({ defaultReason = '' })` and set the reason `<select>` to `defaultValue={defaultReason}`. Do not change fields, names, validation, fetch, payload, or success/reset behavior.

- [x] **Step 2: Add SEO and the route**

  In `src/lib/seo.js`, add:

  ```js
  request: {
    title: 'Request a laptop | Project Digital Divide',
    description:
      'Request a laptop for a Houston-area student from Project Digital Divide in Pearland, Texas. We have not placed any laptops yet; here is what happens after you ask.',
    path: '/request',
  },
  ```

  In `src/App.jsx`, import `RequestLaptop` and add `<Route path="/request" element={<RequestLaptop />} />` inside the `Layout` route. In `scripts/generate-sitemap.mjs`, add `{ loc: '/request', changefreq: 'monthly', priority: '0.9' }` to `staticRoutes`.

- [x] **Step 3: Create `src/pages/RequestLaptop.jsx`**

  Use `Seo` with `seo.request`, a `steps` array with the exact titles and bodies below, and a two-column open grid inside `<section className="container-content py-12 sm:py-16">`: `grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16`. No cards. Left column then right column below `lg`.

  ```js
  const steps = [
    {
      title: 'We reply by email.',
      body: 'We will write back to the email address you give us.',
    },
    {
      title: 'We ask about the student.',
      body: "Tell us the student's school and what they need a computer for. Leave student names out for now.",
    },
    {
      title: 'We check the three planned routes.',
      body: 'Finished laptops will go through Build It, Keep It workshops, school counselor referrals, or community lending. None of the three has started yet.',
    },
  ]
  ```

  Left column, in order:

  - H1 `Request a laptop` with `max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] sm:text-6xl sm:leading-[1.08]`.
  - Lead with `mt-5 max-w-xl text-lg leading-relaxed text-ink sm:text-xl`: `We have not placed any laptops with students yet. We are planning three ways to get them there, so we cannot promise a laptop or a date.`
  - H2 `What happens after you ask` with `mt-10 text-2xl font-extrabold leading-[1.1] tracking-tight sm:text-3xl`.
  - Ordered list `mt-5 border-t border-line`; each `<li>` uses `grid grid-cols-[1.5rem_1fr] gap-3 border-b border-line py-5 sm:grid-cols-[2rem_1fr] sm:gap-5`, with an `aria-hidden` number in `pt-0.5 text-sm font-extrabold tabular-nums text-brand-slate dark:text-brand-teal`, an H3 title `text-lg font-extrabold leading-snug tracking-tight text-heading`, and body `mt-1.5 max-w-xl text-base leading-relaxed text-ink`.

  Right column: `<div className="min-w-0">` with H2 `Send a request` (`text-2xl font-extrabold leading-[1.1] tracking-tight sm:text-3xl`) and `<div className="mt-6"><ContactForm defaultReason="Request a laptop for a student" /></div>`.

- [x] **Step 4: Build and browser check**

  Run: `npm run build`
  Expected: exit 0; `Generated public/sitemap.xml with 10 URLs (8 static + 2 posts)`.

  In the browser at 1440x900 and 390x844, light and dark: `/request` shows the H1, the honest lead, all three steps, "Send a request", and the form; no horizontal overflow; reason select shows "Request a laptop for a student" selected. Intercept `POST /api/submit` to return `{ "ok": true }`, submit with test values, click "Send another message", and confirm the reason select is again "Request a laptop for a student". Navigate to `/donate#contact` and confirm it still lands on the Donate form.

- [x] **Step 5: Commit**

  ```bash
  git add src/pages/RequestLaptop.jsx src/App.jsx src/lib/seo.js src/components/ContactForm.jsx scripts/generate-sitemap.mjs public/sitemap.xml
  git commit -m "feat(request): add a dedicated request a laptop page"
  ```

---

### Task 2: Header, footer, and request links

**Files:**
- Modify: `src/components/Navbar.jsx`, `src/components/Footer.jsx`, `src/pages/Donate.jsx`, `src/pages/Volunteer.jsx`

**Interfaces:**
- Consumes: route `/request` from Task 1.
- Produces: four-link header and mobile menu; footer request link to `/request`; Donate and Volunteer links that split requesting from donating.

- [x] **Step 1: Trim the header**

  In `src/components/Navbar.jsx`, set `links` to exactly: About `/about`, Curriculum `/curriculum`, Newsletter `/newsletter`, Donate `/donate`. Change both "Request a laptop" links (desktop button and mobile menu button) from `/donate#contact` to `/request`. Keep the logo, active-link styling, theme toggle, and mobile menu button unchanged. Numbers and Volunteer must not appear in the desktop row or mobile menu.

- [x] **Step 2: Update the footer request link**

  In `src/components/Footer.jsx`, change only the last entry of `footerLinks` to `{ to: '/request', label: 'Request a laptop' }`. Keep Home, About, Numbers, Curriculum, Newsletter, Volunteer, and Donate in that order.

- [x] **Step 3: Point Donate and Volunteer at the right actions**

  In `src/pages/Donate.jsx`, import `Link` from `react-router-dom`. In the Laptops row, replace the first paragraph with:

  ```jsx
  <p className={bodyClass}>
    <strong className="font-semibold text-heading">Need a laptop for a student?</strong>{' '}
    We have not placed any laptops with students yet. Read what happens after you ask, then
    send a request.
  </p>
  ```

  Change the "Request a laptop" button to `<Link to="/request" className="btn-primary">Request a laptop</Link>`. Keep "Donate laptops" as `<a href="#contact" className="btn-secondary">` and keep the "Donating laptops?" paragraph and `ContactForm` unchanged.

  In `src/pages/Volunteer.jsx`, replace the "Other ways to help" paragraph with: `Just want to donate a device? Use the contact form or email {site.email}. Need a laptop for a student? Send a request.` Link `contact form` to `/donate#contact`, keep the `mailto:` email, and link `Send a request` to `/request`, all with the existing `linkClass`.

- [x] **Step 4: Build and browser check**

  Run: `npm run build`
  Expected: exit 0.

  In the browser at 1024x768, 1440x900, and 390x844: desktop header shows exactly four text links plus theme toggle and Request button, on one row, no wrap, no overlap, header height 72 px at `md` and up, no horizontal overflow; mobile menu shows the same four links and full-width Request button. Footer shows all eight links with Request going to `/request`. Click footer Numbers and Volunteer and confirm `/numbers` and `/volunteer` load. On `/donate`, Request goes to `/request` and Donate laptops jumps to `#contact`. On `/volunteer`, `contact form` goes to `/donate#contact` and `Send a request` goes to `/request`. Direct-load `/donate#contact` and confirm the form is in view.

- [x] **Step 5: Commit**

  ```bash
  git add src/components/Navbar.jsx src/components/Footer.jsx src/pages/Donate.jsx src/pages/Volunteer.jsx
  git commit -m "feat(nav): trim header and send request links to /request"
  ```

---

### Task 3: Home hero with overlay text

**Files:**
- Create: `src/components/HomeHero.jsx`
- Modify: `src/pages/Home.jsx`, `src/index.css`

**Interfaces:**
- Consumes: `photos.kleinTrunk` from `src/data/photos.js`; existing `.container-content` and `.btn-primary`; new `.hero-scrim` class in `@layer components`.
- Produces: default export `HomeHero()` with no props; `Home` renders it as its first section. `.hero-scrim` is the desktop gradient overlay.

- [x] **Step 1: Add the scrim class**

  In `src/index.css` inside `@layer components`, add:

  ```css
  .hero-scrim {
    background: linear-gradient(
      to top,
      rgb(8 15 18 / 0.94) 0%,
      rgb(8 15 18 / 0.82) 20%,
      rgb(8 15 18 / 0.42) 46%,
      rgb(8 15 18 / 0) 70%
    );
  }
  ```

- [x] **Step 2: Create `src/components/HomeHero.jsx`**

  Render one `<section>` with this structure and exact classes/copy:

  ```jsx
  <section
    className="relative isolate overflow-hidden bg-[#0E1A1F] lg:h-[85svh] lg:min-h-[34rem]"
    aria-labelledby="home-hero-title"
  >
    <img
      src={photos.kleinTrunk.src}
      alt={photos.kleinTrunk.alt}
      width="800"
      height="531"
      fetchpriority="high"
      decoding="async"
      className="block aspect-[3/2] w-full object-cover object-center lg:absolute lg:inset-0 lg:aspect-auto lg:h-full lg:object-bottom"
    />
    <div
      aria-hidden="true"
      className="hero-scrim pointer-events-none absolute inset-0 hidden lg:block"
    />
    <div className="bg-canvas text-heading lg:absolute lg:inset-x-0 lg:bottom-0 lg:z-10 lg:bg-transparent lg:text-white">
      <div className="container-content py-7 sm:py-9 lg:pb-12 lg:pt-0">
        <h1
          id="home-hero-title"
          className="text-[clamp(2.125rem,4.5vw,4rem)] font-extrabold leading-[1.04] tracking-[-0.035em] text-heading [text-wrap:balance] lg:leading-[1.02] lg:text-white"
        >
          Free laptops for Houston students, fixed up by three high schoolers
        </h1>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-7">
          <Link
            to="/request"
            className="btn-primary lg:bg-white lg:text-[#14191C] lg:hover:bg-brand-cyan lg:focus-visible:ring-white lg:focus-visible:ring-offset-[#0E1A1F]"
          >
            Request a laptop
          </Link>
          <Link
            to="/volunteer"
            className="text-base font-semibold text-heading underline decoration-brand-teal decoration-2 underline-offset-4 transition-colors hover:decoration-brand-slate focus-visible:outline-brand-slate lg:text-white lg:decoration-white/55 lg:hover:decoration-white lg:focus-visible:outline-white"
          >
            Volunteer
          </Link>
        </div>
      </div>
    </div>
  </section>
  ```

  Imports: `Link` from `react-router-dom` and `photos` from `../data/photos`. There is no lead paragraph and no icon in the Volunteer link.

- [x] **Step 3: Replace the old hero in `src/pages/Home.jsx`**

  Import `HomeHero` and render `<HomeHero />` in place of the whole first `<section>` (including the old `Link`s and `<figure>`). Remove the now-unused `photos` import. Leave the 200 section and the rest of Home in place for Task 4. Keep `Home`'s remaining imports (`Link`, `ArrowRight`, `ArrowUpRight`) because later sections still use them.

- [x] **Step 4: Build check**

  Run: `npm run build`
  Expected: exit 0.

- [x] **Step 5: Browser check**

  At 1440x900: hero height 765 px (85% of viewport), image covers the full width and height, H1 is two lines, H1 and both actions sit inside the hero, no "See the numbers", no old lead paragraph. At 1024x768: hero 653 px, H1 two lines, all content inside the hero, photo is not cropped so the bumper and all laptop stacks show. At 1920x1080: hero 918 px, several laptop stacks remain visible above the fade, text is readable over the dark lower band. At 390x844 and 320x700: 3:2 photo sits above the text, text has no overlay, H1 wraps on the canvas, both links are visible, hero ends inside the first screen (about 516 px at 390 plus the 65 px header). Tab through the links in light and dark and confirm visible focus styles and no console errors.

- [x] **Step 6: Commit**

  ```bash
  git add src/components/HomeHero.jsx src/pages/Home.jsx src/index.css
  git commit -m "feat(home): overlay hero text on the trunk photo"
  ```

---

### Task 4: Home placement section and closing ask

**Files:**
- Modify: `src/components/WhatWeDo.jsx`, `src/pages/Home.jsx`

**Interfaces:**
- Consumes: `inventoryTotals.laptops` from `src/data/inventory.js` (new to `WhatWeDo`).
- Produces: `WhatWeDo()` with the 200 line as its first child, top-aligned grid, single route status line, and no Arduino block. `Home` no longer owns a standalone 200 section or a second CTA column.

- [x] **Step 1: Rewrite `WhatWeDo`**

  - Imports: remove `Link` and `ArrowRight`; add `inventoryTotals` from `../data/inventory`.
  - `routes`: remove the `status` field from all three items, leaving `label` and `detail` unchanged.
  - Section wrapper: `className="bg-wash py-12 sm:py-16"`.
  - First child inside `.container-content`:

    ```jsx
    <p className="text-base font-semibold leading-relaxed text-heading sm:text-lg">
      {inventoryTotals.laptops} laptops from Alvin and Klein ISD so far.
    </p>
    ```

  - Grid below: `mt-8 grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-14` (replace `lg:items-center`).
  - Left column stays H2 `How a laptop gets to a student` and the existing first sentence. Replace the last sentence with `Next: getting these to students. We're planning three ways.` so the paragraph reads: `We pick up retired laptops from school districts, clean them, check the screens, keyboards, and ports, and install light software that runs well on older machines. Next: getting these to students. We're planning three ways.`
  - Photo block stays unchanged.
  - Route rows: remove the `<p>{route.status}</p>` line; render `route.detail` directly in the right column with `text-base leading-relaxed text-ink` (drop `mt-1`). Keep the `<ul>` top border, row borders/padding, and name styling.
  - Delete the trailing `None of the three routes has placed a laptop yet.` paragraph and the whole Arduino block (`mt-10 border-t...` through the curriculum link).

- [x] **Step 2: Update `Home.jsx`**

  - Remove the standalone 200 `<section>` (the `aria-label="Laptops collected so far"` block) and the `inventoryTotals` import.
  - Render order becomes `<HomeHero />`, `<WhatWeDo />`, the newsletter section, then the closing ask.
  - Replace the closing ask's two-column grid with one left-aligned block: `<div className="container-content"><div className="max-w-2xl">...` and remove the whole "Join the bench." column. Keep H2 `Request a laptop or donate parts.`, paragraph `Have spare chargers, parts, or retired laptops? Tell us what you have, or ask for a laptop for a student.`, primary `<Link to="/request" className="btn-primary">Request a laptop <ArrowRight size={15} aria-hidden="true" /></Link>`, and secondary `<Link to="/donate" className="btn-secondary">Donate or contact us <ArrowRight size={15} aria-hidden="true" /></Link>`. Use `mt-4` on the paragraph and `mt-6` on the button row. Remove the unused `ArrowUpRight` import.

- [x] **Step 3: Build check**

  Run: `npm run build`
  Expected: exit 0.

- [x] **Step 4: Browser check**

  At 1440x900 and 1024x768: the wash section follows the hero with no gap; its first line is `200 laptops from Alvin and Klein ISD so far.`; the top of the "How a laptop gets to a student" H2 and the top of the photo differ by at most 1 px. Home text contains `Next: getting these to students. We're planning three ways.` once, and contains none of `Planned`, `None of the three routes`, `Arduino`, `See the Arduino curriculum`, or `Join the bench`. At 390x844: the 200 line sits above the H2, the grid stacks, and the closing ask is one block with both buttons. On Home, Request links go to `/request`; Volunteer links appear only in the hero and footer.

- [x] **Step 5: Commit**

  ```bash
  git add src/components/WhatWeDo.jsx src/pages/Home.jsx
  git commit -m "feat(home): simplify placement copy and closing ask"
  ```

---

### Task 5: Whole-site verification

**Files:**
- No source changes unless a defect is found; fix defects in the owning task's files.

**Interfaces:**
- Consumes: Tasks 1-4.
- Produces: a pass/fail verification record with route, viewport, and theme results.

- [x] **Step 1: Production build**

  Run: `npm run build`
  Expected: exit 0; `public/sitemap.xml` has 10 URLs (8 static + 2 posts).

- [x] **Step 2: Static audit**

  Run:

  ```bash
  grep -rnE "See the numbers|None of the three routes|Planned|Arduino|Join the bench" src/pages/Home.jsx src/components/WhatWeDo.jsx
  ```

  Expected: no matches.

  Run:

  ```bash
  grep -rn "Request a laptop" src
  ```

  Expected: every link or button labeled "Request a laptop" targets `/request`. Non-link matches are expected in `src/lib/seo.js` (page title), `src/pages/RequestLaptop.jsx` (H1), and `src/components/ContactForm.jsx` (reason option).

  Run:

  ```bash
  grep -rn 'to="/donate#contact"' src
  ```

  Expected: only the contact-form link in `Volunteer.jsx` remains; no "Request a laptop" action points there.

- [x] **Step 3: Browser sweep**

  With the dev server running, check `/` and `/request` at 1440x900, 1024x768, 768x1024, 390x844, and 320x700 in light and dark. Check `/donate`, `/volunteer`, and `/numbers` at 1440 and 390 in light.

  - No console errors and no horizontal overflow (`document.documentElement.scrollWidth <= window.innerWidth`).
  - Home at 1024 and up: hero is 85% of viewport height, image fills it, H1 and both actions are inside it; light and dark hero look identical over the photo.
  - Home below 1024: 3:2 photo above text, no overlay, hero ends inside the first viewport at 390 and 320, laptop stacks visible in the photo.
  - Home order and copy: hero, then wash section starting with the 200 line; WhatWeDo top-aligned; no "Planned", Arduino, or "Join the bench"; closing ask is one block.
  - Header: four links, toggle, Request button; mobile menu has four links and Request; footer has all eight links; Numbers and Volunteer load from the footer.
  - `/request`: H1, honest status lead, three steps, form; reason defaults to "Request a laptop for a student"; single column at 768 portrait, 390, and 320; two columns fit at 1024 and 1440.
  - `/donate`: Request goes to `/request`; Donate laptops jumps to `#contact`; `/donate#contact` direct load scrolls to the form.
  - Keyboard: Tab through header, hero, closing ask, and the Request page; focus is visible on the photo (white) and on canvas (theme focus color).
  - Visual check: view screenshots of `/` at 1440 and 390 in light, and `/request` at 1440 and 390 in light; confirm the text sits over the bumper, the fade does not hide the upper laptop stacks, and nothing overlaps.

- [x] **Step 4: Record the result**

  Report PASS or ISSUES with the build result, grep output, and viewport/theme measurements. If an issue appears, fix it in the owning task's file and rerun only the failing check. Commit any fix; do not push or deploy.

---

## Execution notes

- No test framework was added; verification is build plus browser assertions, matching the repo's existing plan convention.
- New routes and request links are all in scope; docs and handoff updates are not part of this plan unless requested separately.
