# Project Digital Divide - Website Handoff

Last updated: December 23, 2026 (after the first Vercel production deploy from the new org repo)

- Repo: https://github.com/projectdigitaldivide/website (owner: `projectdigitaldivide` organization, public)
- Live site: https://www.projectdigitaldivide.org (canonical host). https://projectdigitaldivide.org redirects (HTTP 308) to `www`.
- Hosting: Vercel. The project is connected to `projectdigitaldivide/website`, production branch `main`.
- Team: Michelle Truong, Joseph Hu, Joshua de Leon - Pearland, Texas
- Contact: projectdigitaldivide.org@gmail.com

This is the handoff for the website. Read it before changing anything. It is the master reference for the whole site: what the project is, how the code is organized, where it is hosted, how to deploy it, how to edit every kind of content, the design and SEO rules, the media files, what was checked, what is still open, and the current git history.

## Chapters

1. [Project facts, stack, routes, and pages](docs/handoff/01-project-and-pages.md)
2. [Design direction ("The bench log") and design system](docs/handoff/02-design-and-system.md)
3. [Editing content and data, and SEO](docs/handoff/03-data-and-seo.md)
4. [Photos, media, and the first-meeting video](docs/handoff/04-photos-and-video.md)
5. [Work history, checks, open items, conventions, file map](docs/handoff/05-history-checks-open-items.md)

## Current state at a glance (December 23, 2026)

| Item | Value |
| --- | --- |
| Default branch on GitHub | `main` - holds the December redesign, the SEO fixes, the first-meeting video, these docs, and the post-merge housekeeping |
| Latest code commit | `16c56cf` - `chore: trigger Vercel production deploy` (empty commit, December 23, 2026 15:08 UTC). This handoff rewrite is the next commit on `main`. |
| Branches on GitHub | `main` only. `freebuff/1ee9c8d570a6b5ee50db09bd` was merged by PR #2 and deleted on December 23, 2026 |
| Pull requests | PR #1 and PR #2 both merged. No open PRs. |
| Production deployment | Vercel production deploy for `16c56cf` created 2026-12-23 15:08:49 UTC; live HTML updated 15:09:03 UTC |
| Live site content | New design confirmed live: new page title and hashed JS/CSS bundles, video served as `video/mp4` |
| Working tree | Clean after the docs commit |
| Current docs | `HANDOFF.md` + 5 chapters in `docs/handoff/` |

### Where things stand

The repo moved from `bebepig1437/project-digital-divide` to the organization `projectdigitaldivide/website` on December 23, 2026. GitHub redirects the old URL, so an old local `origin` still works, but new clones should use the org URL.

PR #2 (`https://github.com/projectdigitaldivide/website/pull/2`) merged the redesign branch into `main` at merge commit `710323d`. PR #1's two commits were merged into `main`'s history at `1cc4931` (their file changes were already on `main` as `6a4e5d3` and `a364ec4`, so the file tree did not change). The Freebuff branch was deleted from GitHub; only `main` remains.

After the repo move, Vercel stopped deploying new commits. The Vercel project was reconnected to `projectdigitaldivide/website`, and a new push was needed to start a build. The empty commit `16c56cf` triggered the production deployment on December 23, 2026 at 15:08 UTC, and the new design went live at 15:09 UTC.

The first-meeting video arrived through Google Drive and is on the About page (chapter 4, section 9.4). The raw `.mov` is not in the repo. Open items are listed below and in chapter 5.

## The one-paragraph summary

Project Digital Divide is a student-run laptop program in Pearland, Texas. The site is a React 18 + Vite 5 + Tailwind 3.4 single-page app deployed on Vercel. It has a Markdown newsletter, a Hardware page that documents 400 collected items and their low-end value ($9,500 used / $27,000 retail replacement), and contact and volunteer forms that email the team through a Resend-backed Vercel function. In December 2026 the site was rebuilt around a "bench log" design direction: warm paper canvas, deep slate ink, one teal accent from the logo, three typefaces (Bricolage Grotesque for display, Instrument Sans for body, IBM Plex Mono for data and captions), hairline rules instead of cards, and real photos from the project's pickups and build sessions with plain captions. The About page also carries a 32-second first-meeting video between the photo strip and the team section. Every title follows `<Page> | Project Digital Divide`, every page has its own description, and `src/lib/seo.js` + `src/components/Seo.jsx` are the single source for page metadata.

## Project facts (use only real facts)

- **Who:** student-run laptop program in Pearland, Texas, serving Greater Houston. Active leads: Michelle Truong (Narrative & Workshops), Joseph Hu (Operations & Web), Joshua de Leon (Hardware & Systems). Inactive leads kept in `src/data/team.js` with `active: false`: Sahil Mohammed, Kaleb Wu. Wider circle: Evelyn Kamal (Klein ISD Outreach Lead), Rico de Leon (parent volunteer). Sponsors list is empty; the page shows "Be our first sponsor".
- **What:** students collect laptops retired by school districts, install an OS, basic tools, and guardrails, and get devices to students at no cost to families. Three placement models: Build It, Keep It workshops, counselor referrals through school staff, and a community lending library.
- **Collected hardware:** Alvin ISD - 100 Dell Latitude 3130 laptops (4 GB RAM) and 100 Dell 65W USB-C chargers (first batch, 2026). Klein ISD - 100 Lenovo 500e Gen 3 Chromebooks and 100 Lenovo 45W USB-C chargers (second batch, December 2026).
- **Totals:** 400 items from 2 districts (200 laptops and 200 chargers). Pilot status: 200 laptops sourced, $12 unit cost per laptop, devices deployed "In progress", workshops run "In progress". Inventory last updated December 23, 2026.
- **Value (low-end estimates, not appraisals):** $9,500 used resale value and $27,000 retail replacement value. The breakdown table and per-unit figures live in `src/data/inventory.js` (chapter 3).
- **Fiscal sponsor:** HCB (https://hackclub.com/hcb). The project is not itself a 501(c)(3), so the JSON-LD does not declare `nonprofitStatus` (removed in `a9c7065`).
- **Socials:** Instagram https://www.instagram.com/projectdigitaldivide/ ; GitHub https://github.com/projectdigitaldivide/website ; Amazon wishlist link in the contact section (`id="contact"`). Email: projectdigitaldivide.org@gmail.com.
- **Never invent** numbers, quotes, specs, events, photos, or partner names.

## Routes and pages

| Route | Page file | Title | Purpose |
| --- | --- | --- | --- |
| `/` | `src/pages/Home.jsx` | Project Digital Divide \| Student-Run Laptop Program in Pearland, TX | Hero with perched birds, mission, ledger, bench/placement, photo roll, districts, latest posts, volunteer call |
| `/about` | `src/pages/About.jsx` | About \| Project Digital Divide | Team, photo strip, first-meeting video, leads, wider circle, school staff quotes |
| `/newsletter` | `src/pages/Newsletter.jsx` | Newsletter \| Project Digital Divide | Featured post plus earlier posts |
| `/newsletter/:slug` | `src/pages/NewsletterPost.jsx` | `<Post title>` \| Project Digital Divide | Markdown article; unknown slug shows "Post not found" with noindex |
| `/hardware` | `src/pages/Hardware.jsx` | Hardware \| Project Digital Divide | Value summary, breakdown table, value notes, districts, photo log |
| `/volunteer` | `src/pages/Volunteer.jsx` | Volunteer \| Project Digital Divide | Interest areas and volunteer form (contact section hidden here) |
| `*` | `src/pages/NotFound.jsx` | Page not found \| Project Digital Divide | 404 page with noindex and links to Home, Hardware, Newsletter |

Global chrome (`src/components/Layout.jsx`): skip link, sticky `Navbar`, `<main id="main">`, `Footer` (with the contact section above it on every page except `/volunteer`), a fixed `.grain` overlay, and scroll-to-top/hash handling. There is no `/contact` route; contact is the section with `id="contact"`. Full section-by-section page descriptions are in chapter 1, section 4.

## Tech stack and project layout

- React 18.3 + Vite 5.4 + Tailwind CSS 3.4, plain JavaScript/JSX (no TypeScript).
- React Router 6 (client-side routing), react-helmet-async (page head), react-markdown + remark-gfm (newsletter posts), lucide-react (icons).
- Forms: `api/submit.js` is a Vercel serverless function that emails contact and volunteer submissions through Resend. Local dev mounts the same handler on `POST /api/submit` through a Vite middleware in `vite.config.js`.
- Build: `npm run build` runs `node scripts/generate-sitemap.mjs` (writes `public/sitemap.xml`) and then `vite build` (output `dist/`).
- No database, no login, no analytics, no tests framework configured.

Top-level layout:

```
index.html            Head defaults, theme pre-paint script, fonts, JSON-LD
src/main.jsx          HelmetProvider + BrowserRouter + App
src/App.jsx           Routes
src/pages/            Home, About, Newsletter, NewsletterPost, Hardware, Volunteer, NotFound
src/components/       Navbar, Footer, Layout, ContactForm, Seo, GlassImpactLedger,
                      HardwareAcceptanceMatrix, TeamHorizonExpander, WiderCircle,
                      Testimonials, ThemeToggle, Reveal, ErrorBoundary, PhotoPlaceholder,
                      BirdPets/ (decorative perched birds with own README)
src/data/             inventory.js, photos.js, team.js, contributors.js, testimonials.js, metrics.js (unused)
src/content/posts/    Klein ISD pickup + welcome Markdown posts
src/lib/              seo.js (titles/descriptions), posts.js (Markdown loader)
src/hooks/            useTheme.js, useInView.js, useCountUp.js (unused)
src/index.css         Tokens, shared classes, prose styles, grain, bird animations
api/submit.js         Contact + volunteer email handler (Resend)
scripts/              generate-sitemap.mjs
public/               logo files, photos/, news/, team/, partners/, media/, robots.txt, sitemap.xml
docs/handoff/         Handoff chapters 1-5
vercel.json           SPA rewrites (all non-/api paths -> /index.html)
```

The full file map with the role of every file is in chapter 5, section 14.

## Repository and git history

- Repo: `projectdigitaldivide/website` (organization `projectdigitaldivide`), public, default branch `main`, branch protection off (direct pushes work; PRs are the normal path).
- The repo was transferred from `bebepig1437/project-digital-divide`. GitHub redirects the old URL for git operations, so a clone with the old `origin` URL still fetches and pushes. To point a clone at the new URL: `git remote set-url origin https://github.com/projectdigitaldivide/website.git`.
- Only `main` exists on GitHub. The working branch `freebuff/1ee9c8d570a6b5ee50db09bd` was deleted on December 23, 2026 after PR #2 merged. `refs/pull/1/head` and `refs/pull/2/head` still exist on GitHub for historical reference.
- PR #1 (`content(blog): Add blogpost for Klein`) was merged into `main` through rebased copies `6a4e5d3` and `a364ec4`. On December 23, 2026, merge commit `1cc4931` brought the original PR #1 commits (`4fc6975` and `921942a`) into `main`'s history. No files changed in that merge.
- The empty commit `16c56cf` was made to trigger a Vercel production build after reconnecting the project. It has no file changes.

Recent history (newest first):

| Commit | Date (UTC) | What it does |
| --- | --- | --- |
| `16c56cf` | 2026-12-23 15:08 | `chore: trigger Vercel production deploy` (empty commit; started the production build that made the redesign live) |
| `1cc4931` | 2026-12-23 14:42 | Merge PR #1 commits (`4fc6975`, `921942a`) into `main`; tree unchanged |
| `710323d` | 2026-12-23 04:40 | Merge PR #2: redesign, fixes, and first-meeting video |
| `4ea8e16` | 2026-12-23 04:40 | Docs update for the video, fixes, and PR merge |
| `7b51fc1` | 2026-12-23 04:34 | First-meeting video on the About page |
| `a9c7065` | 2026-12-23 03:43 | Remove incorrect 501(c)(3) status from JSON-LD |
| `7c00f88` | 2026-12-23 03:42 | Point footer and JSON-LD repo links at the org repo |
| `255e237` | 2026-12-23 03:03 | Redesign pages around the hardware ledger and photo log |
| `dbbf1b6` | 2026-12-23 03:03 | Handoff docs committed to `main` (first version) |
| `a364ec4` | 2026-12-23 00:43 | Klein ISD pickup article with photos (PR #1, rebased) |
| `6a4e5d3` | 2026-12-22 22:58 | Pilot laptop count to 200 from Alvin and Klein ISD (PR #1, rebased) |
| `de8c87c` | 2026-12-19 | Contributor count refresh |

## Hosting, domain, and deployment

The site is hosted on Vercel.

- **Project git connection:** `projectdigitaldivide/website`, production branch `main`. Root directory is the repo root (default). Build command is `npm run build` from `package.json`; output is `dist/`. `vercel.json` rewrites every path except `/api/*` to `/index.html` (single-page app), so deep links like `/hardware` work on refresh. A side effect: an unknown URL returns HTTP 200 with the noindex 404 page, not HTTP 404.
- **How a deploy happens:** push (or merge) to `main` -> Vercel receives the GitHub webhook -> builds the site -> creates a Production deployment -> switches the domain to it. Preview deployments happen for pull request branches. Check GitHub deployments at `https://github.com/projectdigitaldivide/website/deployments` or via the API.
- **December 23 deploy incident:** after the repo moved to the `projectdigitaldivide` organization, Vercel stopped creating deployments. The live site stayed on the old Production deployment from `a364ec4` (December 23, 01:52 UTC) even though `main` had PR #2. Reconnecting the Vercel project to `projectdigitaldivide/website` did not deploy by itself; a new push was required. The empty commit `16c56cf` was pushed to `main` at 15:08 UTC. Vercel created a Production deployment for `16c56cf` at 15:08:49 UTC, and the live HTML updated at 15:09:03 UTC.
- **Verified live after that deploy (December 23, 2026):**
  - `https://www.projectdigitaldivide.org/` returns 200 with the new title `Project Digital Divide | Student-Run Laptop Program in Pearland, TX` and new hashed assets (`/assets/index-yj1_pYZv.js`, `/assets/index-COL22Ovo.css`).
  - `https://projectdigitaldivide.org/` returns 308 to `https://www.projectdigitaldivide.org/`.
  - `/media/first-meeting.mp4` returns 200 with `content-type: video/mp4` and 9,174,510 bytes; `/media/first-meeting-poster.jpg` returns 200 with `content-type: image/jpeg`.
  - `/about` returns 200 (the SPA fallback serves the app for all page routes).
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
- Both forms post JSON to `/api/submit` with a hidden honeypot field `_gotcha` (bots get a fake 200). Contact sends `form: "contact"`, volunteer sends `form: "volunteer"` with grade, school, interest area, skills, availability, and why-join fields.
- The handler validates name and email, builds plain text + HTML email, sends through `https://api.resend.com/emails` with `reply_to` set to the sender, and returns 200 `{ ok: true }`. Errors: 400 bad input, 405 non-POST, 500 missing key or unexpected error, 502 Resend failure.
- Form UI states: loading, success, and error messages are built into `ContactForm.jsx` and `Volunteer.jsx`. Sending end to end has not been tested (see Checks).

## Local development

```bash
npm install
npm run dev       # Vite dev server, default http://localhost:5173; POST /api/submit works through the Vite middleware
npm run build     # runs scripts/generate-sitemap.mjs, then vite build to dist/
npm run preview   # serves the production build locally
```

- The build rewrites `public/sitemap.xml`: currently 7 URLs (5 static routes + 2 dated posts). It is committed; commit the refreshed file when routes or posts change.
- Node 18+ is expected for Vite 5; no `engines` field is set in `package.json`.
- To run the dev server on the network: `npm run dev -- --host 0.0.0.0 --port 3000`.
- `README.md` is older than the December redesign and partly out of date (file tree, pages, data notes). This handoff and its chapters are the current reference.

## Editing content - quick reference

| To change... | Edit | Details |
| --- | --- | --- |
| Newsletter post | `src/content/posts/<slug>.md` | Filename is the URL slug. Frontmatter: `title`, `date` (YYYY-MM-DD), `status`, `excerpt`, `image`, `imageAlt`. Body is GitHub Markdown. Run `npm run build` to refresh the sitemap. Chapter 3, section 7.1 |
| Inventory totals, item values, notes, batches, pilot status | `src/data/inventory.js` | Item `used.value` / `retail.value` must sum to totals, `each` = `value / 100`. Chapter 3, section 7.2 |
| Team leads and bios | `src/data/team.js` | `active: false` hides a member. Photo + baby photo paths under `/team/`. Chapter 3, section 7.3 |
| Contributors, partner districts, sponsors | `src/data/contributors.js` | Keep `partners` in sync with `batches` in `inventory.js`. Chapter 3, section 7.3 |
| About quotes | `src/data/testimonials.js` | `aboutTestimonials` (the legacy `testimonials` export is unused). |
| Gallery photos and captions | `src/data/photos.js` | Photo files live in `public/news/` and `public/photos/`; record `src`, `alt`, `caption`. Chapter 4 |
| Page copy / sections | `src/pages/*.jsx` | Follow the design rules in chapter 2. |
| Page titles and descriptions | `src/lib/seo.js` | One source for all page metadata; keep the `<Page> | Project Digital Divide` pattern. Chapter 3, section 8 |
| Sitemap routes | `scripts/generate-sitemap.mjs` | Static routes list; posts with a `date` are added automatically. Chapter 3, section 8.4 |
| Static head tags, JSON-LD, fonts | `index.html` | Managed tags keep `data-rh="true"`; Home defaults for crawlers. Chapter 3, section 8.3 |
| Form endpoint / email / socials | `src/config.js`, `api/submit.js` | `site.email`, Instagram URL, `SUBMIT_ENDPOINT`; server handler + env vars. |
| Theme default and colors | `src/hooks/useTheme.js`, `src/index.css`, `tailwind.config.js` | Storage key `pdd:theme`; inline pre-paint script in `index.html` must stay in sync. Chapter 2 |
| Nav links / footer links | `src/components/Navbar.jsx`, `src/components/Footer.jsx` | Footer GitHub link points to the org repo. |
| First-meeting video / poster | `public/media/first-meeting.mp4`, `public/media/first-meeting-poster.jpg` | Embedded on About with controls, poster, no autoplay. Chapter 4, section 9.4 |

## Design system in brief

The look is "the bench log": an honest workshop field notebook with a warm paper canvas, deep slate ink, one teal accent from the logo, hairline rules instead of cards, real photos with plain mono captions, and left-aligned editorial layouts.

- **Fonts:** Bricolage Grotesque (display), Instrument Sans (body), IBM Plex Mono (data, captions, kickers), loaded from Google Fonts in `index.html`.
- **Tokens:** semantic CSS variables in `src/index.css` (`canvas`, `wash`, `surface`, `raised`, `ink`, `muted`, `heading`, `line`, `focus`) exposed in `tailwind.config.js`. Light and dark themes are equal; dark mode uses `.dark` on `<html>`. Accent text: `text-teal-700 dark:text-brand-cyan`. Borders: `border-line/15`, `/20`, `/25`, `/30`.
- **Rules:** section rhythm `py-20 sm:py-28` inside `.container-content` (max 76rem); radius 4px for photos/thumbnails, 6px for buttons/inputs/panels, nothing larger; no shadows; mono sentence-case labels; photos 3:2 with `rounded-[4px] border border-line/15`.
- **Motion:** `Reveal` fade + 8px lift (300ms, once), 150ms hovers, reduced-motion media query turns animation off. Only the perched `BirdPets` birds on the Home h1 loop or idle.
- **Banned:** gradients, glassmorphism, equal three-card rows, big rounded cards, drop shadows, pill eyebrow badges, quote icons, decorative 01/02 numbering, icons in colored circles, emoji, exclamation marks, invented facts.
- **Accessibility:** skip link, focus-visible outlines, aria labels/expanded/pressed, real alt text, one h1 per page, status as text, hidden table caption.
- Full details (type scale, token table, classes, responsive behavior): chapter 2.

## Photos and video in brief

- 12 real photos from the project's LinkedIn posts (800 px wide) live in `public/news/` (3 Klein ISD photos) and `public/photos/` (9 Alvin/build photos). Older assets: `bench-joshua.jpg`, `PDD2048light.jpg`, `PDD2048dark.jpeg`, `logo.webp`, `logo.png`, partner logos, team headshots and baby photos. No stock or AI-generated images.
- Galleries in `src/data/photos.js`: `homeGallery` (8), `aboutGallery` (3), `hardwareGallery` (4). Posts carry their own image lines with captions.
- Video: `public/media/first-meeting.mp4` - 9,174,510 bytes, 32.2 s, 1280x720, 30 fps, H.264 High/yuv420p, AAC 128k stereo, faststart. Poster: `public/media/first-meeting-poster.jpg` (46,496 bytes, frame at 3.6 s). Raw `.mov` is not in the repo. Embedded on About between the photo strip and the team section with `controls`, `playsInline`, `preload="metadata"`, caption "First meeting, 2026.", no autoplay/loop/muted autoplay.
- Full file list, sources, captions, treatment, compression commands: chapter 4.

## SEO and metadata in brief

- Every page renders `<Seo />` first; `Seo.jsx` is the only Helmet user. `src/lib/seo.js` holds `siteUrl` (`https://www.projectdigitaldivide.org`), `siteName`, `defaultImage`, and title/description/path for home, about, newsletter, hardware, volunteer, notFound.
- Titles: Home `Project Digital Divide | Student-Run Laptop Program in Pearland, TX`; other pages `<Page> | Project Digital Divide`; posts `<Post title> | Project Digital Divide`; 404 `Page not found | Project Digital Divide`. No `&` in titles or descriptions.
- Managed static tags in `index.html` carry `data-rh="true"` so Helmet replaces them instead of adding duplicates. Do not remove the attribute.
- Each page emits one title, description, robots value (`index, follow` or `noindex`), canonical (except 404), Open Graph, and Twitter tags. Posts use `type="article"`, `summary_large_image`, and the post's cover image.
- `public/robots.txt` allows all crawlers and points to the www sitemap. `public/sitemap.xml` is generated at build time (7 URLs).
- JSON-LD in `index.html`: NGO schema with name, URL, logo, email, Pearland TX address, areaServed, and `sameAs` pointing to the org GitHub repo. No `nonprofitStatus`.
- `google-site-verification` in `index.html` uses the real token `ZDrUqx8Kipn9681MdjJ3uJdtLb3b0_D0gQ2nisOha9o`, the same token as the apex DNS TXT record (`google-site-verification=...`). Keep the meta tag and DNS record in sync when the token changes. Verification and indexing are managed in Search Console.
- Full title/description table and rules: chapter 3, section 8.

## Checks: what passed and what was not checked

Previously run (December 23, 2026, before merge):

- `npm run build`: exit 0. 1870 modules; JS 434.87 kB (132.81 kB gzip), CSS 37.32 kB (7.38 kB gzip); sitemap regenerated with 7 URLs; all photo files copied to `dist/`.
- Head tags on 8 routes: exactly one description, one canonical (none on 404), matching title/OG/Twitter titles, robots correct. No `&` in titles.
- Images loaded on Home (18/18), About (14/14), Hardware (10/10), Klein post (7/7), Welcome post (8/8) at 1440 and 390 px; no broken images; no horizontal overflow.
- Values in browser: Home and Hardware show $9,500 and $27,000; table rows sum correctly; no old ranges.
- Redesign checks: all routes render with right H1/title; no horizontal overflow at 320-1440 px; mobile menu, theme toggle + persistence, contact reveal, light/dark themes at 1440 and 390 px.
- Video: ffmpeg decode exits 0; `moov` before `mdat`; About player readyState 4, videoWidth 1280, poster and caption visible at 1440 and 390 px light/dark; no overflow.
- Screenshots viewed: Home photo roll (1440 light/dark, 390), About strip (1440), Hardware photo log (1440), Klein post header (390).

Run after the repo move and Vercel reconnect (December 23, 2026):

- GitHub production deployment for `16c56cf` created at 15:08:49 UTC; live site updated at 15:09:03 UTC.
- Live checks: new title and hashed JS/CSS bundles on `https://www.projectdigitaldivide.org/`; apex returns 308 to www; `/media/first-meeting.mp4` serves `video/mp4` with 9,174,510 bytes; poster serves `image/jpeg`; `/about` returns 200; `robots.txt` and `sitemap.xml` serve the expected content.

Not checked:

- Sending the contact and volunteer forms end to end (needs `RESEND_API_KEY` and a verified sender). Only the UI states were built and the build passed.
- Full visual review of every page after the production deploy (live checks covered headers, assets, and media; no screenshot review of the live site). The Welcome and Klein posts were only checked for image loads; the Klein header at 390 px was viewed.
- Dark mode on every page (spot-checked on the Home photo roll).
- Browsers other than headless Chromium (no Safari or Firefox run).
- Real HTTP 404 status codes on Vercel (the SPA rewrite returns 200 with the noindex page).
- First-meeting video playback with sound. Nobody listened to the audio in the workspace; the spectrogram shows continuous music with a steady beat, so no captions were added.
- Vercel dashboard settings were not directly inspected from this workspace; the deploy connection was confirmed through GitHub deployments and the live site response.

## Open items and follow-ups

1. **Search Console indexing.** The `google-site-verification` meta tag in `index.html` now carries the real token from the apex DNS TXT record (`ZDrUqx8Kipn9681MdjJ3uJdtLb3b0_D0gQ2nisOha9o`). Confirm the property in Search Console, then request indexing (URL Inspection -> Request indexing) for `/`, `/about`, `/newsletter`, `/hardware`, `/volunteer`, `/newsletter/klein-isd-pickup`, and `/newsletter/welcome`. This needs a signed-in Search Console account and cannot be done from the repo.
2. **Forms.** Set `RESEND_API_KEY` in Vercel (and local `.env`). Confirm the recipient in `TO_EMAIL` (code default is `josephbhu2010@gmail.com`). Verify `projectdigitaldivide.org` on Resend so mail can come from `team@projectdigitaldivide.org` instead of `onboarding@resend.dev`. Then send one test of each form.
3. **Visual pass on the live site.** Click through `/`, `/about`, `/newsletter`, both posts, `/hardware`, `/volunteer`, and an unknown URL at phone and desktop widths in both themes.
4. **Higher-resolution photos.** The 12 LinkedIn photos are 800 px wide. Replace them with camera originals (about 1600 px wide, JPEG around 80) when available.
5. **Instagram photos** must be exported by hand (login wall).
6. **Dead code and clutter.** `src/data/metrics.js`, `src/hooks/useCountUp.js`, and the legacy `testimonials` export in `src/data/testimonials.js` are unused. Old screenshots live at the repo root (`about-quotes-*.png`, `forms-*.png`, `screenshot-*.png`, `screenshots/`, `images/design colors/`). `README.md` is older than the redesign. Clean these in a later pass; nothing depends on them.
7. **404 status code.** `vercel.json` rewrites every non-`/api` path to `index.html`, so unknown URLs return HTTP 200 with the noindex 404 page. Add a real 404 response only if tracking or SEO needs it.
8. **Value notes wording.** The "Why the used range is tight" section still quotes market bands ($60-$90, $40-$65 band, $5-$8 bulk, $9-$19 single). They explain why estimates are low; simplify only if the team asks.
9. **Keep district data in sync.** `batches` in `src/data/inventory.js` and `partners` in `src/data/contributors.js` both list Alvin ISD and Klein ISD.
10. **Old clone remotes.** A local clone created before the repo transfer may still have `origin` at `bebepig1437/project-digital-divide`. GitHub redirects it, but update it to `https://github.com/projectdigitaldivide/website.git` when convenient.

## Conventions and "do not break" list

Copy voice: plain English, short active sentences, sentence case headings, real numbers and dates only. No exclamation marks, no emoji, no "Oops", no hype words. Statuses use the team's words: "Collected", "In progress", "First batch".

Code conventions:

- React 18 function components and hooks, default exports, `.jsx`/`.js` only.
- Pages start with `<Seo ... />`. Pages never use Helmet directly; every head tag goes through `src/components/Seo.jsx` and `src/lib/seo.js`.
- Style with Tailwind utilities and the semantic tokens. No hard-coded hex colors in components except the fixed footer block and the article bullet color in `index.css`.
- Icons from `lucide-react` at size 14-18, with `aria-hidden="true"` when decorative.
- Data lives in `src/data/`; long-form copy lives in Markdown under `src/content/posts/`; shared classes live in `src/index.css` `@layer components`.
- Do not add dependencies without a clear need. Update these docs when design, data model, or metadata rules change.

Do not break:

- `data-rh="true"` on managed static SEO tags in `index.html`.
- Title pattern `<Page> | Project Digital Divide`, no `&` in titles or descriptions.
- Totals equal the sum of item low ends, and `each` equals `value / 100` in `src/data/inventory.js`.
- Default theme is light; `useTheme.js` and the inline script in `index.html` stay in sync; storage key `pdd:theme`.
- `Layout` hides the contact section on `/volunteer`.
- The `.grain` overlay and `BirdPets` stay `pointer-events-none`; BirdPets is `aria-hidden` decoration.
- Every photo keeps real alt text and a true mono caption; photos use `rounded-[4px] border border-line/15`.
- The first-meeting video keeps `controls`, `playsInline`, `preload="metadata"`, its poster, and the figcaption "First meeting, 2026." No autoplay, loop, or muted autoplay.
- Focus rings, skip link, labels, and status text stay in place.
- The Vercel project stays connected to `projectdigitaldivide/website` branch `main` with the custom domains attached; pushes to `main` must produce Production deployments.

## Troubleshooting

- **The live site does not show a recent change.** Check the latest Production deployment (Vercel dashboard -> Deployments, or GitHub repo -> Deployments). If it is for an older commit, check Settings -> Git in Vercel for `projectdigitaldivide/website` + `main`, check the Vercel GitHub app's org access, then redeploy or push a new commit. See "Hosting, domain, and deployment" above.
- **A route shows the 404 page after refresh on Vercel but works locally.** `vercel.json` must keep the rewrite of non-`/api` paths to `/index.html`. Do not remove it.
- **Contact or volunteer form returns "Email service is not configured."** `RESEND_API_KEY` is missing in the Vercel environment (or local `.env`). Add it and redeploy.
- **Form send fails with 502 or Resend rejects the sender.** While using `onboarding@resend.dev`, `TO_EMAIL` must be the Resend account owner email. Verify `projectdigitaldivide.org` on Resend before using `team@projectdigitaldivide.org` as `FROM_EMAIL`.
- **Build fails in `generate-sitemap.mjs`.** Check `src/content/posts/` for a malformed Markdown file and that `src/content/posts` exists; the script reads frontmatter and writes `public/sitemap.xml`.
- **A post does not appear in the newsletter or sitemap.** Confirm it has valid frontmatter `title` and `date` (YYYY-MM-DD); `src/lib/posts.js` sorts by date and the sitemap includes only posts with a `date`.
- **Photo or logo shows a fallback or a broken image.** Check the path in `src/data/photos.js` / Markdown against files in `public/`; paths are root-relative (`/photos/...`, `/news/...`).
- **Video does not play or shows the SPA HTML instead of the file.** Make sure `public/media/first-meeting.mp4` and the poster exist in the repo and the deployed build; check that `/media/...` is not rewritten (the rewrite skips `/api/` only, but Vercel serves existing static files first). Verify with `curl -I` that `content-type` is `video/mp4`.

## Change log

- **December 22-23, 2026 (before the redesign):** PR #1 adds the Klein ISD pickup article with photos and updates the pilot laptop count to 200. `main` gets the 400-item inventory data and handoff docs.
- **December 23, 2026:** Full "bench log" redesign, SEO unification, photo pass from LinkedIn, value display switched to low-end totals, `/hardware` page, repo moved to `projectdigitaldivide/website`, PR #2 opened and merged (`710323d`), repo links fixed (`7c00f88`), nonprofit status removed from JSON-LD (`a9c7065`), first-meeting video added (`7b51fc1`), handoff docs updated (`4ea8e16`).
- **December 23, 2026 (after merge):** PR #1's original commits merged into `main` (`1cc4931`); merged Freebuff branch deleted; Vercel project reconnected to the new repo; empty commit `16c56cf` triggered the production deploy; live site verified on the new design; this handoff rewritten as the full master reference.
- **December 23, 2026 (Search Console):** `index.html` now carries the real Google Search Console verification token from the apex DNS TXT record instead of the placeholder. Requesting indexing for the main pages still needs a Search Console login (open item 1).

## For an AI agent or a new maintainer

1. Read this file and chapter 5 ("do not break" list and file map) before editing.
2. Use `npm run build` to verify code changes; use `curl` on the live site and check Vercel deployments to verify deploys.
3. Keep facts real and keep the existing structure, tokens, and metadata patterns. Do not add pages, sign-in, databases, analytics, or new dependencies unless asked.
4. Commit with the existing message style (`type(scope): summary`), push to `main` (or open a PR), and update this handoff when behavior, data, or deploy setup changes.
