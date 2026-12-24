# Design review fixes (December 24, 2026)

Source: the design review the team sent on December 24, 2026 ("Verdict: your content is better than your design."). This spec copies the review and records the decisions taken for each open choice. The matching plan is `docs/superpowers/plans/2026-12-24-design-review.md`.

## Review (as received)

**Verdict: your content is better than your design.** You have real photos, real districts and real hardware, then buried them under identical cards, gray microtext and copy that sounds like build notes.

### Fix first (these hurt trust)

1. **"Back in use" isn't shown yet.** Numbers says deployment is "In progress." Until laptops are with students, say "Getting old school laptops to Houston students."
2. **The curriculum doesn't match.** Home promises a 3-hour laptop setup workshop, but its link goes to an 8-week Arduino course. Write a laptop workshop page, or present Arduino as a separate program.
3. **The schedule looks broken.** It says eight weeks, then jumps from 08 to 12, and the 90-minute finale contradicts "60 min each session."
4. **Families have nowhere to go.** Requesting a laptop is buried under Donate. Add "Request a laptop" to the header and hero.
5. **"400 items" feels padded** because half are chargers. Lead with "200 laptops."

### Whole site

- Cut most of the bordered cards. Use open layouts and big photos.
- Enlarge the tiny gray text.
- Remove the pill tags, photo frames, tilted photos and most underlined mini-links.
- Match the header and footer links. Curriculum is only in the footer.

### Page by page

**Home**
- Make the trunk photo large and full width.
- Fix the little teal shapes sitting on the headline.
- Delete the stats bar, or replace it with one sentence: "200 laptops from Alvin and Klein ISD so far."
- Turn the three route cards into a simple list, and mark any route that isn't running yet as "planned."

**About**
- You introduce the same three people twice. Merge the photos and bios.
- Drop "one bench," used in both headings, and the mug shot that hides a face.
- The staff quote says "her" without saying who. Name her.
- Straighten Rico's photo, shorten his bio, and use a headshot for Evelyn that matches the others.

**Numbers**
- Delete "One card per model, with a real photo where..." It reads like instructions to a designer.
- Replace the charger drawing with a phone photo.
- Shrink the dollar estimates to one line.
- "mini Windows 11" sounds like an unofficial stripped build, which is a licensing risk. ChromeOS should probably be ChromeOS Flex.

**Curriculum**
- Cut the stat boxes and jump links.
- Use photos of real builds instead of the illustration.

**Donate**
- Replace the three uneven cards with three short stacked sections: money, supplies, laptops.
- Show your email once, not over and over.
- "Hack Club Bank" is now just "HCB."
- Remove the big blank gap above the footer.

### Close

**Do items 1–4 today**, then strip the cards. I haven't seen your newsletter or volunteer pages, mobile view or dark mode. If you send the code, I can make the changes, starting with Home.

## Decisions

- **Arduino is a separate program.** Do not add a laptop workshop page. Home lists the three placement routes without linking "Build It, Keep It" to the Arduino page, and adds a separate short Arduino-program line with a link to `/curriculum`. The `/curriculum` lead says the Arduino workshop is separate from the laptop work.
- **Routes are all "Planned".** No laptops are with students yet (`pilotStatus.devicesDeployed` is "In progress"), so each route in the Home list carries the plain word "Planned", with the line "None of the three routes has placed a laptop yet."
- **Charger photo.** The repo has no dedicated charger photo and no stock or AI images are allowed. Use `/photos/chargers.jpg`, a 4:3 crop of the charger box in the real Klein ISD trunk photo (`public/news/klein-pickup-3.jpg`), captioned "Lenovo 45W USB-C chargers and cables in the trunk after the Klein ISD pickup." The drawing (`ChargerArt.jsx`) is removed. The team can replace this file later with a dedicated phone photo.
- **Evelyn's headshot.** Crop a 4:5 headshot from the existing `public/team/evelyn.jpg` and save it as `public/team/evelyn-headshot.jpg`. Do not use AI or generate a new face.
- **Rico's photo.** Straighten `public/team/rico.webp` (content is rotated counterclockwise) and save a 4:5 copy as `public/team/rico-straight.jpg`. Keep the originals.
- **About team merge.** Delete the three-photo gallery strip (`PhotoGallery`) and the bio dialog/baby-photo toggle. Show each active lead once with a portrait headshot, name, focus, and full bio inline. Drop `joshua-coffee-break.jpg` (mug in front of the face) from the site data. Heading becomes "The three of us." H1 becomes "Three students, two districts."
- **Staff quote.** Keep the quote text unchanged. Add `about: 'Michelle Truong'` to the testimonial and render the attribution as "Heather Brown, Executive Director of Technology Services, Alvin ISD, on Michelle Truong".
- **Request a laptop.** Header, mobile menu, footer, hero, and the Donate laptops section link to `/donate#contact`, where the contact form already has the reason "Request a laptop for a student".
- **Header and footer links match.** Header: logo (= Home), About, Numbers, Curriculum, Newsletter, Volunteer, Donate, theme toggle, "Request a laptop" button. Footer: Home, About, Numbers, Curriculum, Newsletter, Volunteer, Donate, "Request a laptop". The Volunteer header button is replaced by the "Request a laptop" primary button so the header fits at 1024 px.
- **Whole-site visual rules.**
  - Pill tags (`.role-pill`, `.status-tag`, spec chips, material chips, Donate part chips) are removed. Status and role words become plain 14 px text (`text-sm font-medium text-ink` or `text-sm text-muted` for dates).
  - Photo frames are removed: no white mat, border, shadow, or caption strip. Photos are plain `<img>` blocks (`w-full rounded-xl object-cover`) with a caption below at `text-sm text-ink`.
  - Tilted photos and tilted mission cards are removed.
  - No bordered card shells around content. Sections use open layout with `border-t border-line` dividers. Inputs, buttons, the mobile menu, the code blocks, and the `How we estimated these values` accordion keep their borders. Forms lose their outer card shell.
  - Standalone mini-links use `.link-more` (no underline at rest, underline on hover, optional `ArrowRight`), not `.link-accent`. `.link-accent` stays for inline links inside prose and email links in sentences.
  - Minimum visible text size is 14 px (`text-sm`) outside code blocks and print. Paragraphs, notes, captions, and list details use `text-ink`; `text-muted` is only for dates and bylines at `text-sm` or larger. Remove all `text-xs`, `text-[11px]`, `text-[13px]`, `text-[10.5px]`, and `text-[12.5px]` outside code blocks.
  - Keep the existing brand tokens, Inter, light/dark parity, and AA contrast.
- **Schedule.** The eight weekly workshops stay 60 minutes each. Demo Day is a separate 90-minute finale shown outside the eight-week list (no row numbered 12). `capstone.label` becomes "Demo Day · Finale". The page says "eight weekly workshops, 60 minutes each, ending with a 90-minute Demo Day".
- **Curriculum illustrations.** Remove the hero bench illustration, the capstone illustration, and the week-panel illustration tile. Use real build-session photos (`/photos/laptop-stacks.jpg` in the hero, `/photos/michelle-laughing.jpg` in the capstone) with their real captions. Keep `SafetyIcon`, `MissionArt`, and the existing art file only where still used.
- **Numbers.** Lead with 200 laptops. Delete the "One card per model..." paragraph. Per-model estimates shrink to one line: "$4,000 used ($40 each) · $14,000 retail ($140 each)". OS list: Lubuntu, Linux Mint Xfce, ChromeOS Flex, Raspberry Pi Desktop. Remove "mini Windows 11" and the standalone "In testing" pills. The Donate handover step 3 uses the same four OS names.
- **Donate.** Replace the three cards with three stacked open sections headed "Money", "Supplies", and "Laptops". "Hack Club Bank" becomes "HCB". Show `projectdigitaldivide.org@gmail.com` once on the page (in the contact section). Remove the `Prefer email?` paragraph from `ContactForm` and the duplicate email in the laptops section. Wrap `<ContactForm />` in a single grid child to close the blank grid row above the footer.
- **Out of scope.** No commits or pushes (not asked for), no new dependencies, no form/API behavior changes, no new routes, no invented facts, quotes, numbers, or photos. `HANDOFF.md` and handoff chapters are not rewritten in this pass.
