# Chapter 3 - Editing content and data, and SEO

Part of [HANDOFF.md](../../HANDOFF.md). Section numbers match the full handoff outline.

## 7. Editing content and data

### 7.1 Newsletter posts

Posts are Markdown files in `src/content/posts/<slug>.md`. The filename is the slug in `/newsletter/<slug>`. `src/lib/posts.js` loads them at build time (`import.meta.glob`, raw) and sorts newest first by `date`.

Frontmatter is simple `key: value` lines:

- `title` (required): h1, card title, and SEO title `<title> | Project Digital Divide`.
- `date` (required for the sitemap; `YYYY-MM-DD` or an ISO timestamp. Both posts use their real LinkedIn publish times, e.g. `2026-11-14T17:20:57Z`; the list sorts newest first by date and time, and the page displays e.g. "November 14, 2026" in UTC so the date does not shift by timezone).
- `status` (optional): "Collected" gets the filled `.status-done` tag. Any other text ("First batch", "In progress") gets the outlined `.status-open` tag.
- `excerpt`: card text, intro under the h1, meta description, and OG/Twitter description. Keep it two plain sentences, and do not repeat the first body paragraph.
- `image`: public path for the cover photo (e.g. `/news/klein-pickup-1.jpg`). Used as the card image, the article's lead image, and its OG image (`siteUrl + image`). Pick a photo that is not already used in the Home hero.
- `imageAlt`: alt text for the cover photo (used on the card, the article lead image, and the OG image; it is not rendered as a visible caption).
- `layout`: optional. Set to `story` to use `NewsletterStory.jsx` instead of the default `.prose-pdd` article body.
- Ask-card keys for `layout: story`: `askTitle`, `askBody`, `askButton`, `askHref` (plain `key: value` lines; `askHref` is a site path such as `/donate`).

Body: default posts render GitHub-flavored Markdown with `react-markdown` and `remark-gfm`. Images use `![alt text](/path.jpg)` with alt text only. No post has visible photo captions: `NewsletterPost.jsx` renders each body image with its alt text only and ignores any Markdown image title. `.prose-pdd figure` gives the images the photo-frame treatment. If the body already contains the same image path as `image`, the separate lead image block is skipped (`coverInBody`), so pick the first body photo as the cover. External links open in a new tab with `rel="noopener noreferrer"`. For `layout: story` posts, `NewsletterStory.jsx` splits the body at each `## Heading` line and treats a line that is only `![alt text](/path.jpg)` as a photo, so put each photo on its own line. The cover `image` renders as a full-width lead photo with no frame. A section with text and photos renders the prose in `.story-copy` (18 px at base, 20 px at `sm+`, `text-heading`, plain `react-markdown`, paragraph spacing `space-y-4`) beside its photos (plain `rounded-lg` images with no `.photo-frame`; text and photos alternate sides on `lg`, counting only text sections). A photos-only section becomes the small five-column extras grid. When all four ask keys are set, the ask card renders after the sections with one `.btn-primary` link (`askHref` starting with `/` uses a router link).

To add a post: create the md file, put photos in `public/news/` or `public/photos/`, run `npm run build` (refreshes `public/sitemap.xml`), then check `/newsletter` and the post in the browser. Keep the house rules: real photos only, statuses in the team's words, titles with `|`.

Current posts:

- `klein-isd-pickup.md` ("Our Second Batch: Klein ISD", 2026-12-20T13:44:42Z, Collected). Cover: `/news/klein-pickup-1.jpg` (the warehouse photo; the body embeds pickup-1, pickup-2, pickup-3 with alt text only, no captions). `imageAlt` and the pickup-1 markdown alt are "The team outside the Klein ISD warehouse with the new Chromebooks." The body bullet reads "**Counselor referrals:** School counselors match finished laptops with students who need one."
- `alvin-isd-100-laptops.md` ("100 laptops from Alvin ISD: what we've done so far.", 2026-11-14T17:20:57Z, In progress, `layout: story`). Merges the November 14 LinkedIn pickup and build-session posts into one story. Lead photo: `/photos/alvin-pickup-loading.jpg`; "The pickup" pairs with `alvin-pickup-hand-truck.jpg`; "Testing on 4 GB of RAM" pairs with `michelle-holding-laptops.jpg` and `laptop-stacks.jpg`; "What's next" pairs with `joshua-working-laptop.jpg`; the extras grid holds `alvin-pickup-trunk.jpg`, `joseph-with-stacks.jpg`, `joshua-coffee-break.jpg`, `michelle-laughing.jpg`, `asleep-on-laptops.jpg`. The ask card reads "We need chargers and SSDs." with one button "Donate parts" to `/donate`. No results table is shown because no logged boot-time or idle-memory numbers exist in the repo yet; add the table only when real numbers are logged. The excerpt is a short deck that does not repeat the body. Removed posts: `welcome.md` (June 13, 2026, did not fit the October first session and duplicated the intro), `second-build-session.md`, and `introducing-project-digital-divide.md`.

### 7.2 Inventory, bench, and value data (`src/data/inventory.js`)

All facts about the 400 collected items and the bench live here. Values are estimates from resale and retail checks, not appraisals.

- `inventoryUpdated = 'December 23, 2026'` (shown on the Numbers header).
- `inventoryTotals = { items: 400, laptops: 200, chargers: 200, districts: 2, usedValue: 9500, retailValue: 27000 }`. Used on the Numbers summary, the totals line under the cards, the accordion, and the Home impact bar (items, laptops, districts — three items, no `$12`).
- `valueTotals`: two entries (`used`, `retail`) with `id`, `name`, `basis`, `value`. Shown inside the "How we estimated these values" accordion on Numbers.
- `inventoryCards`: three cards for the Numbers page. Each has `id`, `name`, `district`, `count`, `status`, `specs` (array of short strings), `used: { value, each }`, `retail: { value, each }`, `photo` (public path or `null`), `photoAlt`. There is no visible caption; do not add `photoCaption`.
  - `dell-3130` - Dell Latitude 3130, Alvin ISD, 100, Collected, specs `['Intel Pentium Silver', '4 GB RAM', '128 GB SSD']`, used `{ value: 4000, each: '$40 each' }`, retail `{ value: 14000, each: '$140 each' }`, photo `/photos/laptop-stacks.jpg`.
  - `lenovo-500e` - Lenovo 500e Gen 3 Chromebook, Klein ISD, 100, Collected, specs `['ChromeOS', 'USB-C charging']`, used `{ value: 4500, each: '$45 each' }`, retail `{ value: 10000, each: '$100 each' }`, photo `/news/klein-pickup-3.jpg`.
  - `chargers` - USB-C chargers, Alvin ISD and Klein ISD, 200, Collected, specs `['100 Dell 65W USB-C', '100 Lenovo 45W USB-C']`, used `{ value: 1000, each: '$5 each' }`, retail `{ value: 3000, each: '$15 each' }`, photo `null` (the page shows `ChargerArt`, a neutral bench line drawing of the two chargers, with its `aria-label` and no visible caption; setting a real `photo` path renders the photo instead and removes the drawing).
- `bench`: `{ machine: 'Dell Latitude 3130', specs: ['Intel Pentium Silver', '4 GB single-channel RAM', '128 GB SSD'], checks: ['Cold boot time', 'Memory with eight open browser tabs', 'Wi-Fi', 'Trackpad', 'Audio'], operatingSystems: ['Lubuntu', 'Linux Mint Xfce', 'ChromeOS', 'Raspberry Pi', 'mini Windows 11'], note: 'About one in five machines needs a minor part swapped. The rest need software.' }`. Rendered as the "OS notes from the bench" section on Numbers.
- `basisNote`: "Both totals are the low end of each estimate. The used figure is what the gear would realistically bring in cash. The retail figure is what it would cost to replace every item new and sealed. These are estimates, not appraisals."
- `valueNotes`: three explanation blocks (eBay fees and shipping, charger resale, grant and in-kind value). They still quote market price bands; those are explanation, not card totals. They live inside the accordion only.
- `batches`: two entries (Alvin ISD, Klein ISD) with `logo`, `logoWidth`, `logoHeight`, `model`, `detail`, `status`, `date`. Used by Numbers "Where it came from". Logos render with `logoWidth`/`logoHeight` as `width`/`height` attributes so the dark-mode plate is sized before load (Alvin ISD 256x256, Klein ISD 240x178).
- `pilotStatus = { laptopUnitCost: 12, devicesDeployed: 'In progress', workshopsRun: 'In progress' }`. The official brand pass removed the `$12` stat from the Home impact bar (Home no longer imports `pilotStatus`); `laptopUnitCost: 12` stays in the data, unchanged, until the team confirms the valuation sheet. The Numbers summary shows `devicesDeployed` with `compact: true`.

Removed in the clean workshop pass: `chargerCodeNote` (the `24SOL9b` warehouse sticker note) and `inventoryItems` (the old four-row table). `inventoryCards` is now the single per-model source.

Rules:

- `inventoryCards` `used.value` must add up to `inventoryTotals.usedValue` (now 4,000 + 4,500 + 1,000 = 9,500) and `retail.value` must add up to `inventoryTotals.retailValue` (14,000 + 10,000 + 3,000 = 27,000). Each `each` equals `value / count` ($40/$45/$5 used; $140/$100/$15 retail). There is a comment at the top of `inventory.js` with these sums. When the team gives new numbers, change card rows and totals together and check the Numbers page and Home impact bar.
- The published totals ($9,500 used, $27,000 retail) and the $12 unit cost are pending team confirmation against the separate valuation chat (see the open items in `HANDOFF.md` and chapter 5). Home no longer renders `$12`; it was dropped as a bare stat because real unit costs fluctuate once batteries and SSDs are counted. Do not change the data until the team says which sheet to stand behind.
- `batches` in `inventory.js` and `partners` in `src/data/contributors.js` both describe the districts (Numbers uses `batches`; About's WiderCircle uses `partners`). Keep both in sync.
- Do not mark a batch "Collected" until the pickup actually happened.
- Only list OSes and bench checks the team has actually written about. Do not add a new OS to `bench.operatingSystems` without a real bench note or photo to back it ("ChromeOS Flex", for example, was suggested in review but is not verified; the data says ChromeOS).

### 7.3 Team, contributors, testimonials, config

- `src/data/team.js`: `team` array. Active leads render on About as a 3-column portrait grid in `TeamGrid`; `active: false` hides a member without deleting the bio. Each active lead has `focus` (shown in the neutral `.role-pill` chip), `hook` (the one-sentence card line), `photo`, `altPhoto`, `altPhotoLabel`, and `bio` (shown in the glass dialog). Inactive entries keep `focus`, `photo: null`, and `bio`.
  - Michelle Truong, Narrative & Workshops. Hook: "Asked Alvin ISD for retired laptops and stayed on the thread for four months." Bio: "Michelle opened the district conversation that secured our first 100 laptops. She sent the first inquiry to Alvin ISD, stayed on it through four months of reviews until the board approved the transfer, and now writes grant narratives, runs social media, and designs the student build workshops." (shortened in the clean workshop pass to match Joseph and Joshua).
  - Joseph Hu, Operations & Web. Hook: "Keeps the batches moving, volunteers onboarded, and this website standing."
  - Joshua de Leon, Hardware & Systems. Hook: "Runs the bench where every laptop gets checked, fixed, and tested."
- `src/data/contributors.js`: `contributors` (cards: `name`, `role`, `contribution`, `photo`, `link`), `partners` (district cards: `name`, `short`, `logo`, `logoWidth`, `logoHeight`, `status`, `note`), `sponsors` (empty today; when filled it renders rows with `name`, `note`, `tier` - Supporter, Partner, or Sponsor).
- `src/data/testimonials.js`: `aboutTestimonials` holds **one** quote today from Heather Brown, Executive Director of Technology Services, Alvin ISD ("Rather than waiting for opportunities to come to her, she actively creates them. Her efforts reflect a level of maturity and leadership that is uncommon for someone her age."). Add another object to the array when a second district sends a quote; `Testimonials.jsx` stacks extras. The legacy `testimonials` export was removed.
- `src/data/photos.js`: the `photos` record map and `aboutGallery` (3 photos). See chapter 4.
- `src/config.js`:
  - `site = { name, shortName, email: 'projectdigitaldivide.org@gmail.com', socials: { instagram } }`
  - `SUBMIT_ENDPOINT = '/api/submit'`
  - `donate = { hcbUrl: 'https://hcb.hackclub.com/donations/start/project-digital-divide', wishlistUrl: 'https://www.amazon.com/hz/wishlist/ls/2BSB1I7207W2K?ref_=wl_share' }`. `hcbUrl` is the project's HCB giving page (title `Give to Project Digital Divide – HCB`); the "Chip in for parts" button on `/donate` reads "Chip in through HCB" and opens the URL in a new tab (`target="_blank" rel="noopener noreferrer"`). If it is set back to `null`, the button falls back to a mailto to `site.email` with subject "Chip in for parts".

### 7.4 Curriculum data (`src/data/curriculum.js`)

All facts and copy for `/curriculum` live here. Inline SVG art lives in `src/components/curriculum/CurriculumArt.jsx`; page and week UI live in `src/components/curriculum/`.

- `curriculumMeta`: `weeksCount: 8`, `minutes: 60`, `format`, and `facts` (four cells: 8 weekly workshops, 60 min each session, 2 students per kit, 1 Arduino Uno kit per pair).
- `safetyRules` (4): each has `id`, `title`, `detail` and maps to a `SafetyIcon` by `id` (`usb`, `unplug`, `resistor`, `servo`): USB power only; Unplug before you wire; Every LED needs a resistor; One servo, quiet buzzers.
- `weeks` (8): each has `number`, `slug`, `title`, `art`, `minutes` (60), `coreConcept`, `takeaway`, `bigIdea`, `materials` (chip strings), optional `materialsNote`, `agenda` (items with `minutes`, `title`, `detail`; the visible agenda totals 60 per week), `steps` (`text`, optional `code: { label, source }`), optional `tracks`, optional `missionCards` (Week 7: four with `id`, `name`, `art`, `concept`, `objective`), optional `extras`, `pitchFrame` flag, and `watchOuts` (instructor notes). Titles: 1 Blink & Secret Signals; 2 Two-Player Trivia Lockout Buzzer; 3 Spy Laser Tripwire Alarm; 4 Secret Knock Vault Gate; 5 Alien Light Theremin & Retro Sound FX; 6 Arcade Reflex: Stop the Light; 7 Guided Remix Hackathon Sprint; 8 Demo Day Planning & Prep.
- `pitchFrame` (four fill-in-the-blank lines; bracketed parts render as inline highlights) and `pitchNote` (the live-demo or backup-video note).
- `capstone`: `label` `'Capstone · Week 12'`, `title` `'Demo Day & Arcade Showcase'`, `minutes: 90`, `coreConcept`, `takeaway`, `bigIdea`, `materials`, `agenda` (four items totaling 90 minutes), and `pitchFrame: true`.
- Rules: keep only real curriculum facts; do not invent weeks, materials, timings, or awards. `Agenda` computes and displays the total minutes from `agenda`; `CodeBlock` copies the `source` string verbatim and renders it as plain code text in Inter (no monospace font is loaded; keep Arduino code in plain template literals). Week `art` values must match a key in `CurriculumArt.jsx` (`blink`, `buzzer`, `tripwire`, `vault`, `theremin`, `arcade`, `remix`, `demo`, plus `capstone` for the capstone figure); mission `art` values are `desk-guardian`, `secret-vault`, `reflex-duel`, and `study-timer`.

## 8. SEO and metadata

### 8.1 One source for page metadata

- `src/lib/seo.js` exports `siteUrl` (`https://www.projectdigitaldivide.org`), `siteName`, `defaultImage` (`${siteUrl}/logo.webp`) and `seo` with `home`, `about`, `curriculum`, `newsletter`, `numbers`, `volunteer`, `donate`, `notFound` entries (`title`, `description`, `path`). The old `hardware` entry was removed.
- `src/components/Seo.jsx` is the shared `<Helmet>` block every page renders first. Props: `title`, `description`, `path` (null on 404), `type` (`website` default, `article` for posts), `image`, `imageAlt`, `publishedTime`, `card` (`summary` default, `summary_large_image` for posts), `noindex`.
- Output order: `<title>`, `meta description`, `meta robots` (always emitted: `index, follow` or `noindex`), `link canonical` (when `path`), `og:site_name`, `og:type`, `og:title`, `og:description`, `og:url` (when `path`), `og:image`, `og:image:alt`, optional `article:published_time`, `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`.
- Posts (`NewsletterPost.jsx`) pass `title={`${post.title} | Project Digital Divide`}`, `description={post.excerpt}`, `path={`/newsletter/${slug}`}`, `type="article"`, `image={`${siteUrl}${post.image}`}`, `imageAlt`, `publishedTime={post.date}`, `card="summary_large_image"`.
- 404 (`NotFound.jsx`) and the unknown-slug state in `NewsletterPost.jsx` use `seo.notFound` with `noindex`; no canonical is emitted.

### 8.2 Title and description rules

- One separator style everywhere: a pipe with spaces. Never use `&` in titles or descriptions.
- Home: `Project Digital Divide | Student-Run Laptop Program in Pearland, TX`.
- Other pages: `<Page> | Project Digital Divide`, where `<Page>` matches the nav label (About, Curriculum, Newsletter, Numbers, Volunteer, Donate). 404: `Page not found | Project Digital Divide`.
- Posts: `<Post title> | Project Digital Divide`.
- Descriptions are two plain sentences, page-specific, and name "Project Digital Divide in Pearland, Texas". Posts use their frontmatter `excerpt`.

| Route | Title | Meta description |
| --- | --- | --- |
| `/` | Project Digital Divide \| Student-Run Laptop Program in Pearland, TX | Project Digital Divide is a student-run laptop program in Pearland, Texas. We fix retired laptops and get them to Houston students at no cost to families. |
| `/about` | About \| Project Digital Divide | Meet the three high schoolers behind Project Digital Divide in Pearland, Texas. We pick up retired laptops, fix them at our bench, and place them with students. |
| `/curriculum` | Curriculum \| Project Digital Divide | The eight-week Arduino workshop curriculum from Project Digital Divide in Pearland, Texas. Pairs of students share one Arduino Uno kit and build a blinking signal, lockout buzzer, tripwire alarm, servo vault, light theremin, and reflex game in 60-minute sessions. |
| `/newsletter` | Newsletter \| Project Digital Divide | Newsletter from Project Digital Divide in Pearland, Texas. Updates on laptop pickups, repairs, and placing devices with Houston-area students. |
| `/newsletter/klein-isd-pickup` | Our Second Batch: Klein ISD \| Project Digital Divide | We collected our second batch of retired school devices: 100 Lenovo 500e Gen 3 Chromebooks and 100 Lenovo 45W USB-C chargers from Klein ISD. With the 100 Dell Latitude 3130s from Alvin ISD, we now work with two districts. (Cover alt: "The team outside the Klein ISD warehouse with the new Chromebooks.") |
| `/newsletter/alvin-isd-100-laptops` | 100 laptops from Alvin ISD: what we've done so far. \| Project Digital Divide | We picked up 100 retired Dell Latitude 3130s from Alvin ISD, cleaned and checked every one, and tested five operating systems on 4 GB of RAM. Here is where the batch stands. |
| `/numbers` | Numbers \| Project Digital Divide | Numbers behind Project Digital Divide in Pearland, Texas: 400 items from Alvin ISD and Klein ISD, and what each model is worth. We also list the operating systems we test on the bench. |
| `/volunteer` | Volunteer \| Project Digital Divide | Volunteer with Project Digital Divide in Pearland, Texas. Help test and set up retired laptops, mentor at workshops, or reach out to school districts. |
| `/donate` | Donate \| Project Digital Divide | Chip in for parts, send supplies from our Amazon wishlist, or donate retired laptops to Project Digital Divide in Pearland, Texas. We fix devices up and place them with students at no cost. |
| 404 | Page not found \| Project Digital Divide | The page you are looking for is not here. Visit Project Digital Divide for our numbers, newsletter, and ways to help. |

- `/hardware` has no route and no SEO entry of its own: it falls through to the 404 page (`noindex`). It is not in the sitemap. Use `/numbers` as the canonical page.

### 8.3 Static tags in index.html and the duplicate-tag fix

- `index.html` carries the Home defaults for non-JavaScript crawlers and link previews (title, description, robots, canonical, Open Graph, Twitter).
- Every managed static tag has `data-rh="true"`. `react-helmet-async` looks for that attribute when it updates head tags. Without it, Helmet adds a second set of tags next to the static ones. That was the real cause of mixed Google descriptions: every inner page had two descriptions and two canonicals, with the Home values first.
- Do not remove `data-rh="true"` from those tags, and do not add new static SEO tags without it. Non-Helmet tags that should stay untouched (geo tags, keywords, favicon, fonts, JSON-LD, theme-color) do not carry the attribute.
- `theme-color` is `#FAFAF8` (light) and `#0E1A1F` (dark); the inline pre-paint script swaps it with the theme. `index.html` loads only Inter (400-800) from Google Fonts.
- When `Seo` renders, the static defaults are replaced by the page's own tags.

### 8.4 sitemap.xml, robots.txt, JSON-LD, Search Console

- `scripts/generate-sitemap.mjs` runs first in `npm run build` and writes `public/sitemap.xml` from `staticRoutes` plus every post that has a `date`, newest first. Current output: **9 URLs** - `/`, `/about`, `/curriculum`, `/newsletter`, `/numbers`, `/volunteer`, `/donate`, `/newsletter/klein-isd-pickup`, `/newsletter/alvin-isd-100-laptops`. Add new static routes there (and keep `/hardware` out; it has no route).
- `public/robots.txt` allows all crawlers and points to `https://www.projectdigitaldivide.org/sitemap.xml`.
- JSON-LD in `index.html`: NGO schema with name, URL, logo, email, address (Pearland, TX), areaServed, and `sameAs`; its description matches the Home description. `sameAs` lists only `https://github.com/projectdigitaldivide/website` (`7c00f88`). `nonprofitStatus` is not present (`a9c7065`): the project is fiscally sponsored by HCB, not a 501(c)(3) itself.
- `google-site-verification` in `index.html` carries the real Search Console token `ZDrUqx8Kipn9681MdjJ3uJdtLb3b0_D0gQ2nisOha9o`, the same value as the apex DNS TXT record (`google-site-verification=ZDrUqx8Kipn9681MdjJ3uJdtLb3b0_D0gQ2nisOha9o`). If the token changes in Search Console, update the meta tag and the DNS record together. Requesting indexing happens in Search Console (URL Inspection -> Request indexing) and needs a signed-in account.
- After deploying, use Search Console "Request indexing" for `/`, `/about`, `/curriculum`, `/newsletter`, `/numbers`, `/volunteer`, `/donate`, and the two posts so Google re-reads the new titles and descriptions. The meta keywords tag is legacy and ignored by Google; it is harmless.
