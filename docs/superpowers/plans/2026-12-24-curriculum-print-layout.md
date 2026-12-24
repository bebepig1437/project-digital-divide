# Curriculum Print Layout Implementation Plan

**Goal:** Add a print layout for `/curriculum` so a teacher can print the eight weeks, materials lists, and code blocks cleanly, using only the existing page content.

**Architecture:** A print-only CSS block scoped to a `curriculum-page` wrapper class that `Layout.jsx` adds on `/curriculum`, plus small `print:hidden` hooks and class names on the existing components. No new dependencies, routes, data, or copy. Screen styles stay as they are.

**Tech Stack:** React 18.3, Vite 5.4, Tailwind CSS 3.4 (core `print:` variant), CSS `@page` and `@media print`.

**Spec:** `docs/superpowers/specs/2026-12-24-curriculum-print-layout.md`

## Global Constraints

- Work on `main`; commit and push to `main` only; no Freebuff co-author or attribution footer.
- Use only existing content: do not edit `src/data/curriculum.js` or add new curriculum copy.
- Keep the screen experience unchanged: tabs, deep links, copyable code blocks, light and dark themes.
- Screen-only controls and chrome (navbar, footer, grain, skip link, quick links, tabs, copy button, previous/next nav, closing CTA) must not print.
- Print must be readable in both themes and with browser background graphics off: dark text on white, code blocks never clipped, no light-on-white text.

## Review Focus

- **All eight weeks print**, not only the selected tab panel.
- **Materials lists and code blocks:** materials chips, notes, and agenda print intact; code lines wrap instead of clipping; Copy button is gone.
- **Page breaks:** cover (title, facts, safety) on page 1, overview on page 2, each week starts a new page, capstone on its own page.
- **Dark mode:** printing from the dark theme still yields light paper with dark text.
- **No regressions:** 1440 and 390 px screen views, tab clicks, and build output stay unchanged.

---

### Task 1: Add print hooks in the existing components

**Files:**
- Modify: `src/components/Layout.jsx`
- Modify: `src/pages/Curriculum.jsx`
- Modify: `src/components/curriculum/WeekExplorer.jsx`
- Modify: `src/components/curriculum/WeekPanel.jsx`
- Modify: `src/components/curriculum/CodeBlock.jsx`
- Modify: `src/components/curriculum/Agenda.jsx`
- Modify: `src/components/curriculum/PitchFrame.jsx`

- [x] Add the `curriculum-page` class to the `Layout` wrapper when `pathname === '/curriculum'` so print rules can hide the header, footer, skip link, and grain for that route only.
- [x] Add `print:hidden` to the hero art wrapper, quick links, signal-path wire and nodes, `overviewLabel`, week-explorer intro paragraph, capstone figure, and closing section in `Curriculum.jsx`.
- [x] Add the `week-explorer` class and `print:hidden` on the tab list in `WeekExplorer.jsx`.
- [x] Add `print:hidden` to the week art, mission art, previous/next nav, and `WeekDot` in `WeekPanel.jsx`.
- [x] Add the `code-block` class to the `CodeBlock` figure and `print:hidden` to the Copy button.
- [x] Add `agenda-bar` to the `Agenda` minute bar and `pitch-frame` to the `PitchFrame` root.

### Task 2: Print layout CSS

**File:**
- Modify: `src/components/curriculum/curriculum.css`

- [x] Add `@page { margin: 0.55in 0.6in 0.6in; }` and a `@media print` block scoped to `.curriculum-page`.
- [x] Force white paper and light theme variables inside `.curriculum-page`; set `html:has(.curriculum-page)` and `body` to white.
- [x] Hide chrome and decorative art; zero section padding; set heading sizes (25 / 19 / 16 / 12.5 pt), `main { zoom: 0.86 }`, and tighter panel spacing.
- [x] Print all week panels (`.week-panel[hidden] { display: block !important }`), start `#overview`, `#weeks`, each later week, and `#capstone` on a new page.
- [x] Reformat the overview rows as three columns (number, idea, takeaway) and keep rows from splitting.
- [x] Stack the capstone in one column; keep the pitch frame.
- [x] Print code blocks as dark text on white, hairline border, system monospace 10 pt / 1.25 line height, wrapped lines, `break-inside: avoid`.

### Task 3: Verify, deploy, and document

- [x] Generate print previews with Chromium `page.pdf` (Letter and A4; light and dark screen theme; browser headers/footers on and off) and view rendered pages. Iterated from 29 pages to 20 pages (Letter and A4).
- [x] Check PDF text against every code line and every material, step, agenda item, mission, track, extra, and note in `src/data/curriculum.js`: 0 missing (215 code lines, 10 code blocks).
- [x] Screen check at 1440x900 light and 390x844 dark: 8 tabs, 1 visible panel, tab click to Week 3 sets `#week-3`, Copy button still present, no overflow, no console errors; `/` and `/about` unchanged.
- [x] `npm run build`: exit 0; 1885 modules; CSS `/assets/index-BXLnrAJa.css` 65.80 kB (65,803 bytes), JS `/assets/index-CKiHAIkZ.js` 534.71 kB (534,768 bytes); sitemap unchanged (9 URLs).
- [x] Commit `d411653` `feat(curriculum): add a print layout for the workshop handout`, push to `main` (rebased onto `4cd8f55` first), and update the handoff docs.

```bash
git add src/components/Layout.jsx src/pages/Curriculum.jsx src/components/curriculum/curriculum.css src/components/curriculum/WeekExplorer.jsx src/components/curriculum/WeekPanel.jsx src/components/curriculum/CodeBlock.jsx src/components/curriculum/Agenda.jsx src/components/curriculum/PitchFrame.jsx
git commit -m "feat(curriculum): add a print layout for the workshop handout"
```

## Execution notes

- Executed natively on December 24, 2026 in one session.
- Code commit `d411653` `feat(curriculum): add a print layout for the workshop handout` (8 files, +366/-19), rebased onto `4cd8f55` `docs(handoff): record local branch cleanup` before pushing to `main`.
- Vercel Production deployment `8821497790` for `d411653` created 2026-12-24 13:22:56 UTC, status `success`; live assets `index-BXLnrAJa.css` (65,803 bytes) and `index-CKiHAIkZ.js` (534,768 bytes) are byte-identical (md5) to a local build of `d411653`; live CSS contains `curriculum-page` (92 matches), `zoom:.86`, `white-space:pre-wrap`, and `@page{margin:.55in .6in .6in}`; `/curriculum` returns 200 and `/sitemap.xml` returns 200 (1,424 bytes, 9 URLs).
- Print previews: 20 pages in Letter and A4. Page 1 title + facts + safety, page 2 overview, pages 3-19 weeks 1-8, page 20 capstone. Rendered PNGs and the final PDFs are in `.freebuff/audit/` (`curriculum-print-letter.pdf`, `curriculum-print-letter-dark.pdf`, `print-v6-p*.png`, `print-v6-dark-p*.png`, `curriculum-screen-1440-light.png`, `curriculum-screen-390-dark.png`).
- Not checked: Firefox and Safari print output, a physical printer, and the live domain in a browser.
- Docs: `HANDOFF.md`, chapters 1, 2, and 5, and this plan and spec updated. Production deploy recorded separately on `main`.
