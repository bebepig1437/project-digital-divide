# Chapter 1 - Project facts, stack, routes, and pages

Part of [HANDOFF.md](../../HANDOFF.md). Section numbers match the full handoff outline.

## 2. What the project is (facts only)

Use only real facts on the site. Never invent numbers, quotes, specs, or events.

- Project Digital Divide is a student-run laptop program in Pearland, Texas. Students refurbish laptops retired by school districts and get them to Greater Houston students at no cost to families.
- Three active leads (About page, `src/data/team.js`):
  - Michelle Truong - Narrative & Workshops
  - Joseph Hu - Operations & Web
  - Joshua de Leon - Hardware & Systems
  - Two inactive leads stay in `team.js` with `active: false`: Sahil Mohammed, Kaleb Wu.
- Wider circle (`src/data/contributors.js`): Evelyn Kamal (Klein ISD Outreach Lead), Rico de Leon (parent volunteer). Sponsors list is empty; the page shows a "Be our first sponsor" block.
- Partners and batches:
  - Alvin ISD - 100 Dell Latitude 3130 laptops (4 GB RAM) and 100 Dell 65W USB-C chargers. Collected in 2026 (first batch).
  - Klein ISD - 100 Lenovo 500e Gen 3 Chromebooks and 100 Lenovo 45W USB-C chargers. Collected in December 2026 (second batch).
- Totals: 400 items from 2 school districts (200 laptops and 200 chargers).
- Pilot status: 200 laptops sourced, $12 unit cost per laptop including cleaning, devices deployed "In progress", workshops run "In progress". Inventory last updated December 23, 2026.
- Three placement models: Build It, Keep It (three-hour weekend workshops); counselor referrals through school staff; community lending (two-week loans through a library or community center).
- Value figures (estimates from resale and retail checks, not appraisals). Totals show the low end of each estimate: **$9,500 used value** and **$27,000 retail replacement value**.

| Item (100 units each) | Very used (eBay / surplus) | Brand new (retail ref.) |
| --- | --- | --- |
| Dell Latitude 3130 (4 GB RAM) | $4,000 ($40 each) | $14,000 ($140 each) |
| Lenovo 500e Gen 3 Chromebook | $4,500 ($45 each) | $10,000 ($100 each) |
| Lenovo 45W USB-C charger | $500 ($5 each) | $1,500 ($15 each) |
| Dell 65W USB-C charger | $500 ($5 each) | $1,500 ($15 each) |
| Total, 400 items | $9,500 | $27,000 |

  - The earlier published ranges were $9,500-$14,500 (used) and $27,000-$36,500 (retail). The team chose to show only the lower ends. The "Why the used range is tight" notes still quote market bands ($60-$90 single listings, $40-$65 lot band, $5-$8 bulk chargers, $9-$19 single listings) as explanation, not as table numbers.
  - The charger code `24SOL9b` is documented in `chargerCodeNote`: it is not a standard Lenovo retail part number; it is likely a batch, date, or warehouse code.
- Newsletter posts (Markdown in `src/content/posts/`):
  - `klein-isd-pickup.md` - "Our Second Batch: Klein ISD", 2026-12-20, status "Collected".
  - `welcome.md` - "Welcome to Project Digital Divide", 2026-06-13, status "First batch".
- Fiscal sponsor: HCB (https://hackclub.com/hcb). The footer and contact section say "fiscally sponsored by HCB." The project is not itself a 501(c)(3), so the JSON-LD in `index.html` does not declare `nonprofitStatus` (removed in `a9c7065`).
- Social: Instagram https://www.instagram.com/projectdigitaldivide/ ; GitHub https://github.com/projectdigitaldivide/website ; the Amazon wishlist link is in the contact section (id `contact`).

## 3. Stack, commands, deploy

- React 18.3 + Vite 5.4 + Tailwind CSS 3.4 (plain JavaScript/JSX, no TypeScript).
- React Router 6 (client-side routing), react-helmet-async (page head), react-markdown + remark-gfm (newsletter posts), lucide-react (icons).
- Forms: `api/submit.js` is a Vercel serverless function that emails contact and volunteer form submissions through Resend. In dev, `vite.config.js` has a middleware that mounts the same handler on `POST /api/submit`. Both forms include a hidden honeypot field named `_gotcha`.
- Environment (`.env.example`):
  - `RESEND_API_KEY` (required for forms; without it the handler returns HTTP 500 "Email service is not configured.")
  - `TO_EMAIL` (optional; code default and `.env.example` value: `josephbhu2010@gmail.com`)
  - `FROM_EMAIL` (optional; default `Project Digital Divide <onboarding@resend.dev>`; `.env.example` suggests `Project Digital Divide <team@projectdigitaldivide.org>` after the domain is verified on Resend)
  - While using Resend's sandbox sender, `TO_EMAIL` must match the Resend account owner email.
- Repo: https://github.com/projectdigitaldivide/website (org `projectdigitaldivide`; transferred from `bebepig1437/project-digital-divide`, whose URL redirects). Default branch: `main`; the only branch on GitHub today.
- Deploy: Vercel. The Vercel project is connected to `projectdigitaldivide/website`, production branch `main`. A push or merge to `main` starts a Production build (`npm run build`, output `dist/`). Live at https://www.projectdigitaldivide.org; the apex https://projectdigitaldivide.org returns HTTP 308 to `www`. After the repo transfer on December 23, 2026, the project needed a reconnect and a new push: empty commit `16c56cf` triggered the first Production deploy of the new design (15:08:49 UTC), and the live site updated at 15:09:03 UTC. Details and troubleshooting are in `HANDOFF.md` ("Hosting, domain, and deployment").
- `vercel.json` rewrites every path except `/api/*` to `/index.html` (single-page app). Note: this means an unknown URL such as `/nope` returns HTTP 200 with the 404 page and a `noindex` meta tag, not HTTP 404.
- Commands:

```bash
npm install
npm run dev       # Vite dev server, default http://localhost:5173
npm run build     # runs scripts/generate-sitemap.mjs, then vite build to dist/
npm run preview
```

- The build refreshes `public/sitemap.xml` first: 5 static routes plus every post that has a `date` (currently 2 posts, 7 URLs total).
- `README.md` is older than this redesign (its file tree and data notes are partly out of date). This handoff is the current reference.

## 4. Routes and pages

| Route | Page file | Title | Purpose |
| --- | --- | --- | --- |
| `/` | `src/pages/Home.jsx` | Project Digital Divide \| Student-Run Laptop Program in Pearland, TX | Opening, mission, ledger, bench and placement, photo roll, districts, latest posts, volunteer call |
| `/about` | `src/pages/About.jsx` | About \| Project Digital Divide | Team, photo strip, first-meeting video, leads, wider circle, school staff quotes |
| `/newsletter` | `src/pages/Newsletter.jsx` | Newsletter \| Project Digital Divide | Featured post plus earlier posts |
| `/newsletter/:slug` | `src/pages/NewsletterPost.jsx` | `<Post title>` \| Project Digital Divide | Article page (Markdown); unknown slug shows "Post not found" with noindex |
| `/hardware` | `src/pages/Hardware.jsx` | Hardware \| Project Digital Divide | Value summary, breakdown table, value notes, districts, photo log |
| `/volunteer` | `src/pages/Volunteer.jsx` | Volunteer \| Project Digital Divide | Interest areas and volunteer form |
| `*` | `src/pages/NotFound.jsx` | Page not found \| Project Digital Divide | 404 page with noindex and links to Home, Hardware, Newsletter |

Global chrome (`src/components/Layout.jsx`): skip link ("Skip to content"), sticky `Navbar`, `<main id="main">`, `Footer`, and the fixed `.grain` overlay. `Layout` hides the contact section (Footer's `showContact` prop) on `/volunteer` because that page has its own form. `ScrollToTop` scrolls to the top on route change, or to the element named by a hash (for example `/#contact` from the volunteer page). There is no `/contact` route; contact lives in the section with `id="contact"` that sits above the footer on every page except `/volunteer`.

**Home (`/`) section order**

1. Hero: kicker "Pearland, Texas · Student-run", h1 "Project Digital Divide", intro paragraph, buttons "Volunteer" and "See what we've collected", photo `/news/klein-pickup-2.jpg` with mono caption, four stats (400 items, 200 laptops, 2 districts, $12). `BirdPets` birds perch on the h1 inside the hero (`containerRef` = section, `landmarkRef` = h1). Query params: `?birds=1..8`, `?birds-seed=N`, `?birds-debug-pads`.
2. Mission: "Laptops sit in closets while students go without. We connect the two." with a "What we do" checklist.
3. `GlassImpactLedger` ("The ledger"): four figure cards (Items collected 400, Laptops sourced 200, School districts 2, Unit cost per laptop $12), the "What the 400 items are worth" block ($9,500 / $27,000 with `basisNote` and a link to `/hardware`), and Pilot status rows (Devices deployed, Workshops run, both "In progress").
4. `HardwareAcceptanceMatrix`: "From pickup to a student's desk" with `/bench-joshua.jpg` and the three placement models.
5. Photo roll: "Pickups, stacks, and late nights." with 8 photos from `homeGallery` in a 12-column grid (first two large 7/5 spans, then six at 6 or 4 spans).
6. "Where the hardware comes from": both districts with logos, model, detail, "Collected" tags.
7. "Latest from the newsletter": the two newest posts.
8. Closing call to action: "We need hands on the bench." with Volunteer and Contact us buttons.
9. Contact section (`id="contact"`) + footer.

**About (`/about`) section order**

1. Header: kicker "About", h1 "Three students, one bench, two districts.", two intro paragraphs.
2. Three-photo strip (`aboutGallery`: Klein warehouse, Michelle with laptops, Joshua coffee break).
3. First-meeting video: `public/media/first-meeting.mp4` with poster `public/media/first-meeting-poster.jpg`, in a `<figure>` with the caption "First meeting, 2026." (chapter 4, section 9.4).
4. `TeamHorizonExpander` ("Three leads, one bench."): alternating photo/text rows for active leads, with a "Show baby photo" toggle per lead. Inactive leads are filtered out.
5. `WiderCircle`: "Outreach & volunteers" (contributor cards) and "Districts & sponsors" (partner rows with logos and status tags, then sponsors or the "Be our first sponsor" block).
6. `Testimonials` ("What school staff say"): two quotes from Heather Brown, Executive Director of Technology Services for Alvin ISD (`aboutTestimonials` in `src/data/testimonials.js`).

**Newsletter (`/newsletter`)**: header, featured post (newest: large image, date, status tag, title, excerpt, "Read the article"), then "Earlier posts" rows with thumbnail, date, tag, title, excerpt, "Read".

**Newsletter post (`/newsletter/:slug`)**: "All posts" back link, date, status tag, h1, excerpt, cover image (skipped if the same image path appears in the body), Markdown body with `.prose-pdd` styling, footer with "Back to all posts" and a "Read next" link.

**Hardware (`/hardware`) section order**

1. Header: kicker "Hardware", h1 "What we've collected.", summary line, "Last updated December 23, 2026".
2. Value summary (wash band): two blocks, "Realistic cash value" $9,500 ("Very used / district-surplus resale") and "Retail replacement value" $27,000 ("Brand new / sealed retail replacement"), then `basisNote` (both totals are the low end of each estimate; estimates, not appraisals).
3. Breakdown by item: table with 4 item rows (low-end total plus per-unit figure for used and retail) and a totals row ($9,500 / $27,000). Intro reads "100 units of each item. Each figure is the low-end total for all 100 units." The table scrolls horizontally inside an `overflow-x-auto` wrapper on small screens (`min-w-[640px]`).
4. "Why the used range is tight": three notes (eBay fees, charger resale, grant vs. cash value) and the charger code note.
5. "Where it came from": two batch rows with logos, models, details, "Collected" tags, dates.
6. "Photo log": 4 photos (`hardwareGallery`) in a two-column grid with mono captions.
7. Closing links: "Read the Klein ISD pickup story" and "Volunteer".
8. Contact section + footer.

**Volunteer (`/volunteer`)**: header "Join the team"; left column lists the five interest areas (Hardware testing & bench setup; Build It, Keep It workshop mentoring; School district outreach & partnerships; Software tracking tools & data logging; Wherever the team needs help), notes about under-18 waivers and other ways to help; right column is the form: name, email, grade, school, parent/guardian email, availability, interest area (select), skills & experience, honeypot, Send button. Success and error states are built in. The footer contact section is hidden on this page.
