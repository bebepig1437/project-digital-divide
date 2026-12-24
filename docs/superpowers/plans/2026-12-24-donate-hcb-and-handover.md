# Donate HCB Link and Handover Section Implementation Plan

**Goal:** Act on the first three follow-up ideas: make both forms work and test them, add the HCB giving link, and explain what happens to donated laptops after handover using only real existing facts.

**Architecture:** Set `donate.hcbUrl` in `src/config.js` (the Donate button already handles the external-link state). Add a small `section#handover` to `src/pages/Donate.jsx` from a local `handoverSteps` array and existing Tailwind tokens. Verify the live forms from a real browser on the deployed site.

**Tech Stack:** React 18.3, Vite 5.4, Tailwind CSS 3.4, Vercel serverless function with Resend.

**Spec:** `docs/superpowers/specs/2026-12-24-donate-hcb-and-handover.md`

## Global Constraints

- Work on `main`; commit and push to `main` only; no Freebuff co-author or attribution footer.
- Use only real published facts for the handover section. Do not invent data-wiping, sanitization, or paperwork claims.
- Keep design tokens, Inter, slate/teal palette, and existing page structure. No new dependency, route, or data.
- Keep the mailto fallback in code for a `null` `hcbUrl`; never expose environment keys.

## Review Focus

- **HCB button:** label "Chip in through HCB", href to `https://hcb.hackclub.com/donations/start/project-digital-divide`, opens a new tab with `rel="noopener noreferrer"`.
- **Handover section:** sits between the cards and the contact form, 4 steps, readable at 320/390/1440 px in light and dark, contrast passes AA, no horizontal overflow.
- **Forms:** both live submissions return 200 `{"ok":true}` and show success messages; do not claim inbox delivery that was not seen.
- **Print layout:** already live (`d411653`); no changes needed in this pass, but confirm it stays in the new bundle.

---

### Task 1: HCB giving link and handover section

**Files:**
- Modify: `src/config.js`
- Modify: `src/pages/Donate.jsx`

- [x] Set `donate.hcbUrl` to `'https://hcb.hackclub.com/donations/start/project-digital-divide'`; update the comment. Confirm the page returns 200 and its title is "Give to Project Digital Divide - HCB".
- [x] Add `handoverSteps` from existing facts (pickup and paperwork; bench check; clean install and testing; logged and handed off).
- [x] Render `section#handover` ("What happens to donated laptops") between the option cards and `#contact` using existing tokens; ordered list; responsive 2-column grid at `lg`.
- [x] Fix copy to "a student's desk" after first build.

### Task 2: Verify on screen

- [x] `npm run build`: exit 0, 1885 modules, CSS `/assets/index-DCEDince.css` 65.92 kB (65,922 bytes), JS `/assets/index-DsqmecVg.js` 536.74 kB (536,797 bytes), sitemap unchanged (9 URLs).
- [x] Local dev preview `/donate` at 1440x900 light and dark, 390x844 light and dark, 320x700 light: title `Donate | Project Digital Divide`, HCB button label/href/target/rel, 4 handover steps, no overflow (-15), no console errors; screenshots viewed at 1440 light/dark and 390 light.
- [x] Live browser check on `https://www.projectdigitaldivide.org/donate`: same button and handover content, no overflow, no console errors.

### Task 3: Test both forms on the live site

- [x] Non-sending probe: live `POST /api/submit` with an invalid payload returns 400 validation (not 500 "not configured"), so `RESEND_API_KEY` is set on Vercel; local probe returns 500 (no local key).
- [x] Contact form on `/donate#contact`: fill Name "Website form test", Email `projectdigitaldivide.org@gmail.com`, Reason "General inquiry", test message; submit. Result: `/api/submit` 200 `{"ok":true}`, success panel "Thanks for reaching out." shown.
- [x] Volunteer form on `/volunteer`: fill Name "Website form test", Email `projectdigitaldivide.org@gmail.com`, grade, school, availability, role "Website", test note; submit. Result: `/api/submit` 200 `{"ok":true}`, success panel "Thanks - we got it." shown.
- [x] No console errors on either live page. Inbox receipt was not checked; `TO_EMAIL` recipient and `FROM_EMAIL` sender remain configuration open items.

### Task 4: Deploy and document

- [x] Commit `0f54325` `feat(donate): link the HCB giving page and explain the laptop handover` (2 files, +58/-3), push to `main`.
- [x] Vercel Production deployment `8822040911` for `0f54325` created 2026-12-24 13:50:56 UTC, status `success`. Live assets `/assets/index-DCEDince.css` and `/assets/index-DsqmecVg.js` are md5-identical to the local build; live CSS still has the curriculum print layout.
- [x] Fix "student's desk" copy, rebuild, and deploy as the follow-up commit.
- [x] Update `HANDOFF.md`, chapters 1, 3, and 5, this spec, and the plan; update open items (HCB done, forms tested, add data-handling detail open item). Docs deployed separately.

## Execution notes

- Executed December 24, 2026.
- Original code commit `0f54325` (2 files, +58/-3), Production deploy `8822040911` (success, 13:50:56 UTC). The apostrophe copy fix adds a small follow-up commit and deploy; see `HANDOFF.md` for the current commit and deployment IDs.
- Live assets hash: CSS `index-DCEDince.css` 65,922 bytes, md5 `4f436f5be90c27ec736135926f4cef21`; JS `index-DsqmecVg.js` 536,797 bytes, md5 `ae8abcbafb2a898ff42aa3f29d5b50fb`.
- Live form tests succeeded at the API and UI level; inbox delivery and the configured recipient were not viewed.
- Not checked: local form success (no local key), real inbox, Resend sender domain, data-wiping process (not in repo).
