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

### Clean workshop pass (December 23, 2026)

16. **Review, spec, and plan.** The team review of the live site asked to replace the warm "bench log" skin (beige paper, hairline lists, mono kickers, "The ledger") with a "Clean Workshop" direction anchored to the brand guide, unify light and dark around one slate-to-teal palette, cut Home to five sections, rename Hardware to Numbers, restore the frosted-glass expandable leader cards on About, rework Volunteer, and add a Donate page. The decisions are saved in `docs/superpowers/specs/2026-12-23-clean-workshop-review.md`; the task-by-task plan is `docs/superpowers/plans/2026-12-23-clean-workshop-redesign.md`.
17. **Palette and shared classes (`src/index.css`, `index.html`, `src/hooks/useTheme.js`).** Light tokens now canvas `#F7FBFA`, wash `#EBF5F4`, surface `#FFFFFF`, heading `#1A5C75`, ink `#2D4550`, muted `#4F6B76`, line `#CBE4E0`, focus `#1A5C75`, frame shadow `#A3E8DE`. Dark tokens canvas `#0D1B20`, wash and surface `#14272E`, raised `#182F37`, heading `#F2FAFA`, ink `#B7CDD2`, muted `#8FABB3`, line `#264550`, focus `#46C0A9`, frame shadow `#1A5C75`. Added `.photo-frame`, `.stat-card`, `.stat-value`, `.stat-bar`, `.role-pill`, `.leader-dialog` (with `::backdrop`, `leader-in` animation, reduced-transparency and reduced-contrast fallbacks), `.hero-wash`, `.accent-bar`, `.tilt-l`/`.tilt-r`; removed `.kicker`. Buttons became pills (`.btn-primary` brand teal / dark cyan, `.btn-secondary` bordered surface). `.status-done` became `bg-brand-slate` in light. `line` is now the full border color, so all `border-line/15`-style borders were replaced with `border-line`. Theme-color meta is `#F7FBFA` light / `#0D1B20` dark.
18. **Home cut to five sections (`src/pages/Home.jsx`, `StatGrid.jsx`, `WhatWeDo.jsx`).** Hero (`hero-wash`, accent bar, h1 "Good laptops, back in students' hands.", `BirdPets` kept, framed `/news/klein-pickup-2.jpg` with a pale panel behind it, buttons Volunteer and See the numbers), a single top-aligned 4-stat bar (400 / 200 / 2 / $12), What We Do + three routes with `/photos/joshua-working-laptop.jpg`, newest two newsletter posts as `.photo-frame` cards (Klein cover changed to `/news/klein-pickup-1.jpg` so it no longer repeats the hero), and two action cards (Volunteer, Donate/contact). Deleted `GlassImpactLedger.jsx` ("The ledger"), `HardwareAcceptanceMatrix.jsx`, the photo roll, the mission checklist, "Where the hardware comes from", and the contact form from Home.
19. **Hardware renamed to Numbers (`src/pages/Numbers.jsx`, `src/data/inventory.js`, `src/App.jsx`, `src/lib/seo.js`, `scripts/generate-sitemap.mjs`).** New `/numbers` page: 4-stat summary (400 items, 200 laptops, 2 districts, devices deployed "In progress"), three photo inventory cards from the new `inventoryCards` export (Dell Latitude 3130 with `/photos/laptop-stacks.jpg`, Lenovo 500e Gen 3 with `/news/klein-pickup-3.jpg`, USB-C chargers with an honest `PhotoPlaceholder`), "OS notes from the bench" from the new `bench` export, "Where it came from" batch cards beside the hand truck photo (`/photos/alvin-pickup-hand-truck.jpg`), and one `<details>` accordion "How we estimated these values" holding `basisNote`, `valueTotals`, and `valueNotes`. Removed `chargerCodeNote` (`24SOL9b`), `inventoryItems` (the old breakdown table), the old value summary, and the photo log. `Hardware.jsx` was deleted; `/hardware` renders `<Navigate to="/numbers" replace />`. `seo.js` now has `numbers` and `donate` entries (no `hardware`); sitemap static routes are `/`, `/about`, `/newsletter`, `/numbers`, `/volunteer`, `/donate` (8 URLs with the two posts).
20. **About rebuild (`src/pages/About.jsx`, `src/components/TeamGrid.jsx`, `WiderCircle.jsx`, `Testimonials.jsx`, `src/data/team.js`, `testimonials.js`, `photos.js`).** Header without kicker; framed 3-photo gallery strip (`aboutGallery`: Michelle with laptops, Joshua coffee break, Joseph with stacks) with `.tilt-l`/`.tilt-r` on the first and third; two-column first-meeting video feature (copy left, framed video + centered play overlay right; `controls`, `playsInline`, `preload="metadata"`, poster, caption kept); `TeamGrid` replacing `TeamHorizonExpander`: 3-column portrait cards (photo, role pill, name, `hook`, "Read more +") opening one native `<dialog class="leader-dialog">` with the glass material, full bio, close button, backdrop/Esc close, and the "Show baby photo" toggle inside (`aria-pressed`). Michelle's bio was shortened to match Joseph and Joshua; hooks were added to all three active leads. WiderCircle contributor cards use 1:1 framed photos and identical borders; district rows became cards. `aboutTestimonials` now holds only the single "Rather than waiting..." Heather Brown quote; the legacy `testimonials` export was removed. `photos.js` keeps `photos` + `aboutGallery` only.
21. **Volunteer, Donate, contact (`src/pages/Volunteer.jsx`, `src/pages/Donate.jsx`, `src/components/ContactForm.jsx`, `src/config.js`).** Volunteer: framed `/photos/michelle-laughing.jpg`, four role pills (Hardware Bench, Workshops, Outreach, Website), form without "About you"/"Your help" fieldsets or hairlines, controlled required radio pill group `interest_area` with the same four values, submit "Count me in" (no paper-plane icon), links to `/donate#contact`. New `/donate` page: three option cards - "Chip in for parts" (`/photos/alvin-pickup-trunk.jpg`, `$5 charger` / `$15 battery` / `$25 SSD` chips, HCB button), "Amazon wishlist" (chips + "Open the wishlist"), "Donate laptops or drop-off" (chips, email, "Go to the contact form") - then `section#contact` "Send us a note" with the contact form. `config.js` gained `donate = { hcbUrl: null, wishlistUrl }`; while `hcbUrl` is null the parts button is a mailto with subject "Chip in for parts". ContactForm button is now "Send message" without an icon. Contact section removed from `Footer.jsx` and `Layout.jsx`; footer has no props.
22. **Navbar, footer, 404, newsletter pages.** Navbar links: Home, About, Newsletter, Numbers, Donate + theme toggle + Volunteer button; full horizontal nav from `lg`, hamburger below; active state is a pale-teal pill. Footer links add Numbers and Donate; light footer is `bg-brand-slate`, dark `bg-[#0A161B]`; no form. 404 links Home, Numbers, Donate. Newsletter featured/lead covers use `.photo-frame`; article figures use the frame through `.prose-pdd figure`; kickers removed.
23. **Branch cleanup and push to main.** The clean workshop work was committed on session branch `freebuff/5d956d327c560313e63e9e05` (commit `bed0aa0`, then `cf392c4` for ErrorBoundary/PhotoPlaceholder border fixes), merged with `main` (which had moved ahead with PR #3, PR #4, and `dab6131`) at merge commit `240fc24` resolving the `photos.js` conflict in favor of the new `photos` + `aboutGallery` shape while keeping `alvinHandTruck`, and pushed to `main`. The local and remote `freebuff/5d956d327c560313e63e9e05` branch was deleted. Follow-up polish edits (hand truck photo on Numbers, chips on Donate cards 2 and 3, `brand-slate` for small accent text and links, `status-done` on `brand-slate`, footer small text at white/80, `inventoryCards` comment) were committed and pushed to `main` right after the merge.
24. **Handoff docs.** This chapter, `HANDOFF.md`, and chapters 1-4 were rewritten for the clean workshop state (palette, classes, routes, data model, photo usage, checks, open items, file map). The plan checkboxes were ticked.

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

Run on December 23, 2026, for the clean workshop pass (local Vite dev server, headless Chromium, preview tab):

- `npm run build`: exit 0. 1871 modules. `dist/assets/index-*.js` about 437.8 kB (133.3 kB gzip), CSS about 44.3 kB (8.3 kB gzip). Sitemap regenerated with 8 URLs (`/`, `/about`, `/newsletter`, `/numbers`, `/volunteer`, `/donate` + the two posts; no `/hardware`).
- Playwright sweep of `/`, `/about`, `/newsletter`, `/newsletter/klein-isd-pickup`, `/newsletter/welcome`, `/numbers`, `/volunteer`, `/donate`, `/nope`, and `/hardware` at 1440 and 390 px: right title and exactly one h1 per route; `/hardware` lands on `/numbers`; `/nope` shows the noindex 404 page ("That page isn't here."); no horizontal overflow (scrollWidth - innerWidth = -15, the scrollbar allowance); no console or page errors; no "The ledger" text; `--c-canvas` resolves to `247 251 250`.
- Home: 5 top-level sections; four stat cards all top-aligned at the same offset (721 px at 1440); values 400 / 200 / 2 / $12; active nav link is the pale-teal pill; lazy images all load after scroll.
- Dark mode: `--c-canvas` `13 27 32`, `--c-heading` `242 250 250`, primary button background `rgb(70, 192, 169)` with text `rgb(13, 27, 32)`; theme-color meta and pre-paint script match.
- About: 3 leader cards in one row at 1440 (tops within 4 px) and stacked at 390; clicking a card opens the native dialog with `open: true`, `backdrop-filter: blur(18px) saturate(1.6)`, background `rgba(255, 255, 255, 0.65)`, border `rgba(255, 255, 255, 0.5)`, heading "Michelle Truong", and the shortened bio ("four months of reviews"); "Show baby photo" sets `aria-pressed="true"`, swaps the button label to "Show current photo" and the alt to "Michelle Truong as a young child"; Esc closes the dialog and focus returns to the "Read more about Michelle Truong" card button; one blockquote; video keeps `controls`, poster `/media/first-meeting-poster.jpg`, `preload="metadata"`, and the figcaption "First meeting, 2026."; all images load after slow scroll; contributor cards equal height (540 px at 1440).
- Numbers: `$4,000`, `$4,500`, `$1,000`, `$9,500`, `$27,000` all present; no charger code text (`24S0L9b`/`24SOL9b`); `<details>` toggles open; hand truck photo loads; all images load after slow scroll.
- Volunteer: radios `Hardware Bench`, `Workshops`, `Outreach`, `Website`; no "About you" or "Your help" text; submit button "Count me in"; selecting the Workshops pill checks it; clicking submit with empty required fields is blocked by validation.
- Donate: 3 option cards; `#contact` section exists and contains the contact form; the HCB button href is `mailto:projectdigitaldivide.org@gmail.com?subject=Chip%20in%20for%20parts` while `hcbUrl` is null; the wishlist links point to `https://www.amazon.com/hz/wishlist/ls/2BSB1I7207W2K?ref_=wl_share`.
- Screenshots viewed: Home (1440 light and dark, 390 light), About (1440 full and dialog open), Numbers (1440), Volunteer (1440), Donate (1440).
- Grep checks: no `border-line/`, no `kicker`, no `/#contact`, no old paper/slate hex values in `src/` or `index.html`; old components (`GlassImpactLedger`, `HardwareAcceptanceMatrix`, `TeamHorizonExpander`, `Hardware.jsx`) have no references left.
- Not exercised in a browser: `prefers-reduced-transparency`, `prefers-contrast`, and `prefers-reduced-motion` emulation; the CSS rules are present in `src/index.css`. The primary button's white-on-`#278693` label measures about 4.27:1.


Not checked:

- Sending the contact and volunteer forms end to end (needs `RESEND_API_KEY`). Only the UI states were built and the build passed.
- Clean workshop pass on the live domain (after pushing `main`, check `/numbers`, `/donate`, the `/hardware` redirect, and the new palette on `www.projectdigitaldivide.org`).
- Emulated reduced-motion, reduced-transparency, and high-contrast modes in the browser (only the default and dark-theme states were exercised).
- Full visual review of the live site after the December 23 production deploy (only titles, asset names, and media headers were checked).
- Full visual review of the Welcome and Klein posts beyond image-load checks (only the Klein header at 390 was viewed).
- Dark mode on every page (spot-checked on the Home photo roll).
- Browsers other than headless Chromium (no Safari or Firefox run).
- Real HTTP status codes on Vercel (the SPA rewrite means unknown URLs return 200 with the noindex page).
- First-meeting video playback with sound. Nobody listened to the audio in the workspace; the spectrogram shows continuous music with a steady beat, so no captions were added.
- Vercel dashboard settings directly (the deploy connection was confirmed through GitHub deployments and the live site response).

Testing tips from the build session: `Reveal` blocks start at `opacity-0` until scrolled into view, and `html { scroll-behavior: smooth }` breaks instant scrolling in scripts. For Playwright checks, set `document.documentElement.style.scrollBehavior = 'auto'` and step-scroll the page so lazy images load; wait for `document.fonts.ready` before screenshotting. During the redesign, the dev server was run as `npm run dev -- --host 0.0.0.0 --port 3000`. Local scratch work (design brief, LinkedIn originals, screenshots) lives in `.freebuff/`, which is gitignored.

## 12. Open items and follow-ups

Done on December 23, 2026: pushing the redesign, the old repo links (`7c00f88`), the nonprofit status text (`a9c7065`), and the first-meeting video (`7b51fc1`) in `main` through PR #2 (`710323d`); merging PR #1's two commits into `main` history (`1cc4931`); deleting the first merged Freebuff branch; reconnecting Vercel to `projectdigitaldivide/website` and shipping the new design with production deploy `16c56cf`; the real Search Console token (`dab6131`); the 13th photo, album, and hand truck placement (PR #3, PR #4); the clean workshop pass merged at `240fc24` and its polish edits, with the session branch `freebuff/5d956d327c560313e63e9e05` deleted locally and on GitHub. See section 10.

Still open:

1. **HCB giving URL.** `src/config.js` has `donate.hcbUrl: null`. Paste the project's HCB giving-page URL there, commit, and deploy. Until then the "Chip in for parts" button on `/donate` is a mailto to `projectdigitaldivide.org@gmail.com` with subject "Chip in for parts"; once set it becomes "Chip in through HCB" (new tab). The project is fiscally sponsored by HCB and is not itself a 501(c)(3).
2. **Valuation sheet decision.** The site keeps the published figures: `$9,500` used value, `$27,000` retail replacement value, `$12` unit cost per laptop. The review notes a separate valuation chat put very-used around `$10,300-$17,200` (cash liquidation about `$8k-$13k`) and brand-new around `$59,700-$95,000`, and that a flyer revision flagged `$12` as an early rough figure. The team must confirm which sheet to stand behind before the next content review. Change values only in `src/data/inventory.js`; keep `inventoryCards` used/retail sums equal to `inventoryTotals` and `each` equal to `value / count`.
3. **Three photos for Numbers.** Shoot bright-light phone photos on a clean desk: an open Dell Latitude 3130, a stack of Lenovo 500e Gen 3 Chromebooks, and a flat-lay of coiled Dell 65W + Lenovo 45W USB-C chargers. Add them under `public/photos/`, set `photo`, `photoAlt`, and `photoCaption` in `inventoryCards`, and remove the `PhotoPlaceholder` on the chargers card. Today the Dell card uses `/photos/laptop-stacks.jpg`, the Lenovo card uses `/news/klein-pickup-3.jpg`, and the chargers card shows an honest placeholder.
4. **Search Console indexing.** The `google-site-verification` meta tag in `index.html` uses the real token from the apex DNS TXT record (`ZDrUqx8Kipn9681MdjJ3uJdtLb3b0_D0gQ2nisOha9o`); the placeholder is gone. Confirm the property in Search Console and use URL Inspection -> Request indexing for `/`, `/about`, `/newsletter`, `/numbers`, `/volunteer`, `/donate`, `/newsletter/klein-isd-pickup`, and `/newsletter/welcome` (and `/hardware` once so the redirect is picked up). This needs a Search Console login and cannot be done from the repo.
5. **Forms.** Set `RESEND_API_KEY` in Vercel (and local `.env`). Confirm the recipient in `TO_EMAIL` (code default is a personal Gmail, `josephbhu2010@gmail.com`). Verify `projectdigitaldivide.org` on Resend so mail can come from `team@projectdigitaldivide.org` instead of `onboarding@resend.dev`. Then send one test of each form (the contact form on `/donate#contact` and the volunteer form on `/volunteer`).
6. **Visual pass on the live site.** Click through `/`, `/about`, `/newsletter`, both posts, `/numbers`, `/volunteer`, `/donate`, `/hardware`, and an unknown URL at phone and desktop widths in both themes after the clean workshop deploy. The last live check only covered headers, asset names, and media content types of the earlier design.
7. **Higher-resolution photos.** The 13 LinkedIn photos are 800 px wide. Replace them with camera originals (about 1600 px wide, JPEG quality around 80) when available.
8. **Instagram photos** must be exported by hand (login wall).
9. **Dead code and clutter.** `src/data/metrics.js`, `src/hooks/useCountUp.js`, and old screenshots at the repo root (`about-quotes-*.png`, `forms-*.png`, `screenshot-*.png`, `screenshots/`, `images/design colors/`) are unused. `README.md` is older than this redesign (outdated file tree and notes). Clean these in a later pass; nothing depends on them.
10. **404 status code.** `vercel.json` rewrites every non-`/api` path to `index.html`, so unknown URLs return HTTP 200 with the noindex 404 page. Add a real 404 response only if tracking or SEO needs it.
11. **Value notes wording.** The `valueNotes` behind the "How we estimated these values" accordion still quote market bands ($60-$90, $40-$65 band, $5-$8 bulk, $9-$19 single). They explain why estimates are low; simplify to single numbers only if the team asks.
12. **Keep district data in sync.** `batches` in `src/data/inventory.js` and `partners` in `src/data/contributors.js` both list Alvin ISD and Klein ISD.
13. **Primary button contrast (optional).** White text on the specified light primary button color `#278693` is about 4.27:1, slightly under AA 4.5:1 for 14px bold labels. Keep the brand hex unless the team approves `#1F6F7A` (`teal-600`, already in the palette) for the light button background.
14. **Old clone remotes.** A local clone made before the repo transfer may still have `origin` at `bebepig1437/project-digital-divide`. GitHub redirects it, but update it to `https://github.com/projectdigitaldivide/website.git` when convenient.

## 13. Conventions and "do not break" list

Copy voice: plain English, short active sentences, sentence case headings, real numbers and dates only. No exclamation marks, no emoji, no "Oops", no hype words. Say "students", "families", "the team". Statuses are "Collected", "In progress", "First batch". Say "fiscally sponsored by HCB"; the project is not itself a 501(c)(3).

Code conventions:

- React 18 function components and hooks, default exports, `.jsx`/`.js` only.
- Pages start with `<Seo ... />`. Pages never use Helmet directly; every head tag goes through `src/components/Seo.jsx` and `src/lib/seo.js`.
- Style with Tailwind utilities and the semantic tokens. No hard-coded hex colors in components except the fixed footer dark value, hero wash, frame shadow, and accent/selection values in `index.css`.
- Structural borders use `border-line` (no alpha suffix). Small accent text and links use `text-brand-slate dark:text-brand-cyan`; large stat numbers and decorative icons use `text-brand-teal dark:text-brand-cyan`.
- Icons from `lucide-react` at size 14-18, with `aria-hidden="true"` when decorative.
- Data lives in `src/data/`; long-form copy lives in Markdown under `src/content/posts/`; shared classes live in `src/index.css` `@layer components`.
- Do not add dependencies without a clear need.
- Work on `main`; do not leave session branches on GitHub.
- Update these docs when the design, data model, or metadata rules change.

Do not break:

- `data-rh="true"` on the managed static SEO tags in `index.html`.
- Title pattern `<Page> | Project Digital Divide`, no `&` in titles or descriptions. `seo.js` entries: home, about, newsletter, numbers, volunteer, donate, notFound.
- `inventoryCards` used values sum to `inventoryTotals.usedValue` (4,000 + 4,500 + 1,000 = 9,500) and retail values sum to `inventoryTotals.retailValue` (14,000 + 10,000 + 3,000 = 27,000), and each `each` equals `value / count`.
- `/hardware` redirects to `/numbers`; `/numbers` is the only inventory page; `/hardware` is not in the sitemap or `seo.js`.
- The contact form lives only on `/donate` (`section#contact`); the footer has no contact form; other pages link to `/donate#contact`.
- Default theme is light; `useTheme.js` and the inline script in `index.html` stay in sync (`#F7FBFA` light, `#0D1B20` dark); storage key `pdd:theme`.
- The `.grain` overlay and `BirdPets` stay `pointer-events-none`; BirdPets is `aria-hidden` decoration on the Home h1.
- Every photo keeps real alt text and a true caption inside its `.photo-frame`; no stock or AI-generated images; keep the Hero, newsletter-card, and About photos distinct.
- The first-meeting video keeps `controls`, `playsInline`, `preload="metadata"`, its poster, the play overlay, and the figcaption "First meeting, 2026." No autoplay, loop, or muted autoplay.
- The About leader cards stay a native `<dialog class="leader-dialog">` with the glass tokens, `aria-haspopup="dialog"`, `aria-pressed` on the baby toggle, backdrop/Esc/close-button close, and focus returning to the card.
- Focus rings, skip link, labels, `aria-expanded`/`aria-pressed`, and status text stay in place.
- The Vercel project stays connected to `projectdigitaldivide/website` branch `main`; pushes to `main` must produce Production deployments.

## 14. File map

| Path | Role |
| --- | --- |
| `index.html` | Head defaults (with `data-rh="true"`), theme pre-paint script (`#F7FBFA` / `#0D1B20`), fonts, geo meta, JSON-LD, favicon, real Search Console token |
| `src/main.jsx` | Entry: HelmetProvider + BrowserRouter + App |
| `src/App.jsx` | Routes: `/`, `/about`, `/newsletter`, `/newsletter/:slug`, `/numbers`, `/hardware` (redirect to `/numbers`), `/volunteer`, `/donate`, `*` |
| `src/config.js` | `site` (email, socials), `SUBMIT_ENDPOINT`, `donate` (`hcbUrl: null`, `wishlistUrl`) |
| `src/index.css` | Tokens (light/dark CSS variables), base styles, shared classes (`.photo-frame`, `.stat-card`, `.leader-dialog`, `.role-pill`, `.hero-wash`, `.accent-bar`, `.tilt-l`/`.tilt-r`, buttons, inputs, status tags), prose, grain, bird animations, reduced-motion/transparency/contrast rules |
| `tailwind.config.js` | Brand colors, semantic token colors, fonts, `max-w-content` (76rem) |
| `src/pages/Home.jsx` | 5 sections: hero + birds, StatGrid impact bar, WhatWeDo, latest 2 posts, action footer |
| `src/pages/About.jsx` | Header, framed tilt gallery, two-column first-meeting video with play overlay, TeamGrid, WiderCircle, Testimonials |
| `src/pages/Newsletter.jsx` | Featured post + earlier posts |
| `src/pages/NewsletterPost.jsx` | Article renderer (Markdown), framed cover logic, 404 state, Read next |
| `src/pages/Numbers.jsx` | StatGrid summary, photo inventory cards, OS bench notes, where it came from + hand truck photo, value-method `<details>` |
| `src/pages/Volunteer.jsx` | Bench photo, role pills, volunteer form with required role radio pills, success/error states |
| `src/pages/Donate.jsx` | Three option cards (parts / wishlist / drop-off) + `#contact` section with ContactForm |
| `src/pages/NotFound.jsx` | 404 page (noindex) with links to Home, Numbers, Donate |
| `src/components/Layout.jsx` | Skip link, Navbar, main, Footer, grain, scroll-to-top/hash |
| `src/components/Navbar.jsx` | Sticky nav; Home, About, Newsletter, Numbers, Donate; theme toggle; Volunteer button; desktop at `lg`, mobile menu below |
| `src/components/Footer.jsx` | Footer only (no contact form): brand blurb, links, socials, HCB line, copyright |
| `src/components/ContactForm.jsx` | Contact form (name, email, reason, message, button "Send message") with honeypot and status states; used on `/donate` |
| `src/components/Seo.jsx` | Shared Helmet block |
| `src/components/StatGrid.jsx` | Shared 2/4-column `.stat-card` grid (`items: [{ value, label, compact? }]`) |
| `src/components/WhatWeDo.jsx` | Home wash band: framed bench photo + "From pickup to a student's desk" + three route cards |
| `src/components/TeamGrid.jsx` | About 3-column portrait cards + native glass `<dialog>` with bio and baby-photo toggle |
| `src/components/WiderCircle.jsx` | Contributors (1:1 framed photos), district cards, sponsors |
| `src/components/Testimonials.jsx` | Pull-quote section (stacks items; one today) |
| `src/components/PhotoPlaceholder.jsx` | Labeled fallback box for missing photos (used on the Numbers chargers card) |
| `src/components/ThemeToggle.jsx`, `Reveal.jsx`, `ErrorBoundary.jsx` | Theme button, scroll reveal wrapper, app error boundary |
| `src/components/BirdPets/*` | Perched bird decoration and hooks; own README |
| `src/data/inventory.js` | Totals, value totals, `inventoryCards`, `bench`, basis/value notes, batches, pilot status |
| `src/data/photos.js` | Photo records (src, alt, caption) and `aboutGallery` (3) |
| `src/data/team.js` | Leads and inactive members: focus, hook, photos, baby photos, bios |
| `src/data/contributors.js` | Contributors, partner districts, sponsors |
| `src/data/testimonials.js` | `aboutTestimonials` (one Heather Brown quote) |
| `src/data/metrics.js` | Legacy metrics (unused) |
| `src/lib/seo.js` | Page titles, descriptions, paths (home, about, newsletter, numbers, volunteer, donate, notFound), site constants |
| `src/lib/posts.js` | Markdown loading, frontmatter parsing, sorting, date formatting |
| `src/hooks/useTheme.js`, `useInView.js`, `useCountUp.js` | Theme persistence, reveal observer, legacy count-up (unused) |
| `src/content/posts/*.md` | Newsletter posts (Klein cover `klein-pickup-1.jpg`, Welcome cover `bench-joshua.jpg` with hand truck photo in body) |
| `api/submit.js` | Vercel function: contact + volunteer email via Resend |
| `scripts/generate-sitemap.mjs` | Build-time sitemap generator (8 URLs) |
| `public/` | Logo files, `news/`, `photos/` (album at `photos/README.md`), `team/`, `partners/`, `media/` (`first-meeting.mp4`, `first-meeting-poster.jpg`), `robots.txt`, `sitemap.xml`, `bench-joshua.jpg` |
| `vercel.json` | SPA rewrites |
| `vite.config.js` | Vite + React plugin + dev `/api/submit` middleware |
| `.env.example` | Resend env variable template |
| `HANDOFF.md`, `docs/handoff/*` | This handoff |
| `docs/superpowers/specs/*`, `docs/superpowers/plans/*` | Clean workshop review decisions and implementation plan |
| `README.md` | Older project overview (partly out of date) |
