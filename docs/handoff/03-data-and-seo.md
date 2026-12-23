# Chapter 3 - Editing content and data, and SEO

Part of [HANDOFF.md](../../HANDOFF.md). Section numbers match the full handoff outline.

## 7. Editing content and data

### 7.1 Newsletter posts

Posts are Markdown files in `src/content/posts/<slug>.md`. The filename is the slug in `/newsletter/<slug>`. `src/lib/posts.js` loads them at build time (`import.meta.glob`, raw) and sorts newest first by `date`.

Frontmatter is simple `key: value` lines:

- `title` (required): h1, card title, and SEO title `<title> | Project Digital Divide`.
- `date` (required for the sitemap; `YYYY-MM-DD`; displayed as e.g. "December 20, 2026" in local time).
- `status` (optional): "Collected" gets the filled teal `.status-done` tag. Any other text ("First batch", "In progress") gets the outlined `.status-open` tag.
- `excerpt`: card text, intro under the h1, meta description, and OG/Twitter description. Keep it two plain sentences.
- `image`: public path for the lead photo (e.g. `/news/klein-pickup-2.jpg`). Used as the cover and as the article's OG image (`siteUrl + image`).
- `imageAlt`: alt text and caption for the lead photo.

Body: GitHub-flavored Markdown rendered with `react-markdown` and `remark-gfm`. Images use `![alt text](/path.jpg "Caption text")`; `NewsletterPost.jsx` renders them as `<figure><img alt loading="lazy"><figcaption>{title || alt}</figcaption></figure>`. If the body already contains the same image path as `image`, the lead image block is skipped (`coverInBody`). External links open in a new tab with `rel="noopener noreferrer"`.

To add a post: create the md file, put photos in `public/news/` or `public/photos/`, run `npm run build` (refreshes `public/sitemap.xml`), then check `/newsletter` and the post in the browser. Keep the house rules: real photos only, statuses in the team's words, titles with `|`.

Current posts: `klein-isd-pickup.md` ("Our Second Batch: Klein ISD", 2026-12-20, Collected) and `welcome.md` ("Welcome to Project Digital Divide", 2026-06-13, First batch).

### 7.2 Inventory and value data (`src/data/inventory.js`)

All facts about the 400 collected items live here. Values are estimates from resale and retail checks, not appraisals.

- `inventoryUpdated = 'December 23, 2026'` (shown on the Home ledger and Hardware header).
- `inventoryTotals = { items: 400, laptops: 200, chargers: 200, districts: 2, usedValue: 9500, retailValue: 27000 }`.
- `valueTotals`: two entries (`used`, `retail`) with `id`, `name`, `basis`, `value`. Shown on the Home ledger cards and the Hardware summary; the Hardware total row uses `inventoryTotals`.
- `inventoryItems`: four rows of 100 units each; each has `used: { value, each }` and `retail: { value, each }`. `value` is the low-end total for 100 units; `each` is the low-end per-unit text.
- `basisNote`: "Both totals are the low end of each estimate. The used figure is what the gear would realistically bring in cash. The retail figure is what it would cost to replace every item new and sealed. These are estimates, not appraisals."
- `valueNotes`: three explanation blocks (eBay fees and shipping, charger resale, grant and in-kind value). They still quote market price bands; those are explanation, not totals.
- `chargerCodeNote`: documents the `24SOL9b` code on the Lenovo 45W adapters (not a standard Lenovo retail part number; likely a batch, date, or warehouse code).
- `batches`: two entries (Alvin ISD, Klein ISD) with `logo`, `model`, `detail`, `status`, `date`. Used by Hardware "Where it came from".
- `pilotStatus = { laptopUnitCost: 12, devicesDeployed: 'In progress', workshopsRun: 'In progress' }`.

Rules:

- Item `used.value` and `retail.value` must add up to `inventoryTotals.usedValue` and `inventoryTotals.retailValue` (now 4,000 + 4,500 + 500 + 500 = 9,500 and 14,000 + 10,000 + 1,500 + 1,500 = 27,000), and `each` must equal `value / 100`. When the team gives new numbers, change rows and totals together and check the Hardware table.
- `batches` in `inventory.js` and `partners` in `src/data/contributors.js` both describe the districts (Hardware uses `batches`; About's WiderCircle uses `partners`). Keep both in sync.
- Do not mark a batch "Collected" until the pickup actually happened.

### 7.3 Team, contributors, testimonials, config

- `src/data/team.js`: `team` array. Active leads render on About as alternating photo/text rows; `active: false` hides a member without deleting the bio. `photo` and `altPhoto` are public paths (`/team/michelle.jpg`, `/team/babymichelle.jpg`); `altPhotoLabel` labels the toggle. Lead rows show `role || focus` in the mono teal line.
- `src/data/contributors.js`: `contributors` (cards: `name`, `role`, `contribution`, `photo`, `link`), `partners` (district rows: `name`, `short`, `logo`, `status`, `note`), `sponsors` (empty today; when filled it renders rows with `name`, `note`, `tier` - Supporter, Partner, or Sponsor).
- `src/data/testimonials.js`: `aboutTestimonials` (two short quotes from Heather Brown, Executive Director of Technology Services for Alvin ISD) is used on About. The older `testimonials` export is no longer used by any page.
- `src/config.js`: `site.email`, `site.socials.instagram`, and `SUBMIT_ENDPOINT = '/api/submit'`.

## 8. SEO and metadata

### 8.1 One source for page metadata

- `src/lib/seo.js` exports `siteUrl` (`https://www.projectdigitaldivide.org`), `siteName`, `defaultImage` (`${siteUrl}/logo.webp`) and `seo` with `home`, `about`, `newsletter`, `hardware`, `volunteer`, `notFound` entries (`title`, `description`, `path`).
- `src/components/Seo.jsx` is the shared `<Helmet>` block every page renders first. Props: `title`, `description`, `path` (null on 404), `type` (`website` default, `article` for posts), `image`, `imageAlt`, `publishedTime`, `card` (`summary` default, `summary_large_image` for posts), `noindex`.
- Output order: `<title>`, `meta description`, `meta robots` (always emitted: `index, follow` or `noindex`), `link canonical` (when `path`), `og:site_name`, `og:type`, `og:title`, `og:description`, `og:url` (when `path`), `og:image`, `og:image:alt`, optional `article:published_time`, `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`.
- Posts (`NewsletterPost.jsx`) pass `title={`${post.title} | Project Digital Divide`}`, `description={post.excerpt}`, `path={`/newsletter/${slug}`}`, `type="article"`, `image={`${siteUrl}${post.image}`}`, `imageAlt`, `publishedTime={post.date}`, `card="summary_large_image"`.
- 404 (`NotFound.jsx`) and the unknown-slug state in `NewsletterPost.jsx` use `seo.notFound` with `noindex`; no canonical is emitted.

### 8.2 Title and description rules

- One separator style everywhere: a pipe with spaces. Never use `&` in titles or descriptions.
- Home: `Project Digital Divide | Student-Run Laptop Program in Pearland, TX`.
- Other pages: `<Page> | Project Digital Divide`, where `<Page>` matches the nav label (About, Newsletter, Hardware, Volunteer). 404: `Page not found | Project Digital Divide`.
- Posts: `<Post title> | Project Digital Divide`.
- Descriptions are two plain sentences, page-specific, and name "Project Digital Divide in Pearland, Texas". Posts use their frontmatter `excerpt`.

| Route | Title | Meta description |
| --- | --- | --- |
| `/` | Project Digital Divide \| Student-Run Laptop Program in Pearland, TX | Project Digital Divide is a student-run laptop program in Pearland, Texas. We fix retired laptops and get them to Houston students at no cost to families. |
| `/about` | About \| Project Digital Divide | Meet the three high schoolers behind Project Digital Divide in Pearland, Texas. We pick up retired laptops, fix them at our bench, and place them with students. |
| `/newsletter` | Newsletter \| Project Digital Divide | Newsletter from Project Digital Divide in Pearland, Texas. Notes from the bench on pickups, repairs, and placing devices with Houston-area students. |
| `/newsletter/klein-isd-pickup` | Our Second Batch: Klein ISD \| Project Digital Divide | We collected our second batch of retired school devices: 100 Lenovo 500e Gen 3 Chromebooks and 100 Lenovo 45W USB-C chargers from Klein ISD. With the 100 Dell Latitude 3130s from Alvin ISD, we now work with two districts. |
| `/newsletter/welcome` | Welcome to Project Digital Divide \| Project Digital Divide | How three high schoolers in Pearland secured 100 retired laptops from Alvin ISD, set up a hardware bench, and started building a logistics bridge for local students. |
| `/hardware` | Hardware \| Project Digital Divide | Hardware collected by Project Digital Divide in Pearland, Texas: 400 items from Alvin ISD and Klein ISD, with used resale and retail replacement value estimates. |
| `/volunteer` | Volunteer \| Project Digital Divide | Volunteer with Project Digital Divide in Pearland, Texas. Help test and set up retired laptops, mentor at workshops, or reach out to school districts. |
| 404 | Page not found \| Project Digital Divide | The page you are looking for is not here. Visit Project Digital Divide for our newsletter, collected hardware, and ways to volunteer. |

### 8.3 Static tags in index.html and the duplicate-tag fix

- `index.html` carries the Home defaults for non-JavaScript crawlers and link previews (title, description, robots, canonical, Open Graph, Twitter).
- Every managed static tag has `data-rh="true"`. `react-helmet-async` looks for that attribute when it updates head tags. Without it, Helmet adds a second set of tags next to the static ones. That was the real cause of mixed Google descriptions: every inner page had two descriptions and two canonicals, with the Home values first.
- Do not remove `data-rh="true"` from those tags, and do not add new static SEO tags without it. Non-Helmet tags that should stay untouched (geo tags, keywords, favicon, fonts, JSON-LD, theme-color) do not carry the attribute.
- When `Seo` renders, the static defaults are replaced by the page's own tags.

### 8.4 sitemap.xml, robots.txt, JSON-LD, Search Console

- `scripts/generate-sitemap.mjs` runs first in `npm run build` and writes `public/sitemap.xml` from `staticRoutes` plus every post that has a `date`, newest first. Current output: 7 URLs (`/`, `/about`, `/newsletter`, `/hardware`, `/volunteer`, plus the two posts). Add new static routes there.
- `public/robots.txt` allows all crawlers and points to `https://www.projectdigitaldivide.org/sitemap.xml`.
- JSON-LD in `index.html`: NGO schema with name, URL, logo, email, address (Pearland, TX), areaServed, and `sameAs`; its description matches the Home description. `sameAs` lists only `https://github.com/projectdigitaldivide/website` (`7c00f88`). `nonprofitStatus` is not present (`a9c7065`): the project is fiscally sponsored by HCB, not a 501(c)(3) itself.
- `google-site-verification` in `index.html` carries the real Search Console token `ZDrUqx8Kipn9681MdjJ3uJdtLb3b0_D0gQ2nisOha9o`, the same value as the apex DNS TXT record (`google-site-verification=ZDrUqx8Kipn9681MdjJ3uJdtLb3b0_D0gQ2nisOha9o`). If the token changes in Search Console, update the meta tag and the DNS record together. Requesting indexing happens in Search Console (URL Inspection -> Request indexing) and needs a signed-in account.
- After deploying, use Search Console "Request indexing" for the main pages so Google re-reads the new titles and descriptions. The meta keywords tag is legacy and ignored by Google; it is harmless.
