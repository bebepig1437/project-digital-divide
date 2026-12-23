# Clean Workshop redesign - review decisions (December 23, 2026)

Source: team design review of the live site (December 23, 2026). This file records the decisions the implementation plan argues from.

## Direction

Replace "AI editorial brochure" polish with intentional student-workshop polish ("iFixit meets a crisp field notebook").

- **Keep:** plainspoken copy, candid bench and pickup photos, the "Show baby photo" toggle, honest statuses ("Collected", "In progress", "First batch").
- **Kill:** beige newsprint bands, tiny monospace eyebrow labels, rigid hairline lists, "The ledger" title, internal research memos on public pages.
- **Anchor:** bright clean contrast, real brand teals, framed photos pinned to a bench wall, frosted-glass expandable leader cards (restored from the earlier design; see `screenshot-expander.png`).

## Palette and tokens (both modes share one cool slate-to-teal family)

| Role | Light | Dark |
| --- | --- | --- |
| Page background | `#F7FBFA` | `#0D1B20` |
| Alternating / card surface | `#FFFFFF` cards / `#EBF5F4` band | `#14272E` |
| Primary headings | `#1A5C75` | `#F2FAFA` |
| Body copy | `#2D4550` | `#B7CDD2` |
| Primary button / accent | `#278693`, hover `#1A5C75` | `#46C0A9`, dark text `#0D1B20`, hover `#A3E8DE` |
| Stat numbers / highlights | `#278693` or `#1A5C75` with `#A3E8DE` bar | `#46C0A9` and `#A3E8DE` |
| Borders / photo frames | `#CBE4E0` (1-2px) | `#264550` |
| Hero wash / glow | `#A3E8DE` to `#FFFFFF` wash; `#1A5C75` to `#46C0A9` accent bar | subtle `#1A5C75` glow behind hero photo |

Secondary text (muted) is derived in the same slate family: light `#4F6B76`, dark `#8FABB3`.

Fonts stay as they are: Bricolage Grotesque (display), Instrument Sans (body), IBM Plex Mono (data, dates).

## Photo frame system

- Frame: `border-radius: 14px`, 8-10px surface padding, `1.5px solid #CBE4E0` (dark `#264550`), hard offset shadow `6px 6px 0 #A3E8DE` (dark `6px 6px 0 #1A5C75`).
- Caption sits inside the frame bottom strip, 13px crisp slate text.
- About gallery strip: 2 of 3 photos tilt 1 degree and straighten on hover (no tilt on mobile, none under reduced motion).
- Distinct photos for Hero, Newsletter cards, and About. New shots needed for Numbers (open Dell Latitude 3130, stack of Lenovo 500e Gen 3, coiled 65W + 45W chargers); until they arrive the cards use the closest real photos and an honest placeholder for the chargers.

## Page structure

### Home (5 sections)
1. **Hero**: one-line hook, framed pickup photo (`/news/klein-pickup-2.jpg`), CTAs `Volunteer` (`/volunteer`) and `See the numbers` (`/numbers`), teal accent bar and pale hero wash.
2. **Impact bar**: ONE set of four stat cards (400 items, 200 laptops, 2 districts, $12 unit cost), top-aligned.
3. **What we do + three routes**: side-by-side with one bench photo (`/photos/joshua-working-laptop.jpg`) and three route cards.
4. **Latest 2 updates**: two newsletter cards; Welcome cover `/bench-joshua.jpg`, Klein cover `/news/klein-pickup-1.jpg` (no duplicate with the hero).
5. **Action footer**: two compact cards - "Join the bench" to `/volunteer`, "Donate parts or request a laptop" to `/donate`.

Removed from Home: `GlassImpactLedger` ("The ledger"), photo roll, "Where the hardware comes from", full contact form.

### About
- Header + 3-photo framed gallery strip (Michelle holding laptops, Joshua coffee break, Joseph with stacks).
- First-meeting video as a 2-column feature: copy on one side, framed video with the existing poster and a centered play button on the other. Keep `controls`, `playsInline`, `preload="metadata"`, poster, caption "First meeting, 2026.", no autoplay.
- Team: 3-column portrait cards (photo, name, role pill, one-line hook, "Read more +"). Clicking opens a native `<dialog>` drawer with liquid glass: `rgba(255,255,255,0.65)`, `backdrop-filter: blur(18px) saturate(160%)`, `1px solid rgba(255,255,255,0.5)`, soft shadow, teal gradient backdrop (dark: `rgba(20,39,46,0.68)`). Full bio + "Show baby photo" toggle live inside the dialog.
- Michelle's bio is shortened to match Joseph and Joshua (facts only, from her existing bio).
- Outreach & volunteers: 1:1 framed photos, identical card borders.
- School staff quotes: keep only the "Rather than waiting for opportunities..." line; one item in the data array so a second district quote can be added later.

### Numbers (renamed from Hardware, route `/numbers`, `/hardware` redirects)
- Four-stat summary: 400 items, 200 laptops, 2 districts, Devices deployed: In progress.
- Photo inventory cards: Dell Latitude 3130 (Alvin ISD, 100, photo `/photos/laptop-stacks.jpg`), Lenovo 500e Gen 3 (Klein ISD, 100, photo `/news/klein-pickup-3.jpg`), USB-C chargers (200: 100 Dell 65W + 100 Lenovo 45W, placeholder until the flat-lay is shot). Specs, district, count, status badge, conservative (`used`) value and retail reference.
- Bench progress / OS notes: OSes in testing (Lubuntu, Linux Mint Xfce, ChromeOS, Raspberry Pi, mini Windows 11) and what we check (cold boot, memory with 8 tabs, Wi-Fi, trackpad, audio).
- Where it came from: Alvin ISD and Klein ISD batch cards.
- `How we estimated these values` as one `<details>` accordion (basis note, value notes, totals $9,500 used / $27,000 retail).
- Removed: charger code note (`24SOL9b`), separate breakdown table, photo log, value-notes wall.

### Volunteer
- Candid bench photo (`/photos/michelle-laughing.jpg`) beside "Where you can help".
- Four role pills instead of a bullet list: `Hardware Bench`, `Workshops`, `Outreach`, `Website`. The form uses the same four as a required radio pill group (`interest_area`).
- No "About you" / "Your help" legends, no hairline rules, no paper-plane icon. Submit button: "Count me in".
- Device/request links point to `/donate#contact`.

### Donate (new route `/donate`, added to nav and footer)
- Three options side by side:
  1. **Chip in for parts** - framed photo (`/photos/alvin-pickup-trunk.jpg`), anchors `$5 charger · $15 battery · $25 SSD`, HCB giving button. The real HCB giving URL is not in the repo; `donate.hcbUrl` in `src/config.js` stays `null` and the button falls back to a mailto until the team adds it.
  2. **Amazon wishlist** - one button to the existing wishlist URL.
  3. **Donate laptops / drop-off** - short copy + email and link to the contact form.
- `#contact` section with the full "Send us a note" form lives here (moved out of the global footer).

## Open decision for the team (do not guess)

Valuation figures: the live site shows **$9,500 used / $27,000 retail** and **$12 unit cost**. The review notes a separate valuation chat put very-used around **$10,300-$17,200** (cash liquidation about $8k-$13k) and brand-new around **$59,700-$95,000**, and that the flyer flagged **$12** as an early rough figure. The code keeps the currently published figures in `src/data/inventory.js` only. The team must confirm which sheet to publish before the next deploy; change values in that one file and keep totals equal to the sum of card values.

## Verification

No test framework exists and none is added. Each task is checked with `npm run build` plus Playwright checks at 1440 and 390 px in light and dark mode: one h1 per page, no horizontal overflow, all images loaded, nav active state, dialog open/close/Esc/focus return, radio pills, reduced motion.
