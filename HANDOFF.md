# Project Digital Divide - Website Handoff

Last updated: December 23, 2026 (after the "Clean Workshop" pass, its neutral palette revision, the 390 px light and dark visual reviews, the curriculum page, the live-domain check, the curriculum neutral palette pass, that page's browser check at 390 and 1440 px, and the dark-mode code block fix)

- Repo: https://github.com/projectdigitaldivide/website (owner: `projectdigitaldivide` organization, public)
- Live site: https://www.projectdigitaldivide.org (canonical host). https://projectdigitaldivide.org redirects (HTTP 308) to `www`.
- Hosting: Vercel. The project is connected to `projectdigitaldivide/website`, production branch `main`.
- Team: Michelle Truong, Joseph Hu, Joshua de Leon - Pearland, Texas
- Contact: projectdigitaldivide.org@gmail.com

This is the handoff for the website. Read it before changing anything. It is the master reference for the whole site: what the project is, how the code is organized, where it is hosted, how to deploy it, how to edit every kind of content, the design and SEO rules, the media files, what was checked, what is still open, and the current git history.

## Chapters

1. [Project facts, stack, routes, and pages](docs/handoff/01-project-and-pages.md)
2. [Design direction ("Clean Workshop") and design system](docs/handoff/02-design-and-system.md)
3. [Editing content and data, and SEO](docs/handoff/03-data-and-seo.md)
4. [Photos, media, and the first-meeting video](docs/handoff/04-photos-and-video.md)
5. [Work history, checks, open items, conventions, file map](docs/handoff/05-history-checks-open-items.md)

## Current state at a glance (December 23, 2026)

| Item | Value |
| --- | --- |
| Default branch on GitHub | `main` - holds the December design passes, the SEO fixes, the first-meeting video, the hand truck photo, the Search Console token, these docs, the clean workshop pass, its neutral palette revision, and the neutral Curriculum page |
| Latest state | The clean workshop pass, its neutral palette revision, the dark-mode and 390 px review fixes, the curriculum page, the curriculum neutral palette pass, and the dark-mode code block fix are on `main` (latest code commit: `fix(curriculum): keep code blocks dark in dark mode`, on `7911eea`). Docs are updated separately (latest docs commit: `docs(handoff): record the curriculum dark-mode code block fix`). The live site serves `7911eea` and matches a local build of `main` (see Production deployment and Checks). The neutral page was browser-checked on the local dev server at 1440 and 390 px in both themes, and the dark-mode code block fix was browser-checked at 1440 px. See the changelog. |
| Branches on GitHub | `main` only. Session working branches, including `freebuff/5d956d327c560313e63e9e05` and `freebuff/1ee9c8d570a6b5ee50db09bd`, were merged and deleted on December 23, 2026 |
| Pull requests | PR #1 through PR #4 merged. No open PRs. |
| Production deployment | Vercel production deploy for `7911eea` created 2026-12-23 22:16:53 UTC, status `success` (GitHub deployment `8805084731`); it serves the clean workshop pass + neutral revision, the Curriculum page, the curriculum neutral palette pass, and the dark-mode code block fix. Earlier: `d14f29e` at 21:13:40 UTC (deployment `8803735495`), `eb43dda` at 20:41:53 UTC (deployment `8803031456`), `2c42e66` at 20:36:50 UTC (deployment `8802918803`), and `16c56cf` at 15:08:49 UTC. Later commits on `main` deploy on push. |
| Live site content | Clean workshop pass + neutral revision + neutral Curriculum page + dark-mode code block fix live (checked December 23, 2026 over HTTP): `/numbers`, `/donate`, `/curriculum`; live JS/CSS assets (`index-1ElmrOEy.js`, `index-CA0S7oDO.css`) and `sitemap.xml` (9 URLs) are byte-identical to a local build of `7911eea`. Not viewed in a browser on the live domain |
| Current docs | `HANDOFF.md` + 5 chapters in `docs/handoff/`; plan and spec in `docs/superpowers/` |

### Where things stand

The repo moved from `bebepig1437/project-digital-divide` to the organization `projectdigitaldivide/website` on December 23, 2026. GitHub redirects the old URL, so an old local `origin` still works, but new clones should use the org URL.

PR #2 merged the December "bench log" redesign into `main` at merge commit `710323d`. PR #3 added the missing 13th LinkedIn photo (the hand truck photo) and the photo album at `public/photos/README.md`; PR #4 put the hand truck photo on the Hardware photo log and the Welcome post. The Search Console token was replaced with the real one in `index.html` (`dab6131`).

The **clean workshop pass** replaced the warm bench-log skin with a five-section Home, a new **Numbers** page (`/numbers`, with `/hardware` redirecting to it), a new **Donate** page (`/donate`) that hosts the contact form (`#contact`), framed photos with plain captions, liquid-glass expandable leader cards on About, and a rebuilt Volunteer form. The old "ledger" and stacked hairline lists are gone. The first build of that pass tinted surfaces, borders, and pills mint-teal and read as clinical, so the **neutral revision** ("90% neutral, 10% color") kept the layout and replaced the colors: warm off-white paper (`#FAF9F6`) / deep slate (`#0E1B1F`), charcoal headings, hairline borders, soft-shadow photo frames, an open stat row, 8px buttons, no accent dashes, and one bold navy block (the Home action footer `#2D556E` over a `#1F3F52` footer). Full history is in chapter 5, section 10. The clean workshop pass, its neutral revision, the Curriculum page, the curriculum neutral palette pass (commit `d14f29e`), and the dark-mode code block fix (commit `7911eea`) are live: the Vercel Production deployment for `7911eea` succeeded at 22:16:53 UTC on December 23, 2026 (deployment `8805084731`), and the live assets match a local build of `main` byte for byte (see "Hosting, domain, and deployment" and Checks).

The first-meeting video is on the About page as a two-column feature with a centered play button (chapter 4, section 9.4). The raw `.mov` is not in the repo. Open items are listed below and in chapter 5.

## The one-paragraph summary

Project Digital Divide is a student-run laptop program in Pearland, Texas. The site is a React 18 + Vite 5 + Tailwind 3.4 single-page app deployed on Vercel. It has a Markdown newsletter, a **Numbers** page (`/numbers`) that documents 400 collected items, the operating systems tested on the bench, and low-end value estimates ($9,500 used / $27,000 retail replacement), a **Donate** page (`/donate`) with three ways to help plus the contact form, a **Curriculum** page (`/curriculum`) for the eight-week Arduino workshop, a Volunteer form, and About/team pages. In December 2026 the site moved to the **Clean Workshop** direction: five-section Home, Numbers, Donate, framed photos with plain captions, and liquid-glass expandable leader cards on About. The first build's mint-teal palette was replaced by the neutral "90% neutral, 10% color" revision: warm off-white (`#FAF9F6`) and deep slate (`#0E1B1F`) in light and dark, charcoal headings (`#11181C` / `#F3F4F6`), hairline borders (`#E4E4E7` / `#263940`), soft-shadow photo frames, one navy block (Home action footer `#2D556E` over a deeper `#1F3F52` footer), navy primary buttons in light (`#2D556E`, dark `#4DB7A9`), and teal `#4DB7A9` only as small accents. The three typefaces stay Bricolage Grotesque (display), Instrument Sans (body), and IBM Plex Mono (data, dates). The About page also carries the 32-second first-meeting video. Every title follows `<Page> | Project Digital Divide`, every page has its own description, and `src/lib/seo.js` + `src/components/Seo.jsx` are the single source for page metadata.

## Project facts (use only real facts)

- **Who:** student-run laptop program in Pearland, Texas, serving Greater Houston. Active leads: Michelle Truong (Narrative & Workshops), Joseph Hu (Operations & Web), Joshua de Leon (Hardware & Systems). Inactive leads kept in `src/data/team.js` with `active: false`: Sahil Mohammed, Kaleb Wu. Wider circle: Evelyn Kamal (Klein ISD Outreach Lead), Rico de Leon (parent volunteer). Sponsors list is empty; the page shows "Be our first sponsor".
- **What:** students collect laptops retired by school districts, install an OS, basic tools, and guardrails, and get devices to students at no cost to families. Three placement models: Build It, Keep It workshops, counselor referrals through school staff, and a community lending library.
- **Collected hardware:** Alvin ISD - 100 Dell Latitude 3130 laptops (Intel Pentium Silver, 4 GB single-channel RAM, 128 GB SSD) and 100 Dell 65W USB-C chargers (first batch, 2026). Klein ISD - 100 Lenovo 500e Gen 3 Chromebooks and 100 Lenovo 45W USB-C chargers (second batch, December 2026).
- **Totals:** 400 items from 2 districts (200 laptops and 200 chargers). Pilot status: 200 laptops sourced, $12 unit cost per laptop, devices deployed "In progress", workshops run "In progress". Inventory last updated December 23, 2026.
- **Value (low-end estimates, not appraisals):** $9,500 used resale value and $27,000 retail replacement value. The three photo inventory cards and per-unit figures live in `src/data/inventory.js` (chapter 3). The research memo blocks and the charger code note (`24SOL9b`) were removed from the public site.
- **Bench notes:** OSes in testing on the Dell Latitude 3130: Lubuntu, Linux Mint Xfce, ChromeOS, Raspberry Pi, mini Windows 11. Checks: cold boot time, memory with eight open browser tabs, Wi-Fi, trackpad, audio. "About one in five machines needs a minor part swapped. The rest need software." (`bench` in `src/data/inventory.js`).
- **Fiscal sponsor:** HCB (https://hackclub.com/hcb). The project is **not** itself a 501(c)(3); it is fiscally sponsored by HCB. The JSON-LD does not declare `nonprofitStatus` (removed in `a9c7065`). Keep sponsor copy as "fiscally sponsored by HCB".
- **Socials:** Instagram https://www.instagram.com/projectdigitaldivide/ ; GitHub https://github.com/projectdigitaldivide/website ; Amazon wishlist link in `src/config.js` (`donate.wishlistUrl`) and on `/donate`. Email: projectdigitaldivide.org@gmail.com.
- **Never invent** numbers, quotes, specs, events, photos, or partner names.

## Routes and pages

| Route | Page file | Title | Purpose |
| --- | --- | --- | --- |
| `/` | `src/pages/Home.jsx` | Project Digital Divide \| Student-Run Laptop Program in Pearland, TX | 5 sections: hero, impact stats, what we do + three routes, latest 2 posts, action footer |
| `/about` | `src/pages/About.jsx` | About \| Project Digital Divide | Header, framed photo strip, first-meeting video feature, glass leader cards, wider circle, school staff quote |
| `/curriculum` | `src/pages/Curriculum.jsx` | Curriculum \| Project Digital Divide | Eight-week Arduino workshop: hero + facts, safety rules, week overview, week-by-week explorer, Demo Day capstone, closing contact |
| `/newsletter` | `src/pages/Newsletter.jsx` | Newsletter \| Project Digital Divide | Featured post plus earlier posts |
| `/newsletter/:slug` | `src/pages/NewsletterPost.jsx` | `<Post title>` \| Project Digital Divide | Markdown article; unknown slug shows "Post not found" with noindex |
| `/numbers` | `src/pages/Numbers.jsx` | Numbers \| Project Digital Divide | 4-stat summary, photo inventory cards, OS bench notes, where it came from, value-method accordion |
| `/hardware` | redirect (no page) | - | `<Navigate to="/numbers" replace />`; old bookmarks land on Numbers |
| `/volunteer` | `src/pages/Volunteer.jsx` | Volunteer \| Project Digital Divide | Bench photo, role labels, volunteer form with required role radio options |
| `/donate` | `src/pages/Donate.jsx` | Donate \| Project Digital Divide | Three ways to help plus the "Send us a note" contact section (`#contact`) |
| `*` | `src/pages/NotFound.jsx` | Page not found \| Project Digital Divide | 404 page with noindex and links to Home, Numbers, Donate |

Global chrome (`src/components/Layout.jsx`): skip link, sticky `Navbar` (links: Home, About, Curriculum, Newsletter, Numbers, Donate; theme toggle; Volunteer button), `<main id="main">`, `Footer` (links: Home, About, Curriculum, Newsletter, Numbers, Volunteer, Donate; no contact form), a fixed `.grain` overlay, and scroll-to-top/hash handling. The contact form lives only on `/donate` in the section with `id="contact"`; links elsewhere point to `/donate#contact`. There is no `/contact` route. Full section-by-section page descriptions are in chapter 1, section 4.

## Tech stack and project layout

- React 18.3 + Vite 5.4 + Tailwind CSS 3.4, plain JavaScript/JSX (no TypeScript).
- React Router 6 (client-side routing), react-helmet-async (page head), react-markdown + remark-gfm (newsletter posts), lucide-react (icons).
- Forms: `api/submit.js` is a Vercel serverless function that emails contact and volunteer submissions through Resend. Local dev mounts the same handler on `POST /api/submit` through a Vite middleware in `vite.config.js`.
- Build: `npm run build` runs `node scripts/generate-sitemap.mjs` (writes `public/sitemap.xml`) and then `vite build` (output `dist/`).
- No database, no login, no analytics, no tests framework configured.

Top-level layout:

```
index.html            Head defaults, theme pre-paint script, fonts, JSON-LD, Search Console token
src/main.jsx          HelmetProvider + BrowserRouter + App
src/App.jsx           Routes (/numbers, /hardware redirect, /donate)
src/pages/            Home, About, Curriculum, Newsletter, NewsletterPost, Numbers, Volunteer, Donate, NotFound
src/components/       Navbar, Footer, Layout, ContactForm, Seo, StatGrid, WhatWeDo, TeamGrid,
                      WiderCircle, Testimonials, ThemeToggle, Reveal, ErrorBoundary, PhotoPlaceholder,
                      BirdPets/ (decorative perched birds with own README), curriculum/ (Agenda,
                      CodeBlock, CurriculumArt, PitchFrame, WeekDot, WeekExplorer, WeekPanel, 2 CSS files)
src/data/             curriculum.js, inventory.js, photos.js, team.js, contributors.js, testimonials.js, metrics.js (unused)
src/content/posts/    Klein ISD pickup + welcome Markdown posts
src/lib/              seo.js (titles/descriptions), posts.js (Markdown loader)
src/hooks/            useTheme.js, useInView.js, useCountUp.js (unused)
src/index.css         Tokens, shared classes, photo frames, glass dialog, prose styles, grain, bird animations
api/submit.js         Contact + volunteer email handler (Resend)
scripts/              generate-sitemap.mjs
public/               logo files, photos/ (album README), news/, team/, partners/, media/, robots.txt, sitemap.xml
docs/handoff/         Handoff chapters 1-5
docs/superpowers/     Clean Workshop spec + implementation plan
vercel.json           SPA rewrites (all non-/api paths -> /index.html)
```

Deleted in the clean workshop pass: `src/components/GlassImpactLedger.jsx`, `src/components/HardwareAcceptanceMatrix.jsx`, `src/components/TeamHorizonExpander.jsx`, `src/pages/Hardware.jsx`.
Added: `src/components/StatGrid.jsx`, `src/components/WhatWeDo.jsx`, `src/components/TeamGrid.jsx`, `src/pages/Numbers.jsx`, `src/pages/Donate.jsx`.

The full file map with the role of every file is in chapter 5, section 14.

## Repository and git history

- Repo: `projectdigitaldivide/website` (organization `projectdigitaldivide`), public, default branch `main`, branch protection off (direct pushes work; PRs are the normal path).
- The repo was transferred from `bebepig1437/project-digital-divide`. GitHub redirects the old URL for git operations, so a clone with the old `origin` URL still fetches and pushes. To point a clone at the new URL: `git remote set-url origin https://github.com/projectdigitaldivide/website.git`.
- Only `main` exists on GitHub. Merged session branches (including `freebuff/1ee9c8d570a6b5ee50db09bd` and `freebuff/5d956d327c560313e63e9e05`) were deleted locally and on GitHub on December 23, 2026. Work directly on `main`; do not leave session branches behind.
- PR #1 (`content(blog): Add blogpost for Klein`) was merged into `main` through rebased copies `6a4e5d3` and `a364ec4`. Merge commit `1cc4931` brought the original PR #1 commits (`4fc6975` and `921942a`) into `main`'s history. No files changed in that merge.
- PR #3 added `alvin-pickup-hand-truck.jpg` and `public/photos/README.md`; PR #4 used the hand truck photo in the Welcome post and the old Hardware photo log. `dab6131` replaced the Search Console placeholder with the real token.

Recent history (newest first):

| Commit | Date (UTC) | What it does |
| --- | --- | --- |
| `7911eea` | 2026-12-23 22:16 | `fix(curriculum): keep code blocks dark in dark mode` - code blocks stay dark in dark mode (`dark:bg-canvas dark:text-heading`) after the 1440 px desktop review; deployed at 22:16:53 UTC (deployment `8805084731`) |
| `d14f29e` | 2026-12-23 21:13 | `refactor(curriculum): move the page to the neutral palette and shared classes` - `/curriculum` moved to neutral tokens and shared classes; deployed at 21:13:41 UTC (deployment `8803735495`) |
| `8c0f973` | 2026-12-23 20:51 | `docs: record curriculum page in the handoff` - docs-only; curriculum page recorded in all handoff files |
| `eb43dda` | 2026-12-23 | `feat(curriculum): add the eight-week Arduino workshop tab` - `/curriculum` page, `src/data/curriculum.js`, `src/components/curriculum/*`, SEO entry, sitemap URL (9 URLs), Navbar and Footer links; deployed at 20:41:53 UTC (deployment `8803031456`) |
| `772c69b` | 2026-12-23 | `docs: record 390 px light-mode and Home dark-mode reviews` - docs-only; the review found no defects |
| `322a0c4` | 2026-12-23 | `fix(mobile-dark): align Numbers stat labels and size partner logos before load` - `StatGrid` value min-heights, `logoWidth`/`logoHeight` on partner and batch logos |
| `be7f61a` | 2026-12-23 | `fix(dark): keep partner logos readable on dark cards` - `.logo-mark` white plate in dark mode |
| `7483dfe` | 2026-12-23 | `docs: record neutral revision commit hash` |
| `586e947` | 2026-12-23 | `polish(clean-workshop): switch to neutral 90/10 palette, hairline frames, open stat row` - neutral revision (supersedes the first build's colors, frames, pills, stat cards, and buttons) |
| `60692aa` | 2026-12-23 | `polish(clean-workshop): fix 320px donate overflow, link contrast, and Numbers hand truck photo` (first-build polish) |
| `240fc24` | 2026-12-23 | Merge the clean workshop pass into `main` (palette, Home rebuild, Numbers, Donate, About glass cards, Volunteer, framed photos) |
| `cf392c4` | 2026-12-23 | Drop legacy alpha borders from ErrorBoundary and PhotoPlaceholder |
| `bed0aa0` | 2026-12-23 | Clean workshop implementation commit on the session branch |
| `dc65793` | 2026-12-23 | Merge PR #4: hand truck photo on Hardware page and Welcome post |
| `8e6ea61` | 2026-12-23 | Merge PR #3: missing LinkedIn photo and photo album |
| `dab6131` | 2026-12-23 | Set the real Google Search Console verification token |
| `16c56cf` | 2026-12-23 15:08 | `chore: trigger Vercel production deploy` (empty commit) |
| `1cc4931` | 2026-12-23 14:42 | Merge PR #1 commits (`4fc6975`, `921942a`) into `main`; tree unchanged |
| `710323d` | 2026-12-23 04:40 | Merge PR #2: bench-log redesign, fixes, and first-meeting video |
| `4ea8e16` | 2026-12-23 04:40 | Docs update for the video, fixes, and PR merge |
| `7b51fc1` | 2026-12-23 04:34 | First-meeting video on the About page |
| `a9c7065` | 2026-12-23 03:43 | Remove incorrect 501(c)(3) status from JSON-LD |
| `7c00f88` | 2026-12-23 03:42 | Point footer and JSON-LD repo links at the org repo |
| `255e237` | 2026-12-23 03:03 | Redesign pages around the hardware ledger and photo log |
| `a364ec4` | 2026-12-23 00:43 | Klein ISD pickup article with photos (PR #1, rebased) |
| `6a4e5d3` | 2026-12-22 22:58 | Pilot laptop count to 200 from Alvin and Klein ISD (PR #1) |

## Hosting, domain, and deployment

The site is hosted on Vercel.

- **Project git connection:** `projectdigitaldivide/website`, production branch `main`. Root directory is the repo root (default). Build command is `npm run build` from `package.json`; output is `dist/`. `vercel.json` rewrites every path except `/api/*` to `/index.html` (single-page app), so deep links like `/numbers` work on refresh. A side effect: an unknown URL returns HTTP 200 with the noindex 404 page, not HTTP 404.
- **How a deploy happens:** push (or merge) to `main` -> Vercel receives the GitHub webhook -> builds the site -> creates a Production deployment -> switches the domain to it. Preview deployments happen for pull request branches. Check GitHub deployments at `https://github.com/projectdigitaldivide/website/deployments` or via the API.
- **December 23 deploy incident:** after the repo moved to the `projectdigitaldivide` organization, Vercel stopped creating deployments. The live site stayed on the old Production deployment from `a364ec4` (December 23, 01:52 UTC) even though `main` had PR #2. Reconnecting the Vercel project to `projectdigitaldivide/website` did not deploy by itself; a new push was required. The empty commit `16c56cf` was pushed to `main` at 15:08 UTC. Vercel created a Production deployment for `16c56cf` at 15:08:49 UTC, and the live HTML updated at 15:09:03 UTC.
- **Verified live after that deploy (December 23, 2026):**
  - `https://www.projectdigitaldivide.org/` returns 200 with the title `Project Digital Divide | Student-Run Laptop Program in Pearland, TX` and hashed JS/CSS bundles.
  - `https://projectdigitaldivide.org/` returns 308 to `https://www.projectdigitaldivide.org/`.
  - `/media/first-meeting.mp4` returns 200 with `content-type: video/mp4` and 9,174,510 bytes; `/media/first-meeting-poster.jpg` returns 200 with `content-type: image/jpeg`.
  - `/about` returns 200 (the SPA fallback serves the app for all page routes).
- **Live deploy verified (December 23, 2026, curl over HTTP; no browser):**
  - GitHub Production deployments: `8805084731` for `7911eea` (created 22:16:53 UTC, status `success`) is the latest and serves the neutral Curriculum page with the dark-mode code block fix; `8803735495` for `d14f29e` (21:13:40 UTC, `success`) served the neutral Curriculum page, `8803031456` for `eb43dda` (20:41:53 UTC, `success`) served the first Curriculum page, and `8802918803` for `2c42e66` (20:36:50 UTC, `success`) served the clean workshop pass + neutral revision before it.
  - For `7911eea`: `https://www.projectdigitaldivide.org/` returns 200 with title `Project Digital Divide | Student-Run Laptop Program in Pearland, TX`, canonical `https://www.projectdigitaldivide.org/`, theme-color `#FAF9F6`, and assets `/assets/index-1ElmrOEy.js` (529,497 bytes) + `/assets/index-CA0S7oDO.css` (56,558 bytes), byte-identical (md5) to a local `npm run build` of `7911eea` (1882 modules; JS 529.44 kB, 157.48 kB gzip; CSS 56.56 kB, 10.32 kB gzip; the build prints a chunk-size warning because the JS bundle is over 500 kB). The live CSS contains the dark code block rule (`dark\:bg-canvas`); `/curriculum` returns 200 SPA HTML and `/sitemap.xml` is byte-identical to `public/sitemap.xml` (9 URLs). Not checked in a browser.
  - For `d14f29e` (earlier deploy): homepage title, canonical, theme-color `#FAF9F6`, and assets `/assets/index-CTo_ZSl1.js` (529,318 bytes) + `/assets/index-CeEmYRj0.css` (55,865 bytes), byte-identical (md5) to a local `npm run build` of `d14f29e` (1882 modules; JS 529.26 kB, 157.45 kB gzip; CSS 55.87 kB, 10.24 kB gzip; the build prints a chunk-size warning because the JS bundle is over 500 kB). `/curriculum` returned 200 SPA HTML and `/sitemap.xml` returned 200 (`application/xml`, 1,424 bytes, 9 URLs, byte-identical to `public/sitemap.xml`). Not checked in a browser.
  - For `eb43dda` (earlier deploy): homepage theme-color `#FAF9F6`, assets `/assets/index-gLf70e2S.js` + `/assets/index-BRSY21SL.css`, byte-identical to a local build of `eb43dda` (JS 528.88 kB, 157.85 kB gzip; CSS 58.92 kB, 10.74 kB gzip).
  - The live JS bundle contains `/curriculum`, `Arduino Uno`, `/numbers`, `/donate`, `/hardware`, "Where it came from", "Chip in for parts", `first-meeting.mp4`, and `alvin-pickup-hand-truck.jpg`; it has no `kicker` text.
  - `/sitemap.xml` returns 200 (`application/xml`, 1,424 bytes) and is byte-identical to `public/sitemap.xml` (9 URLs: `/`, `/about`, `/curriculum`, `/newsletter`, `/numbers`, `/volunteer`, `/donate`, and the two posts; no `/hardware`). `/robots.txt` returns 200 (`text/plain`).
  - `/curriculum`, `/numbers`, `/donate`, `/about`, `/newsletter`, `/volunteer`, and `/hardware` return 200 SPA HTML (the `/hardware` -> `/numbers` redirect is client-side and was not run in a browser). `/nope` returns 200, as expected from the rewrite.
  - `https://projectdigitaldivide.org/` returns 308 to `https://www.projectdigitaldivide.org/`.
  - Files: `/media/first-meeting.mp4` 200 `video/mp4` 9,174,510 bytes; `/media/first-meeting-poster.jpg` 200 `image/jpeg` 46,496 bytes; `/photos/alvin-pickup-hand-truck.jpg` 200 `image/jpeg` 64,808 bytes; `/photos/joshua-working-laptop.jpg` 200 `image/jpeg` 95,246 bytes; `/news/klein-pickup-2.jpg` 200 `image/jpeg` 89,654 bytes; `/PDD2048light.jpg`, `/PDD2048dark.jpeg`, `/logo.webp`, partner logos, `/team/michelle.jpg`, `/bench-joshua.jpg`, and other checked photos return 200 with image content types.
  - Not checked: the live pages in a browser (no click-through, screenshots, or theme toggling on the live domain); the `/hardware` redirect in a browser; form sending.
- **If the site looks old after a push:** open the Vercel dashboard for the site's project -> Deployments and check that the latest deployment is a Production one for your commit. If no new deployment exists, check Settings -> Git: the connected repository must be `projectdigitaldivide/website` and the production branch `main`, and the Vercel GitHub app must have access to the `projectdigitaldivide` organization. If the repo was connected through a new Vercel project, add `www.projectdigitaldivide.org` and `projectdigitaldivide.org` to that project under Settings -> Domains (and remove them from the old project); the domain follows the project, not the repo. You can also open the latest deployment -> Redeploy. Remember that docs-only or empty commits still trigger a full build.
- **Custom domain and DNS (checked December 23, 2026):**
  - `www.projectdigitaldivide.org` -> CNAME `0c5ef831ff284cc9.vercel-dns-017.com` (Vercel DNS target), resolves to Vercel anycast IPs.
  - `projectdigitaldivide.org` (apex) -> A records `64.29.17.65` and `216.198.79.65`, and Vercel returns 308 to `https://www.projectdigitaldivide.org/`.
  - Canonical URL in metadata is `https://www.projectdigitaldivide.org` (see `src/lib/seo.js` and `scripts/generate-sitemap.mjs`). Keep the apex -> www redirect.
- **Do not delete the Vercel project or the domain entries** when reconnecting; that would take the site down. Reconnect the Git repository inside the existing project, or move the domains carefully.

### Environment variables and forms

| Variable | Required | Default in code | Notes |
| --- | --- | --- | --- |
| `RESEND_API_KEY` | Yes, for forms | none | Without it `api/submit.js` returns HTTP 500 `Email service is not configured.` Set it in Vercel project settings (Production, Preview, Development as needed) and in a local `.env` for `npm run dev`. |
| `TO_EMAIL` | No | `josephbhu2010@gmail.com` | Recipient of contact and volunteer submissions. While using Resend's sandbox sender (`onboarding@resend.dev`), Resend requires this to match the Resend account owner email. |
| `FROM_EMAIL` | No | `Project Digital Divide <onboarding@resend.dev>` | After verifying `projectdigitaldivide.org` on Resend, change to `Project Digital Divide <team@projectdigitaldivide.org>`. |

- `.env.example` lists the three variables with comments. `.env` is gitignored; never commit real keys.
- Both forms post JSON to `/api/submit` with a hidden honeypot field `_gotcha` (bots get a fake 200). The contact form (`/donate#contact`) sends `form: "contact"`, volunteer sends `form: "volunteer"` with `name`, `email`, `grade_or_age`, `school`, `parent_email`, `availability`, `interest_area` (one of `Hardware Bench`, `Workshops`, `Outreach`, `Website`), `skills_experience`, and `_gotcha`.
- The handler validates name and email, builds plain text + HTML email, sends through `https://api.resend.com/emails` with `reply_to` set to the sender, and returns 200 `{ ok: true }`. Errors: 400 bad input, 405 non-POST, 500 missing key or unexpected error, 502 Resend failure.
- Form UI states: loading, success, and error messages are built into `ContactForm.jsx` and `Volunteer.jsx`. Sending end to end has not been tested (see Checks).

## Local development

```bash
npm install
npm run dev       # Vite dev server, default http://localhost:5173; POST /api/submit works through the Vite middleware
npm run build     # runs scripts/generate-sitemap.mjs, then vite build to dist/
npm run preview   # serves the production build locally
```

- The build rewrites `public/sitemap.xml`: currently 9 URLs (7 static routes + 2 dated posts: `/`, `/about`, `/curriculum`, `/newsletter`, `/numbers`, `/volunteer`, `/donate`, and the two posts). It is committed; commit the refreshed file when routes or posts change.
- Node 18+ is expected for Vite 5; no `engines` field is set in `package.json`.
- To run the dev server on the network: `npm run dev -- --host 0.0.0.0 --port 3000`. In the cloud preview, Vite's host check needs the preview hostname in `server.allowedHosts`; a gitignored `.freebuff/vite.preview.config.mjs` that merges `vite.config.js` with `allowedHosts` works without touching tracked files.
- `README.md` is older than the December redesigns and partly out of date (file tree, pages, data notes). This handoff and its chapters are the current reference.

## Editing content - quick reference

| To change... | Edit | Details |
| --- | --- | --- |
| Newsletter post | `src/content/posts/<slug>.md` | Filename is the URL slug. Frontmatter: `title`, `date` (YYYY-MM-DD), `status`, `excerpt`, `image`, `imageAlt`. Body is GitHub Markdown. Run `npm run build` to refresh the sitemap. Chapter 3, section 7.1 |
| Curriculum weeks, safety rules, capstone, pitch frame | `src/data/curriculum.js` | `curriculumMeta`, `safetyRules` (4), `weeks` (8), `pitchFrame`, `pitchNote`, `capstone` (Week 12, 90 min). Week keys: `title`, `art`, `minutes`, `coreConcept`, `takeaway`, `bigIdea`, `materials`, `agenda`, `steps`, `tracks`, `missionCards`, `watchOuts`. Chapter 3, section 7.4 |
| Inventory totals, card values, card photos, bench notes, value notes, batches, pilot status | `src/data/inventory.js` | `inventoryCards` used and retail values must sum to `inventoryTotals`, `each` = `value / count`. Chapter 3, section 7.2 |
| Team leads, hooks, bios | `src/data/team.js` | `active: false` hides a member. `hook` is the card line; `bio` is shown in the glass dialog. Photo + baby photo paths under `/team/`. Chapter 3, section 7.3 |
| Contributors, partner districts, sponsors | `src/data/contributors.js` | Keep `partners` in sync with `batches` in `inventory.js`. Chapter 3, section 7.3 |
| About quote | `src/data/testimonials.js` | `aboutTestimonials` holds one quote today; add another object for a second district. |
| Gallery photos and captions | `src/data/photos.js` | Photo files live in `public/news/` and `public/photos/`; record `src`, `alt`, `caption`. `aboutGallery` has 3. Chapter 4 |
| Page copy / sections | `src/pages/*.jsx` | Follow the design rules in chapter 2. |
| Page titles and descriptions | `src/lib/seo.js` | One source for all page metadata; entries are home, about, curriculum, newsletter, numbers, volunteer, donate, notFound. Keep the `<Page> \| Project Digital Divide` pattern. Chapter 3, section 8 |
| Sitemap routes | `scripts/generate-sitemap.mjs` | Static routes list; posts with a `date` are added automatically. Chapter 3, section 8.4 |
| Static head tags, JSON-LD, fonts | `index.html` | Managed tags keep `data-rh="true"`; Home defaults for crawlers. Chapter 3, section 8.3 |
| Form endpoint / email / socials / donate links | `src/config.js`, `api/submit.js` | `site.email`, Instagram URL, `SUBMIT_ENDPOINT`, `donate.hcbUrl` (null today), `donate.wishlistUrl`. |
| Theme default and colors | `src/hooks/useTheme.js`, `src/index.css`, `tailwind.config.js` | Storage key `pdd:theme`; inline pre-paint script in `index.html` must stay in sync. Chapter 2 |
| Nav links / footer links | `src/components/Navbar.jsx`, `src/components/Footer.jsx` | Footer GitHub link points to the org repo. |
| First-meeting video / poster | `public/media/first-meeting.mp4`, `public/media/first-meeting-poster.jpg` | Embedded on About in a framed two-column feature with a play overlay; keeps `controls`, poster, no autoplay. Chapter 4, section 9.4 |

## Design system in brief

The look is **"Clean Workshop"**: an intentional student workshop ("iFixit meets a crisp field notebook"), not an AI editorial brochure and not a corporate brochure. **90% neutral, 10% color**: warm off-white paper and charcoal headings carry the page, `#2D556E` navy is the one bold color block (Home action footer, with the deeper `#1F3F52` footer below it), and `#4DB7A9` appears only as small accent hits (link underlines, the "Collected" tag, small check icons, bullet dots, active-nav underline, hero birds, dark focus ring). Layout, framed photos, plain copy, and the glass leader dialog stay from the clean workshop pass.

- **Fonts (unchanged):** Bricolage Grotesque (display), Instrument Sans (body), IBM Plex Mono (data and dates), loaded from Google Fonts in `index.html`. No tiny mono kicker labels on page headers.
- **Tokens (neutral in both themes):** light canvas `#FAF9F6`, wash `#F4F4F5` (pure light gray), surface `#FFFFFF`, raised `#FFFFFF`, heading `#11181C` (charcoal), ink `#4B5563`, muted `#656E7A`, line `#E4E4E7` hairline, focus `#2D556E`. Dark canvas `#0E1B1F`, wash `#132227`, surface `#17282E`, raised `#1C3038`, heading `#F3F4F6`, ink `#9FB1B8`, muted `#80969E`, line `#263940`, focus `#4DB7A9`. Exposed in `tailwind.config.js` (`brand.navy #2D556E`, `brand.navyDeep #1F3F52`, `brand.accent #4DB7A9`, `brand.accentSoft #67C9BD`; legacy brand keys stay defined but are unused); `.dark` on `<html>` swaps them.
- **Borders:** `border-line` is the 1px hairline (`#E4E4E7` light / `#263940` dark). Do **not** use `border-line/15` style alpha modifiers on structural borders.
- **Links (`.link-accent`):** heading-colored text with a 2px accent underline (`decoration-brand-accent decoration-2 underline-offset-4`), hover decoration navy (dark `accentSoft`). Email links add `[overflow-wrap:anywhere]` so `/donate` and `/volunteer` do not overflow at 320px.
- **Buttons:** `rounded-lg` (8px), not pills. `.btn-primary` = `bg-brand-navy` (`#2D556E`) with white text, hover `bg-brand-navyDeep` (`#1F3F52`); dark `bg-brand-accent` (`#4DB7A9`) with `#0E1B1F` text, hover `bg-brand-accentSoft` (`#67C9BD`); focus ring navy (dark accent). Contrast is about 7.9:1 light and 7.2:1 dark. `.btn-secondary` = `rounded-lg border border-line bg-surface text-heading`, hover `border-heading/25 bg-wash`. Press feedback `active:scale-[0.97]`.
- **Photo frames (`.photo-frame`):** `rounded-[10px]`, 1px `border-line`, `bg-surface` white mat, `p-2 sm:p-2.5`, soft neutral shadow (`0 1px 2px rgb(17 24 28 / 0.05), 0 10px 24px -16px rgb(17 24 28 / 0.28)`; dark black-based), image `rounded-[6px]`, caption inside the frame bottom strip in 13px `text-muted`. No colored border and no offset shadow. Used on hero, What We Do, newsletter cards, About gallery, Numbers cards and hand truck photo, Donate card 1, Volunteer, and Markdown figures.
- **About gallery tilts:** `.tilt-l` / `.tilt-r` rotate -1deg / +1deg on wider screens, straighten on hover, none under 640px or reduced motion.
- **Glass leader dialog (`.leader-dialog`):** native `<dialog>` kept: 20px radius, `rgba(255,255,255,0.68)` (dark `rgba(23,40,46,0.72)`), `backdrop-filter: blur(18px) saturate(160%)`, `1px solid rgba(255,255,255,0.55)` (dark `rgba(255,255,255,0.18)`) border, soft neutral shadow, `#4DB7A9`/`#2D556E` radial-gradient backdrop, 220ms open animation; solid fallback under `prefers-reduced-transparency: reduce` and `prefers-contrast: more`.
- **Cards and stats:** cards are `rounded-[10px] border border-line bg-surface`; TeamGrid cards lift with `hover:shadow-md`. The stats are an open row, not cards: `StatGrid` renders 2 columns on mobile and 4 from `sm` with hairline dividers (`sm:divide-x sm:divide-line`) and charcoal `text-heading` values; `.stat-card`, `.stat-value`, `.stat-bar`, `.hero-wash`, and `.accent-bar` were removed. `.role-pill` is a neutral chip (`rounded-md border border-line bg-wash text-ink`). Each value has `min-h-[2.25rem] sm:min-h-[2.375rem]` so labels under the compact `In progress` value line up with the neighboring column.
- **Status tags:** `.status-tag` is `rounded-md`; `.status-done` = `bg-brand-accent` (`#4DB7A9`) with `#0E1B1F` text in both themes for "Collected" only; `.status-open` = outlined `border-line`, muted text.
- **Footer:** light `bg-brand-navyDeep` (`#1F3F52`) with white text, no top border (it sits under the navy Home action block and is a slightly deeper navy); dark `bg-[#0B171B]` with `#E7ECEE` and `border-t border-line`. Social icon buttons are `rounded-lg border-white/25`; no contact form in the footer.
- **Navbar:** active link is plain semibold heading text with a 2px accent underline (no pill); inactive links are `text-ink` and hover to `text-heading`.
- **Home action block:** the one bold dark section: full-width `bg-brand-navy` (`#2D556E`) with white headings, `text-white/80` body, two translucent cards (`rounded-[10px] border border-white/15 bg-white/[0.06]`), a white primary button with navy text, and an outlined-white secondary button; it stays navy in dark mode.
- **Motion:** 150ms hovers, `active:scale-[0.97]`, dialog 220ms `cubic-bezier(0.2,0,0,1)` enter, 200ms card lift and tilt straighten, 1-degree gallery tilt. Reduced motion stops animations, transitions, tilts, and bird loops.
- **Still banned:** stock or AI-generated photos, invented facts/numbers/quotes/specs, emoji, exclamation marks, "Oops", uppercase-tracked micro-labels, quote icons, decorative 01/02 numbering, dead links.
- **Accessibility:** skip link, focus-visible outlines, aria labels/expanded/pressed/haspopup, native dialog focus trap and Esc close, real alt text, one h1 per page, status as text, reduced-motion/reduced-transparency/reduced-contrast handling.
- **Curriculum page (neutral pass on `d14f29e`):** uses the neutral tokens and shared classes. The header is plain canvas with no wash band or accent bar; the hero, week tile, and capstone art sit in `.photo-frame` figures on `bg-wash`; cards are `rounded-[10px] border border-line`; chips are `rounded-md`; mission concepts use `.role-pill`; quick links use `.link-accent`; minutes use `.status-tag status-open`. `brand-navy` (light) / `brand-accent` (dark) carries small accents, dots, the active week tab border, and art linework; numerals and key labels use `text-heading`. Code blocks are neutral ink cards: light mode uses `bg-heading text-canvas`, and dark mode keeps the dark card with `dark:bg-canvas dark:text-heading` (header `dark:border-heading/15`, label `dark:text-heading/65`, copy button `dark:text-heading/85 dark:hover:bg-heading/10 dark:hover:text-heading dark:focus-visible:ring-heading`); `rounded-[10px] border border-line`, `rounded-lg` copy button. The inline SVG art uses `.ca-*` token classes (`curriculum-art.css`) with small fixed LED/resistor colors and no hex values in JSX. The older brand keys, 1.5px borders, pill chips, offset shadows, `.curriculum-tape`, `hero-wash`, `accent-bar`, and `--c-frame-shadow` are gone from the page. Chapter 2, section 6.7.
- Full details (type scale, token table, classes, responsive behavior): chapter 2.

## Photos and video in brief

- 13 real photos from the project's LinkedIn posts (800 px wide) live in `public/news/` (3 Klein ISD photos) and `public/photos/` (10 Alvin/build photos). Older assets: `bench-joshua.jpg`, `PDD2048light.jpg`, `PDD2048dark.jpeg`, `logo.webp`, `logo.png`, partner logos, team headshots and baby photos. No stock or AI-generated images.
- `src/data/photos.js` keeps the `photos` record map and `aboutGallery` (3: Michelle with laptops, Joshua coffee break, Joseph with stacks). The old `homeGallery` and `hardwareGallery` exports were removed with the photo roll and Hardware photo log. Posts carry their own image lines with captions.
- Where shots appear now: Home hero = `/news/klein-pickup-2.jpg`; What We Do bench = `/photos/joshua-working-laptop.jpg`; newsletter cards = Klein cover `/news/klein-pickup-1.jpg` and Welcome cover `/bench-joshua.jpg`; About = `aboutGallery` + video poster; Volunteer = `/photos/michelle-laughing.jpg`; Donate card 1 = `/photos/alvin-pickup-trunk.jpg`; Numbers cards = `/photos/laptop-stacks.jpg` (Dell), `/news/klein-pickup-3.jpg` (Lenovo), placeholder for chargers; Numbers "Where it came from" = `/photos/alvin-pickup-hand-truck.jpg`; Welcome post body includes `/photos/alvin-pickup-hand-truck.jpg`.
- Video: `public/media/first-meeting.mp4` - 9,174,510 bytes, 32.2 s, 1280x720, 30 fps, H.264 High/yuv420p, AAC 128k stereo, faststart. Poster: `public/media/first-meeting-poster.jpg` (46,496 bytes, frame at 3.6 s). Raw `.mov` is not in the repo. Embedded on About as a two-column feature (copy left, framed video right) with `controls`, `playsInline`, `preload="metadata"`, poster, centered play button overlay, and caption "First meeting, 2026."; no autoplay/loop/muted autoplay.
- Photos still needed for Numbers (team to shoot on a clean desk in bright light): open Dell Latitude 3130, stack of Lenovo 500e Gen 3s, coiled Dell 65W + Lenovo 45W USB-C chargers (replace the placeholder on the chargers card, set `photo` in `inventoryCards`).
- Curriculum art: `/curriculum` uses no photos. Its hero bench, week, mission, and safety illustrations are inline SVG in `src/components/curriculum/CurriculumArt.jsx`, colored with `.ca-*` token classes in `curriculum-art.css` (chapter 4).
- Full file list, sources, captions, treatment, compression commands: chapter 4.

## SEO and metadata in brief

- Every page renders `<Seo />` first; `Seo.jsx` is the only Helmet user. `src/lib/seo.js` holds `siteUrl` (`https://www.projectdigitaldivide.org`), `siteName`, `defaultImage`, and title/description/path for home, about, curriculum, newsletter, numbers, volunteer, donate, notFound.
- Titles: Home `Project Digital Divide | Student-Run Laptop Program in Pearland, TX`; other pages `<Page> | Project Digital Divide` (About, Curriculum, Newsletter, Numbers, Volunteer, Donate); posts `<Post title> | Project Digital Divide`; 404 `Page not found | Project Digital Divide`. No `&` in titles or descriptions.
- Managed static tags in `index.html` carry `data-rh="true"` so Helmet replaces them instead of adding duplicates. Do not remove the attribute.
- Each page emits one title, description, robots value (`index, follow` or `noindex`), canonical (except 404), Open Graph, and Twitter tags. Posts use `type="article"`, `summary_large_image`, and the post's cover image.
- `public/robots.txt` allows all crawlers and points to the www sitemap. `public/sitemap.xml` is generated at build time (9 URLs: `/`, `/about`, `/curriculum`, `/newsletter`, `/numbers`, `/volunteer`, `/donate`, two posts). `/hardware` is not in the sitemap; it redirects client-side to `/numbers`.
- JSON-LD in `index.html`: NGO schema with name, URL, logo, email, Pearland TX address, areaServed, and `sameAs` pointing to the org GitHub repo. No `nonprofitStatus`.
- `google-site-verification` in `index.html` uses the real token `ZDrUqx8Kipn9681MdjJ3uJdtLb3b0_D0gQ2nisOha9o`, the same token as the apex DNS TXT record. Keep the meta tag and DNS record in sync when the token changes. Verification and indexing are managed in Search Console.
- Full title/description table and rules: chapter 3, section 8.

## Checks: what passed and what was not checked

Previously run (December 23, 2026, before the clean workshop pass): bench-log build, head tags, image loads, redesign checks, video checks, and the live deploy check are recorded in chapter 5, section 11.

Run for the first clean workshop build (December 23, 2026, local dev server, headless Chromium). These measurements describe the first build only; the neutral palette revision replaced its palette, pill nav, boxed stat cards, and `#278693` buttons, so the token, pill, and contrast lines below are superseded by the neutral revision block:

- `npm run build`: exit 0 (1871 modules; JS about 437.8 kB / 133.3 kB gzip, CSS about 44.3 kB / 8.3 kB gzip). Sitemap regenerated with 8 URLs (`/numbers` and `/donate` replace `/hardware`).
- Playwright sweep of 9 routes + `/hardware` at 1440 and 390 px: right title and one h1 each; `/hardware` lands on `/numbers`; `/nope` shows the noindex 404 page; no horizontal overflow (scrollWidth - innerWidth = -15, scrollbar allowance); no console or page errors; no text "The ledger".
- Home (first build only; superseded): 5 top-level sections; four boxed stat cards all top-aligned (same top offset, 721 px at 1440); values 400 / 200 / 2 / $12; the nav active item was the pale-teal pill. Lazy images all load after scroll.
- Dark mode (first build only; superseded): `--c-canvas` became `13 27 32`, `--c-heading` became `242 250 250`, the primary button became `rgb(70, 192, 169)` with text `rgb(13, 27, 32)`; theme-color meta and pre-paint script matched.
- About: 3 leader cards in one row at 1440 and stacked at 390; clicking a card opens the native dialog with `backdrop-filter: blur(18px) saturate(1.6)`, background `rgba(255, 255, 255, 0.65)`, and border `rgba(255, 255, 255, 0.5)`; "Show baby photo" sets `aria-pressed="true"` and swaps the alt text to "as a young child"; Esc closes and focus returns to the card button; one blockquote; video keeps `controls`, poster, `preload="metadata"`, and the caption "First meeting, 2026."; all images load after scroll; gallery tilts render.
- Numbers: `$4,000`, `$4,500`, `$1,000`, `$9,500`, `$27,000` all present; no charger code text; `<details>` opens; hand truck photo loads; all images load after scroll.
- Volunteer: 4 radios (`Hardware Bench`, `Workshops`, `Outreach`, `Website`); no "About you" or "Your help" text; submit button "Count me in"; selecting a role checks it (still true after the neutral revision); empty required fields block submit.
- Donate: 3 option cards at equal height at 1440 and stacked at 390; `#contact` section contains the contact form; the HCB button is a mailto fallback (subject "Chip in for parts") while `donate.hcbUrl` is null; wishlist link opens the existing Amazon URL.
- Screenshots viewed: Home (1440 light and dark, 390 light), About (full 1440 light, dialog open), Numbers (1440 light, details open), Volunteer (1440 light), Donate (1440 light).
- Grep checks: no `border-line/` alpha borders, no `kicker`, no `/#contact` links, no old paper/slate hex values in `src/` or `index.html`.

Run for the neutral palette revision (December 23, 2026, local dev server, headless Chromium at 1440, 390, and 320 px):

- `npm run build`: exit 0; CSS about 43.9 kB (8.4 kB gzip), JS about 434.6 kB (133.1 kB gzip); sitemap unchanged with 8 URLs.
- Computed styles, light: body background `rgb(250, 249, 246)`; h1 `rgb(17, 24, 28)`; active nav link has no background and an underline in `rgb(77, 183, 169)`; primary button `rgb(45, 85, 110)` with white text and 8px radius; photo frame 1px `rgb(228, 228, 231)` with soft shadow; stat items have no background and no radius, with 1px dividers; no accent bars in the DOM.
- Computed styles, dark: body background `rgb(14, 27, 31)`; h1 `rgb(243, 244, 246)`; primary button `rgb(77, 183, 169)` with `rgb(14, 27, 31)` text; frame border `rgb(38, 57, 64)` and frame background `rgb(23, 40, 46)`.
- Routes checked at 320, 390, and 1440 px: `/`, `/about`, `/numbers`, `/donate`, `/volunteer`, `/newsletter`, `/newsletter/klein-isd-pickup`, `/nope`, `/hardware`. No horizontal overflow (scrollWidth - innerWidth <= 0 at every width); correct titles; no console errors; all Home images load after scroll.
- Screenshots viewed: Home (1440 light and dark, 390 light), About (1440 light), Numbers (1440 light), Donate (1440 light and 320), Volunteer (1440 light).
- Primary button contrast is now about 7.9:1 (light: white on `#2D556E`) and 7.2:1 (dark: `#0E1B1F` on `#4DB7A9`); the earlier 4.27:1 caveat is resolved.

Run for the dark-mode page review (December 23, 2026, local dev server, headless Chromium at 1440 px, plus 390 px overflow checks):

- Full-page dark screenshots viewed for `/about`, `/numbers`, `/donate`, `/newsletter`, `/newsletter/klein-isd-pickup`, and `/newsletter/welcome`. No horizontal overflow (scrollWidth - innerWidth = -15), no broken images after scroll, no console errors. A scan for light backgrounds inside `<main>` found only the intended accent elements: the teal play button, "Collected" tags, and dark-mode primary buttons.
- One defect found and fixed: the dark-navy Klein ISD logo was nearly invisible on dark cards in About "Districts & sponsors" and Numbers "Where it came from". New `.logo-mark` class (`src/index.css`) keeps `h-9 w-auto max-w-[8rem] object-contain object-left` in light mode and gives the logo a white 6px-radius plate with 4px padding at `h-8` in dark mode (`box-sizing: content-box`, 40px total height, matching the `h-10` logo row). Used by the partner logos in `WiderCircle.jsx` and the batch logos in `Numbers.jsx`. Logos take intrinsic `width`/`height` from `logoWidth`/`logoHeight` in the data (Alvin ISD 256x256, Klein ISD 240x178), so the plate keeps its full 40x40 / 51x40 size before the lazy image loads.
- Re-checked after the fix: dark logo boxes are 40x40 (Alvin ISD) and 51x40 (Klein ISD) inside the 40px row; light logos are unchanged (36px tall, transparent). Crops of both About partner cards and both Numbers batch cards viewed in dark. 390 px dark overflow: -15 on `/about` and `/numbers`.

Run for the 390 px dark-mode page review (December 23, 2026, local dev server, headless Chromium at 390x844, dark theme):

- Full-page dark screenshots viewed for `/about`, `/numbers`, `/donate`, `/newsletter`, `/newsletter/klein-isd-pickup`, and `/newsletter/welcome`. No horizontal overflow (scrollWidth - innerWidth = -15), no console errors, no unintended light surfaces inside `<main>`.
- Two issues fixed: (1) on Numbers, labels under the compact `In progress` stat sat 6 px higher than the neighbor column (305 vs 311); `StatGrid` value variants now carry `min-h-[2.25rem] sm:min-h-[2.375rem]` and labels align (370/370 and 483/483 at 390 px). (2) partner/batch logos had no intrinsic size, so the dark white plate collapsed to an 8 px sliver before the lazy image loaded; `partners` and `batches` now carry `logoWidth`/`logoHeight`, passed as `width`/`height` on the `<img>`. Boxes measure 40x40 and 51x40 in dark (40 px row) and 36x36 / 49x36 transparent in light, before and after load.
- Verified after the fixes: all About and Numbers images load after scroll (no broken images); lazy images only looked empty in the first capture because the screenshot script scrolled faster than they loaded. Donate, Newsletter, and both posts had no defects.

Run for the 390 px light-mode page review and the Home 390 px dark-mode review (December 23, 2026, local dev server, headless Chromium at 390x844):

- Full-page light screenshots viewed for `/about`, `/numbers`, `/donate`, `/newsletter`, `/newsletter/klein-isd-pickup`, and `/newsletter/welcome`; full-page dark screenshot viewed for `/` (Home). 2x crops checked the key regions: About (leaders, sponsor card, quote, open leader dialog), Numbers (stat row, cards 2-3, OS notes, open value `<details>`), Donate (card 1, contact form bottom), Newsletter (earlier post), both posts (top and bottom), and Home dark (hero, stats, What We Do, latest posts, navy action block, footer, open mobile menu). No defects found, so this pass has no code changes.
- All seven views: no horizontal overflow (scrollWidth - innerWidth = -15), no console or page errors, no clipped text, no broken images after scroll. On `/newsletter` at 390 px the earlier-post thumbnail `/bench-joshua.jpg` stays unloaded because it is `hidden sm:block` (shown from 640 px up).
- Home dark: body background `rgb(14, 27, 31)`, h1 `rgb(243, 244, 246)`, theme-color `#0E1B1F`, 5 sections, dark logo `/PDD2048dark.jpeg`, stats 2x2 with aligned labels, and the navy action block `#2D556E` above the `#0B171B` footer. The open mobile menu is 349 px tall and fits the viewport; links are 48 px tall, the active Home link uses heading color with the accent underline, and the Volunteer button is `rgb(77, 183, 169)` with `rgb(14, 27, 31)` text.
- About leader dialog at 390 px light: 343x728 inside the 390x844 viewport, glass `rgba(255, 255, 255, 0.68)` with `backdrop-filter: blur(18px) saturate(1.6)`, inner content scrolls (834 vs 726 px), the close button is visible, "Show baby photo" sets `aria-pressed="true"` and swaps the alt to "Michelle Truong as a young child", and Esc closes the dialog with focus back on "Read more about Michelle Truong". The open light mobile menu shows the active About link underlined in accent and the navy Volunteer button with white text.
- Numbers light: the stat labels under `In progress` and `school districts` sit on the same line; the value `<details>` opens to 1156 px with no clipped content or overflow.

Run for the curriculum page (December 23, 2026, local dev server, headless Chromium at 1440, 1024, and 390 px, after pulling `eb43dda`):

- `npm run build`: exit 0. 1882 modules; JS 528.88 kB (157.85 kB gzip, over Vite's 500 kB chunk-size warning), CSS 58.92 kB (10.74 kB gzip). `public/sitemap.xml` has 9 URLs including `/curriculum`.
- `/curriculum` renders title `Curriculum | Project Digital Divide`, h1 "Eight weeks, one Arduino, built in pairs.", and the five h2 sections; facts 8 / 60 min / 2 / 1; quick links `#safety`, `#overview`, `#weeks`, `#capstone`; canonical `https://www.projectdigitaldivide.org/curriculum`, `robots` `index, follow`, one meta description.
- Week explorer: 8 tabs, one visible panel; clicking tab 3 sets `#week-3`, selects week 3, and shows "Spy Laser Tripwire Alarm"; ArrowRight moves to `#week-4` and focuses `week-tab-4`; the Copy button changes to "Copied" and the status region reads "Code copied to clipboard." On phones the tab row scrolls sideways (2252 px of tabs in a 343 px viewport at 390 px).
- Dark mode: body `rgb(14, 27, 31)`, h1 `rgb(243, 244, 246)`, theme-color `#0E1B1F`, active nav link "Curriculum" with accent underline `rgb(77, 183, 169)`; the `#week-3` deep link opens week 3.
- No horizontal overflow at 1440, 1024, or 390 px (scrollWidth - innerWidth = -15); no console or page errors. The desktop header fits at 1440 (last item right edge 1289 px) and 1024 (max right edge 977 px).
- Legacy classes confirmed as no-ops on this page: hero section background `rgba(0, 0, 0, 0)`, `.accent-bar` background `rgba(0, 0, 0, 0)`, hero figure `box-shadow: none`.
- Screenshots viewed: `/curriculum` at 1440 light (top), 1440 dark (week 3 explorer), and 390 light (top and week explorer).

Run for the curriculum neutral palette pass (December 23, 2026; local build, source greps, HTTP checks, and a local browser check at 1440 and 390 px in both themes):

- `npm run build`: exit 0. 1882 modules; JS 529.26 kB (157.45 kB gzip, over Vite's 500 kB chunk-size warning), CSS 55.87 kB (10.24 kB gzip). `public/sitemap.xml` has 9 URLs including `/curriculum`.
- Source greps across `src/pages/Curriculum.jsx` and `src/components/curriculum/*`: no `brand-slate`, `brand-teal`, `brand-cyan`, `brand-pale`, `hero-wash`, `accent-bar`, `--c-frame-shadow`, `curriculum-tape`, or offset shadows; no hard-coded hex values in curriculum JSX; no pill chips or buttons (the remaining `rounded-full` classes are only small dots and the agenda bar). The built CSS contains `.ca-fill-accent{fill:rgb(var(--c-focus))}` and `.photo-frame`; it contains no `hero-wash`, `accent-bar`, `--c-frame-shadow`, or `curriculum-tape`.
- Browser check (local dev server, headless Chromium at 1440x900 and 390x844, light and dark): `/curriculum` renders title `Curriculum | Project Digital Divide`, h1 "Eight weeks, one Arduino, built in pairs.", and the five h2 sections. Computed styles: body `rgb(250, 249, 246)` light / `rgb(14, 27, 31)` dark; h1 `rgb(17, 24, 28)` / `rgb(243, 244, 246)`; theme-color `#FAF9F6` / `#0E1B1F`; active week tab border `rgb(45, 85, 110)` light / `rgb(77, 183, 169)` dark, 10px radius, `box-shadow: none`; hero art figure `.photo-frame` with 10px radius and the soft shadow (dark shadow variant in dark); code block inverted ink card, `rgb(17, 24, 28)` with `rgb(250, 249, 246)` text in light and `rgb(243, 244, 246)` with `rgb(14, 27, 31)` text in dark, 10px radius, no shadow; material chip 6px radius, `bg-wash` (`rgb(244, 244, 245)` light / `rgb(19, 34, 39)` dark); art linework `rgb(45, 85, 110)` light / `rgb(77, 183, 169)` dark.
- DOM scan of every element and SVG fill/stroke inside `<main>` at top, weeks, Week 7, and capstone: 0 hits for the legacy brand colors (`rgb(26, 92, 117)`, `rgb(39, 134, 147)`, `rgb(70, 192, 169)`, `rgb(163, 232, 222)`), 0 elements with `hero-wash`, `accent-bar`, `curriculum-tape`, or `frame-shadow` classes, 0 pill-shaped text elements. The only box-shadows outside `.photo-frame` are the white rings on the signal-path step dots.
- Week explorer still works: 8 tabs, 2252 px of tabs in a 343 px row with `overflow-x: auto` at 390 px; clicking Week 7 sets `#week-7`; Copy changes to "Copied" with status "Code copied to clipboard."; no horizontal overflow (scrollWidth - innerWidth = -15) at top, safety, weeks, Week 7, and capstone at 1440 and 390 px; no console or page errors. Page height about 6600 px at 1440 and 11282 px at 390.
- Screenshots viewed: 1440 light and dark (hero top, safety + overview, Week 1 panel, Week 1 steps + code, Week 7 missions, capstone); 390 light (hero top, safety, weeks, Week 1 code, Week 7 missions, capstone art) and dark (hero top, weeks, Week 1 code, Week 7 missions, capstone, capstone art).
- Live deploy: Vercel Production deployment `8803735495` for `d14f29e` created 21:13:40 UTC, status `success`; the live homepage serves `/assets/index-CTo_ZSl1.js` (529,318 bytes) and `/assets/index-CeEmYRj0.css` (55,865 bytes), byte-identical (md5) to the local build; `/curriculum` returns 200 SPA HTML and `/sitemap.xml` returns 200 `application/xml` (9 URLs, 1,424 bytes).

Run for the curriculum dark-mode code block fix (December 23, 2026; local dev server in the cloud browser at 1440x900, light and dark):

- Desktop review of `/curriculum` at 1440x900 in light and dark: hero frame, facts row, quick links, safety cards, overview signal path and list, week explorer (tabs, panel header, agenda bar, steps, code block, track cards, instructor notes), capstone frame, pitch frame, closing, and footer. No horizontal overflow (scrollWidth - innerWidth = -15). No other defects found. Phone widths were not rechecked in this pass (the earlier check covered 390x844 in both themes).
- Defect found: in dark mode the `CodeBlock` `bg-heading text-canvas` card flipped to a near-white block (`rgb(243, 244, 246)` background, `rgb(14, 27, 31)` text) inside the dark week panel.
- Fix (`7911eea fix(curriculum): keep code blocks dark in dark mode`): `dark:bg-canvas dark:text-heading` on the figure, `dark:border-heading/15` on the figcaption, `dark:text-heading/65` on the label, and `dark:text-heading/85 dark:hover:bg-heading/10 dark:hover:text-heading dark:focus-visible:ring-heading` on the copy button. Light mode is unchanged (`bg-heading text-canvas`).
- After the fix, computed styles: dark figure background `rgb(14, 27, 31)`, text `rgb(243, 244, 246)`, label `rgba(243, 244, 246, 0.65)`, copy button `rgba(243, 244, 246, 0.85)`; light figure background `rgb(17, 24, 28)` with text `rgb(250, 249, 246)`. Screenshot viewed: 1440 dark Week 1 steps with the code block.
- `npm run build`: exit 0. 1882 modules; JS 529.44 kB (157.48 kB gzip, over Vite's 500 kB chunk-size warning), CSS 56.56 kB (10.32 kB gzip). The built CSS contains `dark\:bg-canvas`.
- Live deploy: Vercel Production deployment `8805084731` for `7911eea` created 22:16:53 UTC, status `success`; the live homepage serves `/assets/index-1ElmrOEy.js` (529,497 bytes) and `/assets/index-CA0S7oDO.css` (56,558 bytes), byte-identical (md5) to the local build; the live CSS contains the dark code block rule and `/sitemap.xml` is byte-identical to `public/sitemap.xml` (9 URLs).

Run on December 23, 2026, for the live domain deploy of `eb43dda` (curl over HTTP; no browser):

- GitHub Production deployment `8803031456` for `eb43dda` created at 20:41:53 UTC, status `success`. Earlier deployment `8802918803` for `2c42e66` (20:36:50 UTC, `success`) served the clean workshop pass + neutral revision.
- `npm run build` of the `eb43dda` tree: exit 0; 1882 modules; JS `/assets/index-gLf70e2S.js` 528.88 kB (157.85 kB gzip), CSS `/assets/index-BRSY21SL.css` 58.92 kB (10.74 kB gzip). Vite prints a chunk-size warning because the JS bundle is over 500 kB. Sitemap regenerated with 9 URLs.
- `https://www.projectdigitaldivide.org/` returns 200 with title `Project Digital Divide | Student-Run Laptop Program in Pearland, TX`, canonical `https://www.projectdigitaldivide.org/`, theme-color `#FAF9F6`, and assets `/assets/index-gLf70e2S.js` + `/assets/index-BRSY21SL.css`; both files are byte-identical (md5) to the local build.
- The live JS bundle contains `/curriculum`, `Arduino Uno`, `/numbers`, `/donate`, `/hardware`, "Where it came from", "Chip in for parts", `first-meeting.mp4`, and `alvin-pickup-hand-truck.jpg`; no `kicker` text.
- `/sitemap.xml` returns 200 (`application/xml`, 1,424 bytes) and is byte-identical to `public/sitemap.xml`: 9 URLs (`/`, `/about`, `/curriculum`, `/newsletter`, `/numbers`, `/volunteer`, `/donate`, both posts; no `/hardware`). `/robots.txt` returns 200 (`text/plain`).
- `/curriculum`, `/numbers`, `/donate`, `/about`, `/newsletter`, `/volunteer`, and `/hardware` return 200 SPA HTML (the `/hardware` -> `/numbers` redirect is client-side and was not run in a browser). `/nope` returns 200, as expected from the rewrite.
- `https://projectdigitaldivide.org/` returns 308 to `https://www.projectdigitaldivide.org/`.
- Files: `/media/first-meeting.mp4` 200 `video/mp4` 9,174,510 bytes; `/media/first-meeting-poster.jpg` 200 `image/jpeg` 46,496 bytes; `/photos/alvin-pickup-hand-truck.jpg` 200 `image/jpeg` 64,808 bytes; `/photos/joshua-working-laptop.jpg` 200 `image/jpeg` 95,246 bytes; `/news/klein-pickup-2.jpg` 200 `image/jpeg` 89,654 bytes; `/PDD2048light.jpg`, `/PDD2048dark.jpeg`, `/logo.webp`, partner logos, `/team/michelle.jpg`, `/bench-joshua.jpg`, and other checked photos return 200 with image content types.
- Not checked: `/curriculum` in a browser (week tabs, `#week-N` hash links, reduce-motion behavior, light/dark layout on the live domain); the other live pages in a browser; the `/hardware` redirect in a browser; form sending.

Not checked in this pass:

- Sending the contact and volunteer forms end to end (needs `RESEND_API_KEY` and a verified sender). Only UI state and validation were exercised.
- The live site in a browser: the December 23 HTTP check of the live deploy passed (see above), but no click-through, screenshots, theme toggle, week-tab test, or browser check of the `/hardware` redirect ran on `www.projectdigitaldivide.org`.
- Browsers other than headless Chromium (no Safari or Firefox run).
- Emulated `prefers-reduced-transparency`, `prefers-contrast`, and `prefers-reduced-motion` in a browser; the CSS rules are present but were not exercised in Playwright.
- First-meeting video playback with sound. Nobody listened to the audio in the workspace.
- Real HTTP 404 status codes on Vercel (the SPA rewrite returns 200 with the noindex page).
- Real phones or tablets; views were emulated at 390x844 in headless Chromium only.
- Touch swipe on the phone week tabs on a real device (the 390 px tab row was measured, not swiped).

## Open items and follow-ups

1. **HCB giving URL.** `src/config.js` has `donate.hcbUrl: null`. Until the team pastes the project's HCB giving-page URL there, the "Chip in for parts" button on `/donate` opens a mailto to `projectdigitaldivide.org@gmail.com` with subject "Chip in for parts". Set the URL and the button becomes "Chip in through HCB" (opens in a new tab).
2. **Valuation sheet decision.** The site keeps the currently published figures: `$9,500` used value, `$27,000` retail replacement value, `$12` unit cost per laptop. The design review notes a separate valuation chat put very-used around `$10,300-$17,200` (cash liquidation about `$8k-$13k`) and brand-new around `$59,700-$95,000`, and that a flyer revision flagged `$12` as an early rough figure. The team must confirm which sheet to stand behind before the next content review. Change values only in `src/data/inventory.js` and keep card totals equal to `inventoryTotals` and `each` equal to `value / count`.
3. **Three photos for the Numbers page.** Shoot on a clean desk in bright light: (1) an open Dell Latitude 3130, (2) a stack of Lenovo 500e Gen 3 Chromebooks, (3) a flat-lay of coiled Dell 65W and Lenovo 45W USB-C chargers. Add them under `public/photos/` (for example `/photos/numbers-dell-3130.jpg`, `/photos/numbers-lenovo-500e.jpg`, `/photos/numbers-chargers.jpg`), update `photo`, `photoAlt`, and `photoCaption` in `inventoryCards`, and remove the `PhotoPlaceholder` for the chargers card. Until then the Dell card uses `/photos/laptop-stacks.jpg`, the Lenovo card uses `/news/klein-pickup-3.jpg`, and the chargers card shows an honest placeholder.
4. **Search Console indexing.** The `google-site-verification` meta tag in `index.html` carries the real token. Confirm the property in Search Console, then request indexing for `/`, `/about`, `/curriculum`, `/newsletter`, `/numbers`, `/volunteer`, `/donate`, `/newsletter/klein-isd-pickup`, and `/newsletter/welcome` (and `/hardware` once so the redirect is picked up). This needs a signed-in Search Console account.
5. **Forms.** Set `RESEND_API_KEY` in Vercel (and local `.env`). Confirm the recipient in `TO_EMAIL` (code default is `josephbhu2010@gmail.com`). Verify `projectdigitaldivide.org` on Resend so mail can come from `team@projectdigitaldivide.org` instead of `onboarding@resend.dev`. Then send one test of each form.
6. **Visual pass on the live site.** The December 23 HTTP check of the live deploy (`7911eea`) passed (assets, sitemap, routes, media, photos; see Checks), and the neutral Curriculum page passed local browser checks at 1440 px in light and dark (including the dark-mode code block fix) and 390 px in both themes, but nobody has clicked through the live site in a browser yet. Click through `/`, `/about`, `/curriculum`, `/newsletter`, both posts, `/numbers`, `/volunteer`, `/donate`, `/hardware`, and an unknown URL at phone and desktop widths in both themes.
7. **Higher-resolution photos.** The 13 LinkedIn photos are 800 px wide. Replace them with camera originals (about 1600 px wide, JPEG around 80) when available.
8. **Instagram photos** must be exported by hand (login wall).
9. **Dead code and clutter.** `src/data/metrics.js`, `src/hooks/useCountUp.js`, and old screenshots at the repo root (`about-quotes-*.png`, `forms-*.png`, `screenshot-*.png`, `screenshots/`, `images/design colors/`) are unused. `README.md` is older than the redesigns. Clean these in a later pass; nothing depends on them.
10. **404 status code.** `vercel.json` rewrites every non-`/api` path to `index.html`, so unknown URLs return HTTP 200 with the noindex 404 page. Add a real 404 response only if tracking or SEO needs it.
11. **Keep district data in sync.** `batches` in `src/data/inventory.js` and `partners` in `src/data/contributors.js` both list Alvin ISD and Klein ISD.
12. **Old clone remotes.** A local clone created before the repo transfer may still have `origin` at `bebepig1437/project-digital-divide`. GitHub redirects it, but update it to `https://github.com/projectdigitaldivide/website.git` when convenient.

## Conventions and "do not break" list

Copy voice: plain English, short active sentences, sentence case headings, real numbers and dates only. No exclamation marks, no emoji, no "Oops", no hype words. Statuses use the team's words: "Collected", "In progress", "First batch". Say "fiscally sponsored by HCB", not "501(c)(3)".

Code conventions:

- React 18 function components and hooks, default exports, `.jsx`/`.js` only.
- Pages start with `<Seo ... />`. Pages never use Helmet directly; every head tag goes through `src/components/Seo.jsx` and `src/lib/seo.js`.
- Style with Tailwind utilities and the semantic tokens. No hard-coded hex colors in components except the fixed navy action block and footer values, the About video scrim (`bg-[#0E1B1F]/25`), the white/translucent button overrides inside the navy block, the soft photo-frame shadow, the dialog/selection/bullet values in `index.css`, and the small fixed white highlights, LED colors, and resistor brown in `src/components/curriculum/curriculum-art.css`.
- Structural borders use `border-line` (1px hairline, no alpha suffix). Links use `.link-accent` (heading text with a 2px accent underline); headlines, stat values, and large numbers use `text-heading`; `#4DB7A9` (brand accent) is for small hits only: link underlines, the "Collected" tag, small check icons, bullet dots, the blockquote rule, the active-nav underline, hero birds, post-title hover, curriculum dots and small line icons, and the dark focus ring. No teal-tinted surfaces, borders, headings, or pills.
- Icons from `lucide-react` at size 14-18, with `aria-hidden="true"` when decorative.
- Data lives in `src/data/`; long-form copy lives in Markdown under `src/content/posts/`; shared classes live in `src/index.css` `@layer components`.
- Do not add dependencies without a clear need. Update these docs when design, data model, or metadata rules change.
- Work on `main`; do not leave session branches on GitHub.

Do not break:

- `data-rh="true"` on managed static SEO tags in `index.html`.
- Title pattern `<Page> | Project Digital Divide`, no `&` in titles or descriptions; page entries in `seo.js` are home, about, curriculum, newsletter, numbers, volunteer, donate, notFound.
- `inventoryCards` used and retail values sum to `inventoryTotals.usedValue` and `inventoryTotals.retailValue` (now 4000 + 4500 + 1000 = 9,500 and 14000 + 10000 + 3000 = 27,000), and each `each` equals `value / count`.
- `/hardware` redirects to `/numbers` and `/donate#contact` is the only contact section; the footer has no contact form.
- Default theme is light; `useTheme.js` and the inline script in `index.html` stay in sync (`#FAF9F6` light, `#0E1B1F` dark), including the `theme-color` meta; storage key `pdd:theme`.
- The `.grain` overlay and `BirdPets` stay `pointer-events-none`; BirdPets is `aria-hidden` decoration on the Home h1.
- Palette stays neutral: no teal-tinted surfaces or borders, no `.hero-wash`, `.accent-bar`, `.stat-card`, `.stat-value`, `.stat-bar`, no accent dashes above headings, no pill buttons or nav pills, and no boxed stat cards. The Home action footer and footer are the only bold navy blocks; `#4DB7A9` stays a small accent. The Curriculum page uses the neutral tokens and shared classes too (`.photo-frame`, `.role-pill`, `.status-tag`, `.link-accent`; no legacy brand keys, 1.5px borders, offset shadows, or removed hooks).
- Email links keep `[overflow-wrap:anywhere]` so `/donate` and `/volunteer` stay free of horizontal overflow at 320px.
- Every photo keeps real alt text and a true caption inside its `.photo-frame`; no stock or AI-generated images.
- The first-meeting video keeps `controls`, `playsInline`, `preload="metadata"`, its poster, the play overlay, and the figcaption "First meeting, 2026." No autoplay, loop, or muted autoplay.
- The leader dialog stays a native `<dialog>` with the glass tokens, `aria-haspopup="dialog"`, `aria-pressed` on the baby toggle, Esc/backdrop close, and focus returning to the card.
- Partner and batch logos keep `.logo-mark`; the dark-mode white plate keeps the Klein ISD mark readable on dark cards.
- The `/curriculum` week explorer keeps its tab semantics (`role="tablist"`, `role="tab"`, `role="tabpanel"`, `aria-selected`), `#week-1`..`#week-8` deep links, keyboard arrows plus Home/End, and copyable code blocks; `/curriculum` stays in `seo.js` and the sitemap.
- Focus rings, skip link, labels, `aria-expanded`/`aria-pressed`, and status text stay in place.
- The Vercel project stays connected to `projectdigitaldivide/website` branch `main` with the custom domains attached; pushes to `main` must produce Production deployments.

## Troubleshooting

- **The live site does not show a recent change.** Check the latest Production deployment (Vercel dashboard -> Deployments, or GitHub repo -> Deployments). If it is for an older commit, check Settings -> Git in Vercel for `projectdigitaldivide/website` + `main`, check the Vercel GitHub app's org access, then redeploy or push a new commit. See "Hosting, domain, and deployment" above.
- **A route shows the 404 page after refresh on Vercel but works locally.** `vercel.json` must keep the rewrite of non-`/api` paths to `/index.html`. Do not remove it.
- **`/hardware` shows the Numbers page.** That is intended: `App.jsx` redirects `/hardware` to `/numbers`.
- **The Donate "Chip in" button opens email instead of HCB.** `donate.hcbUrl` in `src/config.js` is still `null`. Paste the HCB giving-page URL, commit, and deploy.
- **Contact or volunteer form returns "Email service is not configured."** `RESEND_API_KEY` is missing in the Vercel environment (or local `.env`). Add it and redeploy.
- **Form send fails with 502 or Resend rejects the sender.** While using `onboarding@resend.dev`, `TO_EMAIL` must be the Resend account owner email. Verify `projectdigitaldivide.org` on Resend before using `team@projectdigitaldivide.org` as `FROM_EMAIL`.
- **Build fails in `generate-sitemap.mjs`.** Check `src/content/posts/` for a malformed Markdown file and that `src/content/posts` exists; the script reads frontmatter and writes `public/sitemap.xml`.
- **A post does not appear in the newsletter or sitemap.** Confirm it has valid frontmatter `title` and `date` (YYYY-MM-DD); `src/lib/posts.js` sorts by date and the sitemap includes only posts with a `date`.
- **Photo or logo shows a fallback or a broken image.** Check the path in `src/data/photos.js`, `inventoryCards`, or Markdown against files in `public/`; paths are root-relative (`/photos/...`, `/news/...`).
- **A border looks invisible.** `line` is the hairline border color (`#E4E4E7` light / `#263940` dark). Use `border-line` at 1px, not `border-line/15`; alpha modifiers make it nearly invisible.
- **A pale teal band or accent dash appears.** `.hero-wash` and `.accent-bar` were removed in the neutral revision. Page headers are plain canvas and headings have no bar above them; do not reintroduce either class.
- **Vite dev server returns 403 "Blocked request. This host is not allowed" in the cloud preview.** Run Vite with a gitignored config that adds the preview hostname to `server.allowedHosts` (for example `.freebuff/vite.preview.config.mjs` merging `vite.config.js`).
- **Video does not play or shows the SPA HTML instead of the file.** Make sure `public/media/first-meeting.mp4` and the poster exist in the repo and the deployed build; check that `/media/...` is not rewritten (the rewrite skips `/api/` only, but Vercel serves existing static files first). Verify with `curl -I` that `content-type` is `video/mp4`.

## Change log

- **December 22-23, 2026 (before the redesign):** PR #1 adds the Klein ISD pickup article with photos and updates the pilot laptop count to 200. `main` gets the 400-item inventory data and handoff docs.
- **December 23, 2026:** Full "bench log" redesign, SEO unification, photo pass from LinkedIn, value display switched to low-end totals, `/hardware` page, repo moved to `projectdigitaldivide/website`, PR #2 opened and merged (`710323d`), repo links fixed (`7c00f88`), nonprofit status removed from JSON-LD (`a9c7065`), first-meeting video added (`7b51fc1`), handoff docs updated (`4ea8e16`).
- **December 23, 2026 (after merge):** PR #1's original commits merged into `main` (`1cc4931`); merged Freebuff branch deleted; Vercel project reconnected to the new repo; empty commit `16c56cf` triggered the production deploy; live site verified on the new design; this handoff rewritten as the full master reference.
- **December 23, 2026 (Search Console, PR #3 and PR #4):** real Google Search Console verification token in `index.html` (`dab6131`); the 13th LinkedIn photo (`public/photos/alvin-pickup-hand-truck.jpg`) and `public/photos/README.md` added; hand truck photo placed in the Welcome post and the old Hardware photo log.
- **December 23, 2026 (clean workshop pass, first build):** Spec `docs/superpowers/specs/2026-12-23-clean-workshop-review.md` and plan `docs/superpowers/plans/2026-12-23-clean-workshop-redesign.md` added. The palette, frame, nav, stat, and button details in this entry describe the first build; the neutral palette revision entry below supersedes them. First-build palette tokens and shared classes (`.photo-frame`, `.stat-card`, `.role-pill`, `.leader-dialog`, `.hero-wash`, `.accent-bar`, `.tilt-l`/`.tilt-r`; replaced by the neutral revision below); theme-color set to `#F7FBFA` / `#0D1B20` in that build. Home cut to five sections; `GlassImpactLedger` and `HardwareAcceptanceMatrix` removed; Klein post cover changed to `klein-pickup-1.jpg`. `/hardware` renamed to `/numbers` with `Numbers.jsx` (photo inventory cards, OS bench notes, hand truck photo, value-method `<details>`), `Hardware.jsx` removed, `/hardware` redirect added, `chargerCodeNote` and `inventoryItems` removed from `inventory.js`. About rebuilt with a framed gallery strip, two-column video feature with play overlay, 3-column `TeamGrid` + native glass `<dialog>` with baby-photo toggle, 1:1 contributor photos, shorter Michelle bio, hooks on all leads, single Heather Brown quote. Volunteer rebuilt with bench photo, four role labels as required radio inputs, no "About you"/"Your help" legends, submit "Count me in". New `/donate` page with three option cards (parts anchor chips, Amazon wishlist, laptop drop-off) and the `#contact` form; contact section removed from the global footer; `donate` config added (`hcbUrl: null`, `wishlistUrl`). Navbar/Footer links updated (Numbers, Donate); desktop nav at `lg`; active pill. Newsletter pages use photo frames; 404 links Home/Numbers/Donate. Session branch `freebuff/5d956d327c560313e63e9e05` merged and deleted locally and on GitHub. Follow-up polish: hand truck photo added to Numbers "Where it came from", chips on Donate cards 2 and 3, small accent text moved to `brand-slate` for contrast, status-done on `brand-slate`, footer small text raised to white/80, `ErrorBoundary` and `PhotoPlaceholder` border classes updated. Working tree polish edits on top of merge `240fc24` were committed and pushed to `main` right after this pass.
- **December 23, 2026 (neutral palette revision):** The first clean-workshop build's mint-tinted surfaces, borders, pills, accent dashes, boxed stats, and `#278693` buttons read as clinical, so the palette and shapes were replaced while the layout stayed. New tokens: light canvas `#FAF9F6`, wash `#F4F4F5`, surface `#FFFFFF`, heading `#11181C`, ink `#4B5563`, muted `#656E7A`, line `#E4E4E7`, focus `#2D556E`; dark canvas `#0E1B1F`, wash `#132227`, surface `#17282E`, raised `#1C3038`, heading `#F3F4F6`, ink `#9FB1B8`, muted `#80969E`, line `#263940`, focus `#4DB7A9`. Removed `--c-frame-shadow`, `.hero-wash`, `.accent-bar`, `.stat-card`, `.stat-value`, `.stat-bar`. Added `.link-accent` and brand keys `navy #2D556E`, `navyDeep #1F3F52`, `accent #4DB7A9`, `accentSoft #67C9BD`. Buttons are `rounded-lg` 8px: primary navy `#2D556E` with white text in light (7.9:1) and accent `#4DB7A9` with dark text in dark (7.2:1); secondary hairline surface. `.photo-frame` is `rounded-[10px]`, 1px `border-line`, soft neutral shadow (offset shadow removed), inner `rounded-[6px]`, captions `text-muted`. `.status-tag` and `.role-pill` are `rounded-md`; `status-done` is accent with `#0E1B1F` text in both themes; role labels neutral. `StatGrid` is an open row with hairline dividers. Navbar active link is plain semibold text with a 2px accent underline (no pill). Home hero has no wash band, accent bar, or photo panel; `BirdPets` are `text-brand-accent`. The Home action footer is one full-width navy `#2D556E` block with translucent cards and white/outlined buttons; the footer is `#1F3F52` in light and `#0B171B` in dark. Page headers are plain canvas. Glass leader dialog kept with adjusted tokens (20px radius, `rgba(255,255,255,0.68)` light / `rgba(23,40,46,0.72)` dark, `#4DB7A9`/`#2D556E` backdrop); About play button navy (dark accent); Volunteer radio options `rounded-lg` (selected navy, dark accent); email links get `[overflow-wrap:anywhere]`; theme-color `#FAF9F6` / `#0E1B1F`. Commit subject: `polish(clean-workshop): switch to neutral 90/10 palette, hairline frames, open stat row` (on `586e947`).
- **December 23, 2026 (dark-mode page review):** Reviewed `/about`, `/numbers`, `/donate`, `/newsletter`, and both posts in dark mode at 1440 px (full-page screenshots). Added `.logo-mark` for partner/batch logos (About, Numbers) so dark-navy logos sit on a small white plate in dark mode; light mode unchanged. Commit subject `fix(dark): keep partner logos readable on dark cards`.
- **December 23, 2026 (390 px dark-mode page review):** Reviewed `/about`, `/numbers`, `/donate`, `/newsletter`, and both posts at 390x844 in dark mode. Fixed stat label alignment on Numbers (`StatGrid` value min-heights) and logo sizing before lazy load (`logoWidth`/`logoHeight` in `partners` and `batches`, passed to `width`/`height` on the logo images). Commit subject `fix(mobile-dark): align Numbers stat labels and size partner logos before load`.
- **December 23, 2026 (390 px light-mode page review and Home dark-mode review):** Reviewed `/about`, `/numbers`, `/donate`, `/newsletter`, `/newsletter/klein-isd-pickup`, and `/newsletter/welcome` in light mode at 390x844, and Home in dark mode at 390x844. No defects found; docs-only commit `docs: record 390 px light-mode and Home dark-mode reviews`.
- **December 23, 2026 (curriculum page):** `eb43dda feat(curriculum): add the eight-week Arduino workshop tab` adds `/curriculum` (`Curriculum.jsx`, `src/data/curriculum.js`, `src/components/curriculum/*`), the `curriculum` SEO entry, the `/curriculum` sitemap URL (9 URLs), and Curriculum links in the Navbar and Footer. Docs updated separately (`docs: record curriculum page in the handoff`).
- **December 23, 2026 (live deploy and domain check):** Vercel Production deployments `8803031456` for `eb43dda` (20:41:53 UTC, `success`) and `8802918803` for `2c42e66` (20:36:50 UTC, `success`). The live site serves `eb43dda`: live JS `/assets/index-gLf70e2S.js` (528.88 kB, 157.85 kB gzip) and CSS `/assets/index-BRSY21SL.css` (58.92 kB, 10.74 kB gzip) are byte-identical to a local build of `main`; `sitemap.xml` matches `public/sitemap.xml` (9 URLs with `/curriculum`, `/numbers`, `/donate`); the live bundle contains the Curriculum, Numbers, and Donate routes; `/curriculum` and the other routes return 200 SPA HTML; media and photos return 200 with the right content types; the apex redirects 308 to `www`. Not checked: the live site in a browser.
- **December 23, 2026 (curriculum neutral palette pass):** `d14f29e refactor(curriculum): move the page to the neutral palette and shared classes` moves `/curriculum` off the legacy brand keys and removed hooks. Plain canvas hero (no `hero-wash`, no accent bars), `.photo-frame` figures for hero/week/capstone art on `bg-wash`, `rounded-[10px] border border-line` cards, `rounded-md` chips and `.role-pill` mission concepts, `.link-accent` quick links, neutral `bg-heading text-canvas` code blocks with a `rounded-lg` copy button, `brand-navy`/`brand-accent` accents and art linework via `.ca-*` classes in `curriculum-art.css` (no hex values in JSX), `.curriculum-tape` removed from `curriculum.css`. Vercel Production deployment `8803735495` for `d14f29e` succeeded at 21:13:41 UTC; live JS `/assets/index-CTo_ZSl1.js` and CSS `/assets/index-CeEmYRj0.css` match a local build. Browser checked on the local dev server at 1440 and 390 px in both themes (see Checks). Docs updated separately (`docs(handoff): record the curriculum neutral palette pass`, then `docs(handoff): record the curriculum palette browser check`).
- **December 23, 2026 (curriculum dark-mode code block fix):** Desktop review of `/curriculum` at 1440 px in light and dark on the local dev server (hero frames, cards, agenda bar, week explorer, capstone) found one defect: in dark mode the `CodeBlock` `bg-heading text-canvas` card flipped to a near-white block. `7911eea fix(curriculum): keep code blocks dark in dark mode` adds `dark:bg-canvas dark:text-heading` plus heading-based dark variants for the header border, label, copy button, hover, and focus ring, so code blocks stay dark in both themes; light mode is unchanged. Vercel Production deployment `8805084731` for `7911eea` succeeded at 22:16:53 UTC; live JS `/assets/index-1ElmrOEy.js` and CSS `/assets/index-CA0S7oDO.css` match a local build. Phone widths were not rechecked in this pass. Docs updated separately (`docs(handoff): record the curriculum dark-mode code block fix`).
- **Open after this pass:** HCB giving URL, valuation sheet confirmation, three Numbers photos, form end-to-end test, browser click-through on the live site (see Open items). The live-domain HTTP check is done, and the neutral Curriculum page was browser-checked locally at 1440 and 390 px in both themes; a browser click-through on the live site is still open.

## For an AI agent or a new maintainer

1. Read this file and chapter 5 ("do not break" list and file map) before editing. Work on `main`; do not create or leave session branches.
2. Use `npm run build` to verify code changes; use `curl` on the live site and check Vercel deployments to verify deploys.
3. Keep facts real and keep the existing structure, tokens, and metadata patterns. Do not add pages, sign-in, databases, analytics, or new dependencies unless asked.
4. Commit with the existing message style (`type(scope): summary`), push to `main` (or open a PR), and update this handoff when behavior, data, or deploy setup changes.
