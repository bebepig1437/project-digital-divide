# Chapter 1 - Project facts, stack, routes, and pages

Part of [HANDOFF.md](../../HANDOFF.md). Section numbers match the full handoff outline.

## 2. What the project is (facts only)

Use only real facts on the site. Never invent numbers, quotes, specs, or events.

- Project Digital Divide is a student-run laptop program in Pearland, Texas. Students refurbish laptops retired by school districts and get them to Greater Houston students at no cost to families.
- Three active leads (About page, `src/data/team.js`):
  - Michelle Truong - Narrative & Workshops. Hook: "Asked Alvin ISD for retired laptops and stayed on the thread for four months."
  - Joseph Hu - Operations & Web. Hook: "Keeps the batches moving, volunteers onboarded, and this website standing."
  - Joshua de Leon - Hardware & Systems. Hook: "Runs the bench where every laptop gets checked, fixed, and tested."
  - Two inactive leads stay in `team.js` with `active: false`: Sahil Mohammed, Kaleb Wu.
- Wider circle (`src/data/contributors.js`): Evelyn Kamal (Klein ISD Outreach Lead), Rico de Leon (parent volunteer). Sponsors list is empty; the page shows a "Be our first sponsor" block.
- Partners and batches:
  - Alvin ISD - 100 Dell Latitude 3130 laptops (Intel Pentium Silver, 4 GB single-channel RAM, 128 GB SSD) and 100 Dell 65W USB-C chargers. Collected in 2026 (first batch).
  - Klein ISD - 100 Lenovo 500e Gen 3 Chromebooks and 100 Lenovo 45W USB-C chargers. Collected in December 2026 (second batch).
- Totals: 400 items from 2 school districts (200 laptops and 200 chargers).
- Pilot status: 200 laptops sourced, $12 unit cost per laptop including cleaning, devices deployed "In progress", workshops run "In progress". Inventory last updated December 23, 2026.
- Three placement models: Build It, Keep It (three-hour weekend workshops); counselor referrals through school staff; community lending (two-week loans through a library or community center).
- Bench notes (`bench` in `src/data/inventory.js`): on the Dell Latitude 3130 the team is testing Lubuntu, Linux Mint Xfce, ChromeOS, Raspberry Pi, and mini Windows 11; it checks cold boot time, memory with eight open browser tabs, Wi-Fi, trackpad, and audio. "About one in five machines needs a minor part swapped. The rest need software."
- Value figures (estimates from resale and retail checks, not appraisals). Totals show the low end of each estimate: **$9,500 used value** and **$27,000 retail replacement value**.

| Inventory card (`inventoryCards`) | Count | Very used total (each) | Retail replacement (each) |
| --- | --- | --- | --- |
| Dell Latitude 3130 (Alvin ISD) | 100 | $4,000 ($40 each) | $14,000 ($140 each) |
| Lenovo 500e Gen 3 Chromebook (Klein ISD) | 100 | $4,500 ($45 each) | $10,000 ($100 each) |
| USB-C chargers: 100 Dell 65W + 100 Lenovo 45W | 200 | $1,000 ($5 each) | $3,000 ($15 each) |
| **Total, 400 items** | | **$9,500** | **$27,000** |

  - The earlier published ranges were $9,500-$14,500 (used) and $27,000-$36,500 (retail). The team chose to show only the lower ends.
  - The `valueNotes` behind the "How we estimated these values" accordion still quote market bands ($60-$90 single listings, $40-$65 lot band, $5-$8 bulk chargers, $9-$19 single listings) as explanation, not as card totals.
  - The charger code note (`24SOL9b`) was removed from `inventory.js` and the site in the clean workshop pass.
  - The figures are pending a team decision: the review notes a separate valuation chat with wider ranges and `$12` flagged as an early rough figure (open item in chapter 5 and `HANDOFF.md`).
- Newsletter posts (Markdown in `src/content/posts/`):
  - `klein-isd-pickup.md` - "Our Second Batch: Klein ISD", 2026-12-20, status "Collected", cover `/news/klein-pickup-1.jpg`.
  - `welcome.md` - "Welcome to Project Digital Divide", 2026-06-13, status "First batch", cover `/bench-joshua.jpg`, includes the hand truck photo.
- Curriculum page (`/curriculum`, `src/data/curriculum.js`): eight weekly Arduino workshops, 60 minutes each, built for pairs sharing one Arduino Uno kit (facts shown: 8 weekly workshops, 60 min each session, 2 students per kit, 1 Arduino Uno kit per pair). Four safety rules: USB power only; unplug before you wire (never connect 5V straight to GND); every LED needs a 220Ω resistor; one micro servo per Arduino and quiet buzzers. Weeks, all 60 minutes: 1 Blink & Secret Signals; 2 Two-Player Trivia Lockout Buzzer; 3 Spy Laser Tripwire Alarm; 4 Secret Knock Vault Gate; 5 Alien Light Theremin & Retro Sound FX; 6 Arcade Reflex: Stop the Light; 7 Guided Remix Hackathon Sprint; 8 Demo Day Planning & Prep. The Week 12 capstone is "Demo Day & Arcade Showcase", 90 minutes. The page also shows a 60-second pitch frame (four fill-in lines) and instructor notes per week. Keep these facts as written unless the team supplies a new curriculum.
- Fiscal sponsor: HCB (https://hackclub.com/hcb). The Donate page and footer say "fiscally sponsored by HCB." The project is **not** itself a 501(c)(3), so the JSON-LD in `index.html` does not declare `nonprofitStatus` (removed in `a9c7065`).
- Social: Instagram https://www.instagram.com/projectdigitaldivide/ ; GitHub https://github.com/projectdigitaldivide/website ; Amazon wishlist link in `src/config.js` (`donate.wishlistUrl`) and on `/donate`. The contact section (`id="contact"`) is on `/donate`.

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
- Deploy: Vercel. The Vercel project is connected to `projectdigitaldivide/website`, production branch `main`. A push or merge to `main` starts a Production build (`npm run build`, output `dist/`). Live at https://www.projectdigitaldivide.org; the apex https://projectdigitaldivide.org returns HTTP 308 to `www`. Details and troubleshooting are in `HANDOFF.md` ("Hosting, domain, and deployment").
- `vercel.json` rewrites every path except `/api/*` to `/index.html` (single-page app). Note: this means an unknown URL such as `/nope` returns HTTP 200 with the 404 page and a `noindex` meta tag, not HTTP 404.
- Commands:

```bash
npm install
npm run dev       # Vite dev server, default http://localhost:5173
npm run build     # runs scripts/generate-sitemap.mjs, then vite build to dist/
npm run preview
```

- The build refreshes `public/sitemap.xml` first: 7 static routes (`/`, `/about`, `/curriculum`, `/newsletter`, `/numbers`, `/volunteer`, `/donate`) plus every post that has a `date` (currently 2 posts, 9 URLs total). `/hardware` is not listed; it redirects to `/numbers` in the app.
- `README.md` is older than this redesign (its file tree and data notes are partly out of date). This handoff is the current reference.

## 4. Routes and pages

| Route | Page file | Title | Purpose |
| --- | --- | --- | --- |
| `/` | `src/pages/Home.jsx` | Project Digital Divide \| Student-Run Laptop Program in Pearland, TX | Hero, impact stats, what we do + three routes, latest 2 posts, action footer |
| `/about` | `src/pages/About.jsx` | About \| Project Digital Divide | Header, framed photo strip (each photo opens a viewer), first-meeting video feature, glass leader cards, wider circle, school staff quote |
| `/curriculum` | `src/pages/Curriculum.jsx` | Curriculum \| Project Digital Divide | Eight-week Arduino workshop: hero + facts + quick links, safety rules, week overview, week-by-week explorer, Demo Day capstone, closing contact |
| `/newsletter` | `src/pages/Newsletter.jsx` | Newsletter \| Project Digital Divide | Featured post plus earlier posts |
| `/newsletter/:slug` | `src/pages/NewsletterPost.jsx` | `<Post title>` \| Project Digital Divide | Article page (Markdown); unknown slug shows "Post not found" with noindex |
| `/numbers` | `src/pages/Numbers.jsx` | Numbers \| Project Digital Divide | 4-stat summary, inventory cards (photo or bench drawing), OS notes from the bench, where it came from, value-method accordion |
| `/hardware` | redirect in `src/App.jsx` | - | `<Navigate to="/numbers" replace />`; old links and bookmarks land on Numbers |
| `/volunteer` | `src/pages/Volunteer.jsx` | Volunteer \| Project Digital Divide | Bench photo, role labels, volunteer form with required role radio options |
| `/donate` | `src/pages/Donate.jsx` | Donate \| Project Digital Divide | Three ways to help plus the "Send us a note" contact section (`#contact`) with the contact form |
| `*` | `src/pages/NotFound.jsx` | Page not found \| Project Digital Divide | 404 page with noindex and links to Home, Numbers, Donate |

Global chrome (`src/components/Layout.jsx`): skip link ("Skip to content"), sticky `Navbar`, `<main id="main">`, `Footer`, and the fixed `.grain` overlay. `ScrollToTop` scrolls to the top on route change, or to the element named by a hash (for example `/donate#contact` from the volunteer page). There is **no global contact section**: the contact form lives only on `/donate`, in the section with `id="contact"`; links elsewhere point to `/donate#contact`. The footer is navigation, blurb, socials, and copyright only.

`Navbar`: text links Home, About, Curriculum, Newsletter, Numbers, Donate; then the theme toggle and the Volunteer button (`.btn-primary`). The full horizontal nav shows from `lg` (1024 px) up; below `lg` it is a hamburger menu with the same links and a full-width Volunteer button. The active link is plain semibold heading text with a 2px accent underline (`decoration-brand-accent decoration-2`, offset 7px on desktop and 4px in the mobile menu), with no pill background; inactive links are `text-ink` and hover to `text-heading`. The mobile menu button is `rounded-lg`; the theme toggle hovers to `bg-wash`. The header is sticky with `border-b border-line bg-canvas/85 backdrop-blur-md`.

`Footer`: light `bg-brand-navyDeep` (`#1F3F52`) with white text and no top border (it sits directly under the navy Home action block and is a slightly deeper navy) / dark `bg-[#0B171B]` with `#E7ECEE` and `border-t border-line`; social icon buttons are `rounded-lg border-white/25`; links Home, About, Curriculum, Newsletter, Numbers, Volunteer, Donate; email/Instagram/GitHub icons; "Fiscally sponsored by HCB."; copyright and "Pearland, Texas · Houston area". No form.

**Home (`/`) - five sections**

1. **Hero** (plain canvas, no wash band, no accent bar, no panel behind the photo; `BirdPets` perched on the h1 inside the section, colored `text-brand-accent`): h1 "Good laptops, back in students' hands.", lead paragraph, buttons "Volunteer" (`/volunteer`, `.btn-primary`) and "See the numbers" (`/numbers`, `.btn-secondary`). Right: `photo-frame` with `/news/klein-pickup-2.jpg` (team with loaded car, caption inside the frame). `BirdPets` query params are unchanged: `?birds=1..8`, `?birds-seed=N`, `?birds-debug-pads`.
2. **Impact bar**: `StatGrid` as an open row with four items (400 items collected, 200 laptops sourced, 2 school districts, $12 unit cost per laptop), all top-aligned, no cards or boxes: 2 columns on mobile and 4 from `sm`, with hairline dividers (`sm:divide-x sm:divide-line`; on mobile, odd items get a left border and items 3-4 a top border). Values are charcoal `text-heading` (light) / near-white (dark) in `font-display font-extrabold tabular-nums`; labels are `text-muted`.
3. **What we do + three routes** (`WhatWeDo` component, wash band): `photo-frame` `/photos/joshua-working-laptop.jpg` on the left; on the right h2 "From pickup to a student's desk", a paragraph, h3 "Three ways to place a laptop", and three route cards (Build It, Keep It / Counselor referrals / Community lending).
4. **Latest from the newsletter**: heading + "All posts" link, then two `.photo-frame` post cards from `posts.slice(0, 2)` (Klein: `klein-pickup-1.jpg`; Welcome: `bench-joshua.jpg`), each with date, status tag, title, excerpt, and "Read the article" pinned to the bottom.
5. **Action footer**: the one bold dark block on the site - full-width `bg-brand-navy` (`#2D556E`) with white text and two translucent cards side by side (`rounded-[10px] border border-white/15 bg-white/[0.06]`) - "Join the bench." with a white-background/navy-text Volunteer button to `/volunteer`; "Donate parts or request a laptop." with an outlined-white "Donate or contact us" button to `/donate`. Both buttons use an accent focus ring with `ring-offset-brand-navy`. In dark mode the block stays navy `#2D556E` against canvas `#0E1B1F`.

Removed from Home in the clean workshop pass: the "The ledger" section (`GlassImpactLedger`), the separate mission checklist, the 8-photo roll (`homeGallery`), "Where the hardware comes from", and the contact form. The "most sections repeat the stats/photo" issue is gone: there is one stat block, and the Klein post card no longer repeats the hero photo.

**About (`/about`) section order**

1. Header: h1 "Three students, one bench, two districts.", two intro paragraphs (no accent bar or kicker).
2. Framed three-photo strip (`aboutGallery`: Michelle with laptops, Joshua coffee break, Joseph with stacks), `aspect-[4/5]` `.photo-frame` figures with captions inside; the first and third use `.tilt-l` / `.tilt-r` (1-degree tilt on wider screens, straightens on hover, no tilt under 640 px or reduced motion). Each photo is a button (zoom-in cursor, expand chip, `aria-haspopup="dialog"`) that opens the `PhotoGallery` viewer: a native glass `<dialog>` with the photo, caption, Previous / `1 / 3` / Next, and close; ArrowLeft/ArrowRight step with wrap, Esc/backdrop/close closes, and focus returns to the opening photo button (chapter 2, section 6.5).
3. First-meeting video: wash band (neutral light gray / dark lifted slate), two-column feature. Left: h2 "First meeting, 2026.", short blurb, link to `/newsletter` (`.link-accent`). Right: `.photo-frame` holding `<video>` with `controls`, `playsInline`, `preload="metadata"`, poster `/media/first-meeting-poster.jpg`, a centered navy play button overlay (dark: accent teal with dark text; scrim `bg-[#0E1B1F]/25`) that calls `play()` and hides while playing (`onPlay`/`onPause`/`onEnded`), and the figcaption "First meeting, 2026." (chapter 4, section 9.4).
4. `TeamGrid` ("Three leads, one bench.", no accent bar): 3-column portrait grid of active leads (`rounded-[10px]` cards, `hover:shadow-md`, photo `aspect-[4/5]` in a `rounded-[6px]` frame, neutral `.role-pill` focus, name, one-sentence `hook`, "Read more +"). Clicking a card (whole card is a button with `aria-haspopup="dialog"`) opens one native `<dialog class="leader-dialog">` with the full bio and the "Show baby photo" toggle (`aria-pressed`, swaps the photo and alt text, label changes to "Show current photo"). Close button "Close bio", backdrop click, and Esc close it; focus returns to the card button. Inactive leads are filtered out.
5. `WiderCircle`: "Outreach & volunteers" (two contributor cards with 1:1 framed photos and identical borders, neutral role label (`.role-pill`), name, contribution) and "Districts & sponsors" (two partner cards with logo, name, note, "Collected" tag; then sponsors or the "Be our first sponsor" card).
6. `Testimonials` ("What school staff say"): one quote from Heather Brown, Executive Director of Technology Services, Alvin ISD (`aboutTestimonials` in `src/data/testimonials.js`); the component stacks more items if a second district sends one.

**Curriculum (`/curriculum`) section order** (added in `eb43dda`; moved to the neutral palette in `d14f29e`)

1. Hero (plain canvas, no wash band or accent bar): h1 "Eight weeks, one Arduino, built in pairs.", lead paragraph, `.photo-frame` holding the inline SVG bench art (`HeroBenchArt`) on a `bg-wash` mat (caption "One Arduino Uno per pair. USB power only."), a four-cell fact row (`rounded-[10px] border border-line`), and `.link-accent` quick links `#safety`, `#overview`, `#weeks`, `#capstone` with small accent dots.
2. Safety rules (`#safety`, wash band): h2 "Four rules before you plug in" and four cards (`safetyRules`) with `SafetyIcon`: USB power only; Unplug before you wire; Every LED needs a resistor; One servo, quiet buzzers.
3. Eight weeks at a glance (`#overview`): signal-path list of the 8 week buttons plus the Week 12 capstone row; the selected week is highlighted (`aria-pressed`). Clicking a week selects it, sets `#week-N` with `replaceState`, and scrolls to `#weeks`.
4. Inside each workshop (`#weeks`): h2 "Inside each workshop" and `WeekExplorer` with 8 tabs (`role="tablist"`; sticky vertical list from `lg`, horizontal scrolling row on phones; arrow keys and Home/End wrap) and one visible panel per selected week: week dot, "Week N", minutes tag, title, "Big idea", `WeekArt`, materials chips and optional note, agenda bar and list (`Agenda`), "Step by step" steps with `CodeBlock` editors (Copy button; "Copied" status), optional "Pick a track" cards, mission cards (Week 7: four with `MissionArt`), the 60-second pitch frame when present, "Instructor notes", and Previous/Next week buttons.
5. Demo Day capstone (`#capstone`, wash band): "Capstone · Week 12" pill, h2 "Demo Day & Arcade Showcase", big idea, materials chips, 90-minute agenda, `WeekArt art="capstone"` figure, and the pitch frame.
6. Closing: "Bring this workshop to your school." with Volunteer (`/volunteer`, primary) and "Talk to us" (`/donate#contact`, secondary).

Page styles live in `src/components/curriculum/curriculum.css` (dot texture, signal wire, week tabs, week panel enter) and `curriculum-art.css` (`.ca-*` token fills and strokes, small fixed LED/resistor colors, and LED/beam/wave/glow motion, stopped under reduced motion). The page uses the neutral tokens and shared classes (`.photo-frame`, `.role-pill`, `.status-tag`, `.link-accent`): cards are `rounded-[10px] border border-line`, chips are `rounded-md`, code blocks are `bg-heading text-canvas`, and `brand-navy` (light) / `brand-accent` (dark) is limited to small accents and art linework. The legacy brand keys, 1.5px borders, pill chips, offset shadows, `.curriculum-tape`, `hero-wash`, `accent-bar`, and `--c-frame-shadow` are gone from the page; see chapter 2, section 6.7.

**Newsletter (`/newsletter`)**: header (plain canvas with `border-b border-line`; no accent bar or kicker), featured post (newest: framed cover with caption inside, date, status tag, title, excerpt, "Read the article"), then "Earlier posts" rows with thumbnail, date, tag, title, excerpt, "Read".

**Newsletter post (`/newsletter/:slug`)**: "All posts" back link, date, status tag, h1, excerpt, cover image in a `.photo-frame` (skipped if the same image path appears in the body), Markdown body with `.prose-pdd` styling (article figures use the same photo frame), footer with "Back to all posts" and a "Read next" link.

**Numbers (`/numbers`) section order** (renamed from Hardware)

1. Header (plain canvas, no wash band or accent bar): h1 "Numbers", summary line (400 items, 200 laptops and 200 chargers from two districts), "Last updated December 23, 2026".
2. Summary: `StatGrid` with 400 items collected, 200 laptops sourced, 2 school districts, and devices deployed "In progress" (compact value).
3. "What we collected": three inventory cards from `inventoryCards` (`lg:grid-cols-3`), each with a `.photo-frame` (the chargers card shows the `ChargerArt` bench line drawing while its `photo` is `null`, with the caption "Bench drawing: coiled Dell 65W and Lenovo 45W USB-C chargers. Photo coming soon."), district and count, name, spec chips, status tag, conservative used value with `each`, and the retail reference. Dell card photo `/photos/laptop-stacks.jpg`; Lenovo card photo `/news/klein-pickup-3.jpg`; chargers card photo `null` (bench drawing). The section lead reads "One card per model, with a real photo where we have one and a drawing where the photo is still to come. Values are low-end estimates, not appraisals." A line below states the totals: $9,500 used value, $27,000 retail replacement.
4. "OS notes from the bench" (wash band, neutral light gray / dark lifted slate): Dell Latitude 3130 spec chips, two cards - "Operating systems in testing" (Lubuntu, Linux Mint Xfce, ChromeOS, Raspberry Pi, mini Windows 11, each with an "In testing" tag) and "What we check" (cold boot time, memory with eight open browser tabs, Wi-Fi, trackpad, audio) plus the one-in-five parts note.
5. "Where it came from": two batch cards (Alvin ISD, Klein ISD with logo, model, detail, "Collected" tag, date) beside a framed photo of `/photos/alvin-pickup-hand-truck.jpg` ("Moving the first stacks of Dell Latitude 3130s through the front hall."), and a text link "Read the Klein ISD pickup story" to `/newsletter/klein-isd-pickup`.
6. "How we estimated these values": a single `<details>` accordion containing `basisNote`, the two `valueTotals` blocks ($9,500 realistic cash value, $27,000 retail replacement value), the three `valueNotes` rows (eBay fees and shipping, charger resale, grant and in-kind value), and the totals line.

Removed from the old Hardware page: the charger code note (`24SOL9b`), the separate breakdown table, the "Why the used range is tight" wall, the photo log, and the closing link section. The `/hardware` URL redirects to `/numbers`.

**Volunteer (`/volunteer`)**: header (plain canvas with `border-b border-line`, no accent bar) "Join the team" and lead. Two-column body: left - `.photo-frame` `/photos/michelle-laughing.jpg` ("A lighter moment during a build session."), h2 "Where you can help", four neutral role labels (`.role-pill`: Hardware Bench, Workshops, Outreach, Website), a paragraph, and "Other ways to help" with links to `/donate#contact`, email (with `[overflow-wrap:anywhere]`), and `/donate`. Right - `rounded-[10px]` form card with plain labeled fields (name, email, grade, school, parent/guardian email, availability), a required radio option group "Where would you like to help?" (`rounded-lg` options; `name="interest_area"`, values `Hardware Bench`, `Workshops`, `Outreach`, `Website`; selected = navy with white text, dark = accent with dark text) with a helper hint for the selected role, skills & experience textarea, honeypot `_gotcha`, error line, and submit button "Count me in" (no paper-plane icon). Success card "Thanks — we got it." with "Send another". No "About you" / "Your help" legends, no hairline bullet lists. The footer contact section is not on this page.

**Donate (`/donate`)**: header (plain canvas with `border-b border-line`, no accent bar) "Donate" and lead. Three `rounded-[10px]` option cards side by side (`lg:grid-cols-3`, equal height, buttons pinned to the bottom):

1. "Chip in for parts": `.photo-frame` `/photos/alvin-pickup-trunk.jpg`, neutral chips (`rounded-md`) `$5 charger`, `$15 battery`, `$25 SSD`, note "Gifts go through our fiscal sponsor, Hack Club Bank (HCB).", and a primary button. If `donate.hcbUrl` in `src/config.js` is set, the button reads "Chip in through HCB" and opens that URL in a new tab; while it is `null`, the button reads "Email us to chip in" and opens a mailto to `site.email` with subject "Chip in for parts".
2. "Amazon wishlist": copy, neutral chips (`rounded-md`: Chargers, Batteries, SSDs, Cleaning supplies), button "Open the wishlist" to `donate.wishlistUrl`.
3. "Donate laptops or drop-off": copy, neutral chips (`rounded-md`: Model, Count, Pickup location), email link (`.link-accent` with `[overflow-wrap:anywhere]`), secondary button "Go to the contact form" (`#contact`).

Below the cards, `section#contact` (wash band): h2 "Send us a note", paragraph with the wishlist link, "fiscally sponsored by HCB" line (linking https://hackclub.com/hcb), email link, and `<ContactForm />` (name, email, reason, message, button "Send message", success state "Thanks for reaching out.", "Want to help on the bench? Volunteer" link to `/volunteer`).

**Not found (`*`)**: h1 "That page isn't here." directly at the top (no accent bar), one line of copy, buttons Home (`.btn-primary`), Numbers, and Donate (`.btn-secondary`). `noindex`, no canonical.
