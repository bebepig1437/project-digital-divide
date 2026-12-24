# Donate: HCB giving link and laptop handover section (December 24, 2026)

Goal: act on the first three follow-up ideas from the December 24 ranking, using only real, already published facts where new copy is needed.

## 1. HCB giving link

- The team supplied the giving page on December 24, 2026: `https://hcb.hackclub.com/donations/start/project-digital-divide` (page title "Give to Project Digital Divide - HCB", HTTP 200).
- Set `donate.hcbUrl` in `src/config.js` to that URL. `Donate.jsx` already switches the "Chip in for parts" primary button to "Chip in through HCB" with `target="_blank" rel="noopener noreferrer"` when `hcbUrl` is truthy, so no button markup changes were needed. The mailto fallback stays in code for an empty value.

## 2. What happens to donated laptops

- District IT staff and donors ask what happens to the hardware after handover. The repo contains real published details in `src/content/posts/welcome.md`, `src/content/posts/klein-isd-pickup.md`, `src/components/WhatWeDo.jsx`, `src/components/About.jsx`, and `src/data/inventory.js` (`bench`). Use only those.
- Place the answer as a new section on `/donate` between the three option cards and `#contact` (`section#handover`, heading "What happens to donated laptops", one-line intro "Donated laptops follow the same path from pickup to a student's desk."). A district IT director arrives on `/donate` through the third card, so the answer sits on the same page.
- Four steps, all built from existing facts:
  1. **Pickup and paperwork** - meet staff, sign transfer paperwork, load the devices (Klein post).
  2. **Bench check** - clean each laptop, peel off old stickers, check screen/keyboard/ports; about one in five needs a minor part swapped, the rest need software (Klein post, welcome post, `bench.note`).
  3. **Clean install and testing** - clean install and basic tools; test Lubuntu, Linux Mint Xfce, ChromeOS, Raspberry Pi, and mini Windows 11; check cold boot time, memory with eight open tabs, Wi-Fi, trackpad, and audio (Klein post, `bench`).
  4. **Logged and handed off** - serial number, hardware status, assignment; the log tracks each device from intake to a student's desk and what parts and bench time a batch costs; placement through Build It, Keep It workshops, counselor referrals, or community lending libraries (Klein post, `WhatWeDo`, welcome post).
- **Do not add a drive-wiping or data-sanitization step.** The repo has no published detail on who wipes or reimages district drives, or exactly what the transfer paperwork covers. That detail needs team confirmation; it is listed as an open item instead of guessed.
- Design: existing design tokens and type only (no new colors, icons, cards, or dependencies). White canvas section with a top hairline and bottom hairline from `#contact`; 2-column grid at `lg` (`0.8fr 1.2fr`, gap 4rem) with heading and intro on the left and a bordered ordered list on the right; numbers in `brand-slate` light / `brand-teal` dark (`text-sm font-extrabold tabular-nums`, `aria-hidden`), step titles `text-lg font-extrabold text-heading`, body `text-[15px] text-muted`. Contrast on canvas: light body `#66727A` on `#FAFAF8` 4.74:1, dark `#7C9099` on `#0E1A1F` 5.36:1. Stacks to one column below `lg`. Screen only; no print-specific rules needed.
- Fit the `design-taste-frontend` / `redesign-skill` rules that serve the brief: one clear subject, real words, no pill badges or decorative marks, numbers carry the sequence, no new generic card trio; keep the existing brand identity (slate + teal, Inter).

## 3. Forms

- Production probe on December 24: `POST https://www.projectdigitaldivide.org/api/submit` with an invalid payload returned HTTP 400 `{"error":"Please provide your name and a valid email."}`. Because `api/submit.js` returns 500 "Email service is not configured." before validation when `RESEND_API_KEY` is missing, this shows the key is set on Vercel.
- Local dev probe returned 500 "Email service is not configured." (no `.env` key locally, expected).
- Live browser test after deploy: submit the contact form on `/donate#contact` and the volunteer form on `/volunteer` with test details (name "Website form test", email `projectdigitaldivide.org@gmail.com`, "no reply needed" note). Both should return HTTP 200 `{"ok":true}` and show the success states. Inbox delivery and the configured `TO_EMAIL` recipient cannot be checked from the workspace.
- No form code changes were needed. Local `.env`, `TO_EMAIL` confirmation, and Resend domain/sender verification stay open items.

## Files

- `src/config.js` - set `donate.hcbUrl` to the HCB giving page; update the comment.
- `src/pages/Donate.jsx` - add `handoverSteps`, render `section#handover` between the option cards and `#contact`.
- Docs: `HANDOFF.md`, chapters 1, 3, and 5, this spec, and the plan.
