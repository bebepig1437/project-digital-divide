# Workshop polish follow-up - review decisions (December 23, 2026)

Source: the original December 23 design review of the live site (re-sent at 21:54 UTC), the user's
16:38 UTC review ("90% neutral, 10% color"), and the follow-up question about inspiration from
Hack Club and interactivity.

This spec covers only what is still open. The December 23 review was already implemented in full
(`240fc24`, `586e947` and later commits); the handoff is the record. This follow-up keeps the
neutral palette that replaced the first build's mint-teal skin.

## Status of the original review (do not rebuild)

Shipped and on `main`:

- **Home** is five sections: hero with `BirdPets`, open stat row (400 / 200 / 2 / $12), What We Do
  plus three routes, latest two posts with distinct covers, and the navy action footer. "The
  ledger", the photo roll, and the contact form are gone from Home.
- **About** has the 3-column leader cards, the native `<dialog class="leader-dialog">` glass drawer
  with the "Show baby photo" toggle, the shortened Michelle bio, the two-column video feature with
  poster and play overlay, 1:1 contributor photos, and one Heather Brown quote.
- **Numbers** replaced Hardware (`/hardware` redirects). It has the four-stat summary, three photo
  inventory cards, OS bench notes, "Where it came from" with the hand truck photo, and the
  "How we estimated these values" `<details>`. The charger code note is gone.
- **Volunteer** has the bench photo, the four role radio options, no "About you" / "Your help"
  legends, and the "Count me in" button.
- **Donate** is a route with three option cards and the `#contact` form; the contact form is gone
  from the footer.
- **Photo frames** use the neutral `.photo-frame` (white mat, 1px hairline, soft neutral shadow,
  caption inside), with the 1 degree tilt on the About gallery.

Superseded by the user's 16:38 neutral review (do not bring back):

- The review's cool teal palette (`#F7FBFA` canvas, `#EBF5F4` wash, teal headings, `#278693`
  buttons), thick colored frame borders, hard offset teal shadows, boxed stat cards, pill buttons
  and nav pills, accent dashes or bars above headings, and hero wash bands. Those read as
  clinical. The handoff "do not break" list is binding: light canvas `#FAF9F6`, dark canvas
  `#0E1B1F`, charcoal/near-white headings, hairline `#E4E4E7` / `#263940` borders, navy `#2D556E`
  primary buttons in light, `#4DB7A9` accents only as small hits plus the Home action block and
  footer.

Still blocked on team input (not code tasks):

- HCB giving URL (`src/config.js` `donate.hcbUrl: null`, mailto fallback today).
- Valuation sheet decision (`$9,500` used / `$27,000` retail / `$12` unit cost stay as published).
- Three clean desk photos for Numbers (the chargers flat-lay does not exist yet).
- Resend env + end-to-end form send; Search Console indexing request; live-site browser pass.

## Hack Club and interactivity: what was used, what we take

- **Hack Club website / design system** (`design.hackclub.com`): the earlier pass did not use it.
  The only Hack Club connection in the repo is HCB as fiscal sponsor. Its public system is a
  red-led multi-color palette (`#ec3750` plus orange, yellow, green, cyan, blue, purple), pill
  radii, polaroid and sticker components, wave and grid-paper motifs, Phantom Sans and
  Zarathustra fonts, and playful easing. Most of that conflicts with the neutral review (no
  multi-color washes, no pills, no new fonts). What fits and is borrowed: the polaroid idea
  (already `.photo-frame`), the captioned photo viewer below, and restrained playful motion.
- **Interactivity** (click-to-expand image interactions, as in Interactivity Studio's hotspot
  images): not used before. We add plain click-to-enlarge with Previous / Next and keyboard
  stepping on the About gallery. No invented hotspots or part callouts on hardware photos.

## What this follow-up adds

1. **About gallery photo viewer.** Each of the three framed gallery photos gets a button on the
   image (expand chip, `cursor-zoom-in`, `aria-haspopup="dialog"`) that opens one native
   `<dialog class="leader-dialog">` with the photo, its caption, a `1 / 3` counter, and Previous /
   Next buttons. Arrow keys step while open; Esc, the close button, and backdrop click close;
   focus returns to the exact gallery button that opened it. Reduced motion, reduced
   transparency, and high contrast inherit the existing `.leader-dialog` rules. No new facts and
   no new routes.
2. **Chargers bench drawing.** The USB-C chargers card on `/numbers` replaces the dashed
   `PhotoPlaceholder` with a neutral line drawing (`ChargerArt`, 4:3) of the Dell 65W and Lenovo
   45W bricks and coiled cables. It is labeled as a drawing in the caption, the card's `photo`
   stays `null`, and supplying a real `photo` path still renders the photo instead. The section
   lead says "a real photo where we have one and a drawing where the photo is still to come."
3. **Leader dialog anchored origin.** The leader `<dialog>` grows from the card that was clicked
   (`transform-origin` set from the card center relative to the dialog), and the card gets a
   small press state (`group-active:scale-[0.99]`). This is the Apple-design spatial-consistency
   and press-feedback rule; it changes no layout.

## Verification

No test framework exists and none is added. Each task is checked with `npm run build` plus
Playwright on the local dev server at 1440 and 390 px in light and dark mode: viewer open/step/
wrap/close, focus return, no horizontal overflow, no console errors; drawing presence, caption,
and stroke color; dialog origin values and reduced-motion behavior.
