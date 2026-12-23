# Chapter 5 - Work history, checks, open items, conventions, and file map

Part of [HANDOFF.md](../../HANDOFF.md). Section numbers match the full handoff outline.

## 10. Work history (December 2026)

Before this redesign pass, the site already had: the pilot laptop count updated to 200 (Alvin and Klein ISD), the Klein ISD pickup article ("Our Second Batch: Klein ISD", status Collected, Lenovo 500e Gen 3, three photos), and the 400-item inventory and value data (ranges $9,500-$14,500 used and $27,000-$36,500 retail at that time).

This pass, on December 23, 2026:

1. **Full redesign in the "bench log" direction.** New semantic tokens, fonts (Bricolage Grotesque, Instrument Sans, IBM Plex Mono), shared chrome (Navbar, Footer, Layout, ContactForm, ThemeToggle, Reveal, ErrorBoundary), and rebuilt pages: Home, About, Newsletter, NewsletterPost, Volunteer, a new `/hardware` page, and a NotFound page. New sitemap generator with the `/hardware` route. Light and dark themes, 320-1440 px layouts.
2. **SEO unification.** Added `src/lib/seo.js` and `src/components/Seo.jsx`. Every page title now uses the same `|` separator: `<Page> | Project Digital Divide` (Home is `Project Digital Divide | Student-Run Laptop Program in Pearland, TX`; posts are `<Post title> | Project Digital Divide`). No `&` in any title or description. Each page has its own two-sentence description. Found and fixed the real cause of mixed Google text: static tags in `index.html` lacked `data-rh="true"`, so Helmet added a second description and canonical on every inner page and the Home values stayed first. Now every route has exactly one description, one canonical, and matching title/OG/Twitter tags.
3. **Photo pass ("use lots of photos"; LinkedIn vs Instagram).** Chose LinkedIn: its public company page gave 12 real photos at 800 px, while Instagram only showed a login wall. Added 10 new photo files (1 in `public/news/`, 9 in `public/photos/`), created `src/data/photos.js` with true captions and alt text, and added: Home photo roll "Pickups, stacks, and late nights." (8 photos), About three-photo strip (3), Hardware "Photo log" (4), Klein post photos (3: added klein-pickup-1 and moved klein-pickup-2 into the body), Welcome post photos (4: lead bench photo plus 3 new).
4. **Value display: lower ends only.** Home ledger and Hardware summary now show $9,500 used value and $27,000 retail replacement value instead of ranges; the basis note was reworded ("Both totals are the low end of each estimate..."). Then the Hardware breakdown table rows were changed from ranges to low-end totals with matching per-unit figures: Dell Latitude 3130 $4,000 ($40 each) / $14,000 ($140 each); Lenovo 500e Gen 3 $4,500 ($45 each) / $10,000 ($100 each); Lenovo 45W charger $500 ($5 each) / $1,500 ($15 each); Dell 65W charger $500 ($5 each) / $1,500 ($15 each). Rows add up to $9,500 and $27,000.
5. **Repo move and push fixes.** GitHub ownership moved to the `projectdigitaldivide` organization (`https://github.com/projectdigitaldivide/website`). The redesign branch was rebased onto the new `main` (`a364ec4`) and later onto the handoff docs (`dbbf1b6`). Writing through the GitHub API was first blocked by the organization's OAuth App access restrictions; an org owner fixed that. The build chat's push tool later started working again, so the branch was pushed and PR #2 opened (https://github.com/projectdigitaldivide/website/pull/2).
6. **Handoff documents.** `HANDOFF.md` and the five chapters in `docs/handoff/` were first committed to `main` through the GitHub API. The branch was rebased on them, so the PR brings `main` to one tree: `255e237 feat(site): redesign pages around the hardware ledger and photo log` (44 files, +1958 / -995) on top of the docs.
7. **Follow-up fixes on the PR branch.** `7c00f88` points the footer GitHub icon and the JSON-LD `sameAs` at `https://github.com/projectdigitaldivide/website`. `a9c7065` removes `nonprofitStatus: Nonprofit501c3` from the JSON-LD, because the project is fiscally sponsored by HCB and is not itself a 501(c)(3).
8. **First-meeting video.** The team supplied `9V0A8854.mov` through Google Drive on December 23, 2026. `7b51fc1` adds the compressed MP4 and poster under `public/media/` and the player on the About page (section 9.4).
9. **Merged to main.** PR #2 (branch `freebuff/1ee9c8d570a6b5ee50db09bd`) was merged into `main` on December 23, 2026 at merge commit `710323d`, with this docs update in the same pull request. `main` now holds the redesign, the fixes, and the video.
10. **PR #1 commits in main history.** PR #1's original commits `4fc6975` and `921942a` were merged into `main` with merge commit `1cc4931` (parents `710323d` and `921942a`). Their file changes were already on `main` as `6a4e5d3` and `a364ec4`, so the file tree did not change.
11. **Branch cleanup.** The merged branch `freebuff/1ee9c8d570a6b5ee50db09bd` was deleted from GitHub on December 23, 2026. Only `main` remains. The workspace's local branch still exists but is not on GitHub.
12. **Vercel reconnect and production deploy.** After the repo moved to the `projectdigitaldivide` organization, Vercel stopped creating deployments. The live site stayed on the Production deployment from `a364ec4` (01:52 UTC) even after PR #2 merged. The Vercel project was reconnected to `projectdigitaldivide/website`; a new push was needed to start a build. Empty commit `16c56cf` (`chore: trigger Vercel production deploy`) was pushed to `main`; Vercel created a Production deployment at 15:08:49 UTC and the live HTML updated at 15:09:03 UTC.
13. **Live verification.** After the deploy, the live site served the new title and new hashed bundles, the video and poster returned the right content types, the apex domain redirected to `www`, and `/about` returned 200 (see section 11).
14. **Handoff rewrite.** `HANDOFF.md` was rewritten as the full master reference for the whole site (project facts, routes, stack, git history, hosting and deployment runbook, domain and DNS, environment variables, local development, editing quick reference, design and SEO summaries, checks, open items, troubleshooting, change log). Chapters 1, 4, and 5 were updated to match.
15. **Search Console meta tag.** Replaced the placeholder `google-site-verification` value in `index.html` with the real token from the apex DNS TXT record (`ZDrUqx8Kipn9681MdjJ3uJdtLb3b0_D0gQ2nisOha9o`). Requesting indexing for the main routes needs Search Console access and stays open.

## 11. Checks: what passed and what was not checked

Run on December 23, 2026, after the last code change:

- `npm run build`: exit 0. 1870 modules. `dist/assets/index-*.js` 434.87 kB (132.81 kB gzip), CSS 37.32 kB (7.38 kB gzip). Sitemap regenerated with 7 URLs. All 12 photo files copied to `dist/news` and `dist/photos`. Every photo path referenced in `src/data/photos.js`, the posts, Home, About, and Hardware exists in `public/` and `dist/`.
- Head tags on 8 routes (`/`, `/about`, `/newsletter`, `/newsletter/klein-isd-pickup`, `/newsletter/welcome`, `/hardware`, `/volunteer`, `/nope`): exactly one meta description, one canonical (none on the 404), `<title>` equals `og:title` and `twitter:title`, `og:url` equals the canonical, robots is `index, follow` on pages and `noindex` on the 404. No `&` in titles.
- Images at 1440 and 390 px: Home 18/18 loaded, About 14/14, Hardware 10/10, Klein post 7/7, Welcome post 8/8. Zero broken images. No horizontal overflow (scrollWidth - innerWidth = -15, the scrollbar allowance).
- Values in the browser: Home and Hardware show $9,500 and $27,000; no old total ranges anywhere; the Hardware table rows sum to 9,500 (used) and 27,000 (retail) and contain no ranges.
- Screenshots viewed: Home photo roll at 1440 (light and dark) and 390, About strip at 1440, Hardware photo log at 1440, Klein post header at 390.
- Redesign pass checks: every route renders with the right H1 and title; no horizontal overflow at 320, 375, 390, 768, 1024, 1440; mobile menu opens and closes; theme toggle switches and persists; contact section reveals on scroll; light and dark themes at 1440 and 390.

Run on December 23, 2026, after the follow-up fixes and the video:

- `npm run build`: exit 0 after `7b51fc1`. `dist/media/` gets `first-meeting.mp4` (9,174,510 bytes) and `first-meeting-poster.jpg` (46,496 bytes) from `public/media/`.
- First-meeting video: 32.2 s, 1280x720, 30 fps, H.264 High/yuv420p (tv, bt709), AAC 128k stereo, `moov` before `mdat`; `ffmpeg -i public/media/first-meeting.mp4 -f null -` exits 0. Poster is 1280x720 and 46 KB. On `/about` at 1440 and 390 px in light and dark theme, the player loads the poster and video (`readyState` 4, `videoWidth` 1280), shows the caption "First meeting, 2026.", sits between the photo strip and "Three leads, one bench.", and the page has no horizontal overflow at 390 px.

Run on December 23, 2026, after the Vercel production deploy from the org repo:

- GitHub Production deployment for `16c56cf` created at 15:08:49 UTC; live HTML updated at 15:09:03 UTC.
- `https://www.projectdigitaldivide.org/`: 200, title `Project Digital Divide | Student-Run Laptop Program in Pearland, TX`, assets `/assets/index-yj1_pYZv.js` and `/assets/index-COL22Ovo.css`. The JS bundle contains the `first-meeting` media reference.
- `https://projectdigitaldivide.org/`: 308 to `https://www.projectdigitaldivide.org/`.
- `/media/first-meeting.mp4`: 200, `content-type: video/mp4`, 9,174,510 bytes. `/media/first-meeting-poster.jpg`: 200, `content-type: image/jpeg`. `/about`: 200 (SPA HTML).
- `robots.txt` and `sitemap.xml` serve the expected content (7 sitemap URLs).

Run on December 23, 2026, after the 13th photo went onto the site:

- `npm run build`: exit 0. `dist/photos/alvin-pickup-hand-truck.jpg` is byte-identical to the LinkedIn file (64,808 bytes).
- The dev server returns 200 for `/photos/alvin-pickup-hand-truck.jpg` and the `/hardware` route. `hardwareGallery` has 5 entries (including `alvinHandTruck`); the Welcome post has 4 inline photos plus its lead photo.
- Not checked: the updated Hardware photo log and Welcome post in a browser (no browser run on this change).

Not checked:

- Sending the contact and volunteer forms end to end (needs `RESEND_API_KEY`). Only the UI states were built and the build passed.
- Full visual review of the live site after the December 23 production deploy (only titles, asset names, and media headers were checked).
- Full visual review of the Welcome and Klein posts beyond image-load checks (only the Klein header at 390 was viewed).
- Dark mode on every page (spot-checked on the Home photo roll).
- Browsers other than headless Chromium (no Safari or Firefox run).
- Real HTTP status codes on Vercel (the SPA rewrite means unknown URLs return 200 with the noindex page).
- First-meeting video playback with sound. Nobody listened to the audio in the workspace; the spectrogram shows continuous music with a steady beat, so no captions were added.
- Vercel dashboard settings directly (the deploy connection was confirmed through GitHub deployments and the live site response).

Testing tips from the build session: `Reveal` blocks start at `opacity-0` until scrolled into view, and `html { scroll-behavior: smooth }` breaks instant scrolling in scripts. For Playwright checks, set `document.documentElement.style.scrollBehavior = 'auto'` and step-scroll the page so lazy images load; wait for `document.fonts.ready` before screenshotting. During the redesign, the dev server was run as `npm run dev -- --host 0.0.0.0 --port 3000`. Local scratch work (design brief, LinkedIn originals, screenshots) lives in `.freebuff/`, which is gitignored.

## 12. Open items and follow-ups

Done on December 23, 2026: pushing the redesign, the old repo links (`7c00f88`), the nonprofit status text (`a9c7065`), and the first-meeting video (`7b51fc1`) in `main` through PR #2 (`710323d`); merging PR #1's two commits into `main` history (`1cc4931`); deleting the merged Freebuff branch; reconnecting Vercel to `projectdigitaldivide/website` and shipping the new design with production deploy `16c56cf`. See section 10.

Still open:

1. **Search Console indexing.** The `google-site-verification` meta tag in `index.html` now uses the real token from the apex DNS TXT record (`ZDrUqx8Kipn9681MdjJ3uJdtLb3b0_D0gQ2nisOha9o`); the placeholder is gone. Confirm the property in Search Console and use URL Inspection -> Request indexing for `/`, `/about`, `/newsletter`, `/hardware`, `/volunteer`, `/newsletter/klein-isd-pickup`, and `/newsletter/welcome`. This needs a Search Console login and cannot be done from the repo.
2. **Forms.** Set `RESEND_API_KEY` in Vercel (and local `.env`). Confirm the recipient in `TO_EMAIL` (code default is a personal Gmail, `josephbhu2010@gmail.com`). Verify `projectdigitaldivide.org` on Resend so mail can come from `team@projectdigitaldivide.org` instead of `onboarding@resend.dev`. Then send one test of each form.
3. **Higher-resolution photos.** The 13 LinkedIn photos are 800 px wide. Replace them with camera originals when available.
4. **Instagram photos** must be exported by hand (login wall).
5. **Dead code and clutter.** `src/data/metrics.js`, `src/hooks/useCountUp.js`, and the `testimonials` export in `src/data/testimonials.js` are unused. Old screenshots live at the repo root (`about-quotes-*.png`, `forms-*.png`, `screenshot-*.png`, `screenshots/`, `images/design colors/`). `README.md` is older than this redesign (outdated file tree and notes). Clean these in a later pass; nothing depends on them.
6. **404 status code.** `vercel.json` rewrites every non-`/api` path to `index.html`, so unknown URLs return HTTP 200 with the noindex 404 page. Add a real 404 response only if tracking or SEO needs it.
7. **Value notes wording.** The "Why the used range is tight" section still quotes market bands ($60-$90, $40-$65 band, $5-$8 bulk, $9-$19 single). They explain why estimates are low; simplify to single numbers only if the team asks.
8. **Keep district data in sync.** `batches` in `src/data/inventory.js` and `partners` in `src/data/contributors.js` both list Alvin ISD and Klein ISD.
9. **Visual pass on the live site.** Click through `/`, `/about`, `/newsletter`, both posts, `/hardware`, `/volunteer`, and an unknown URL at phone and desktop widths in both themes. The post-deploy check only covered headers, asset names, and media content types.
10. **Old clone remotes.** A local clone made before the repo transfer may still have `origin` at `bebepig1437/project-digital-divide`. GitHub redirects it, but update it to `https://github.com/projectdigitaldivide/website.git` when convenient.

## 13. Conventions and "do not break" list

Copy voice: plain English, short active sentences, sentence case headings, real numbers and dates only. No exclamation marks, no emoji, no "Oops", no hype words. Say "students", "families", "the team". Statuses are "Collected", "In progress", "First batch".

Code conventions:

- React 18 function components and hooks, default exports, `.jsx`/`.js` only.
- Pages start with `<Seo ... />`. Pages never use Helmet directly; every head tag goes through `src/components/Seo.jsx` and `src/lib/seo.js`.
- Style with Tailwind utilities and the semantic tokens. No hard-coded hex colors in components except the fixed footer block and the article bullet color in `index.css`.
- Icons from `lucide-react` at size 14-18, with `aria-hidden="true"` when decorative.
- Data lives in `src/data/`; long-form copy lives in Markdown under `src/content/posts/`; shared classes live in `src/index.css` `@layer components`.
- Do not add dependencies without a clear need.
- Update these docs when the design, data model, or metadata rules change.

Do not break:

- `data-rh="true"` on the managed static SEO tags in `index.html`.
- Title pattern `<Page> | Project Digital Divide`, no `&` in titles or descriptions.
- Totals equal the sum of item low ends, and `each` equals `value / 100` in `src/data/inventory.js`.
- Default theme is light; `useTheme.js` and the inline script in `index.html` stay in sync; storage key `pdd:theme`.
- `Layout` hides the contact section on `/volunteer`.
- The `.grain` overlay and `BirdPets` stay `pointer-events-none`; BirdPets is `aria-hidden` decoration.
- Every photo keeps real alt text and a true mono caption; photos use `rounded-[4px] border border-line/15`.
- The first-meeting video keeps `controls`, `playsInline`, `preload="metadata"`, its poster, and the figcaption "First meeting, 2026." No autoplay, loop, or muted autoplay.
- Focus rings, skip link, labels, and status text stay in place.

## 14. File map

| Path | Role |
| --- | --- |
| `index.html` | Head defaults (with `data-rh="true"`), theme pre-paint script, fonts, geo meta, JSON-LD, favicon |
| `src/main.jsx` | Entry: HelmetProvider + BrowserRouter + App |
| `src/App.jsx` | Routes: `/`, `/about`, `/newsletter`, `/newsletter/:slug`, `/hardware`, `/volunteer`, `*` |
| `src/config.js` | Email, socials, form endpoint |
| `src/index.css` | Tokens (light/dark CSS variables), base styles, shared classes, prose, grain, bird animations, reduced-motion rules |
| `tailwind.config.js` | Brand colors, semantic token colors, fonts, `max-w-content` (76rem) |
| `src/pages/Home.jsx` | Hero + birds, stats, mission, ledger, bench/placement, photo roll, districts, latest posts, CTA |
| `src/pages/About.jsx` | Header, photo strip, first-meeting video, TeamHorizonExpander, WiderCircle, Testimonials |
| `src/pages/Newsletter.jsx` | Featured post + earlier posts |
| `src/pages/NewsletterPost.jsx` | Article renderer (Markdown), cover logic, 404 state, Read next |
| `src/pages/Hardware.jsx` | Value summary, breakdown table, value notes, districts, photo log, closing links |
| `src/pages/Volunteer.jsx` | Interest areas, volunteer form, success/error states |
| `src/pages/NotFound.jsx` | 404 page (noindex) |
| `src/components/Layout.jsx` | Skip link, Navbar, main, Footer, grain, scroll-to-top/hash |
| `src/components/Navbar.jsx` | Sticky nav, desktop links, mobile menu, theme toggle, Volunteer button |
| `src/components/Footer.jsx` | Contact section (`id="contact"`), ContactForm, dark footer with socials and GitHub link |
| `src/components/ContactForm.jsx` | Contact form with honeypot and status states |
| `src/components/Seo.jsx` | Shared Helmet block |
| `src/components/GlassImpactLedger.jsx` | Home "The ledger" section |
| `src/components/HardwareAcceptanceMatrix.jsx` | Home bench photo + three placement models |
| `src/components/TeamHorizonExpander.jsx` | About leads rows with baby-photo toggle |
| `src/components/WiderCircle.jsx` | Contributors, districts, sponsors |
| `src/components/Testimonials.jsx` | Pull-quote section |
| `src/components/PhotoPlaceholder.jsx` | Labeled fallback box for missing team photos |
| `src/components/ThemeToggle.jsx`, `Reveal.jsx`, `ErrorBoundary.jsx` | Theme button, scroll reveal wrapper, app error boundary |
| `src/components/BirdPets/*` | Perched bird decoration and hooks; own README |
| `src/data/inventory.js` | Totals, value totals, item rows, notes, charger note, batches, pilot status |
| `src/data/photos.js` | Photo records (src, alt, caption) and the three galleries |
| `src/data/team.js` | Leads and inactive members, photos, baby photos, bios |
| `src/data/contributors.js` | Contributors, partner districts, sponsors |
| `src/data/testimonials.js` | `aboutTestimonials` (used) and legacy `testimonials` (unused) |
| `src/data/metrics.js` | Legacy metrics (unused) |
| `src/lib/seo.js` | Page titles, descriptions, paths, site constants |
| `src/lib/posts.js` | Markdown loading, frontmatter parsing, sorting, date formatting |
| `src/hooks/useTheme.js`, `useInView.js`, `useCountUp.js` | Theme persistence, reveal observer, legacy count-up (unused) |
| `src/content/posts/*.md` | Newsletter posts |
| `api/submit.js` | Vercel function: contact + volunteer email via Resend |
| `scripts/generate-sitemap.mjs` | Build-time sitemap generator |
| `public/` | Logo files, `news/`, `photos/` (album at `photos/README.md`), `team/`, `partners/`, `media/` (`first-meeting.mp4`, `first-meeting-poster.jpg`), `robots.txt`, `sitemap.xml`, `bench-joshua.jpg` |
| `vercel.json` | SPA rewrites |
| `vite.config.js` | Vite + React plugin + dev `/api/submit` middleware |
| `.env.example` | Resend env variable template |
| `HANDOFF.md`, `docs/handoff/*` | This handoff |
| `README.md` | Older project overview (partly out of date) |
