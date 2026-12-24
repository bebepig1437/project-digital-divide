# Curriculum print layout - decisions (December 24, 2026)

Goal: let a teacher print `/curriculum` as a clean paper handout with all eight weeks, each week's materials list, agenda, build steps, code blocks, tracks or missions, pitch frame, and instructor notes, plus the safety rules, eight-week overview, and Demo Day capstone. Use only the existing page content: no new copy, data, routes, fonts from the network, or dependencies.

## Decisions

- **Print CSS, not a second page.** The layout lives in `src/components/curriculum/curriculum.css` as an `@page` rule plus one `@media print` block scoped to `.curriculum-page`. `Layout.jsx` adds the `curriculum-page` class to its wrapper only when the path is `/curriculum`, so the navbar, footer, skip link, and `.grain` overlay are hidden in print for this route only. No print button or new label is added; teachers use the browser's Print command.
- **All eight weeks print.** The week panels use the `hidden` attribute on screen (one visible tab panel), so print overrides `.week-panel[hidden]` to `display: block !important`. The tab list, WeekExplorer intro paragraph, quick links, previous/next week nav, code Copy button, hero and capstone art, week and mission art, signal-path wire/nodes, and the closing "Bring this workshop to your school." section are hidden with `print:hidden`. Screen rules are untouched.
- **Page order and breaks.** Page 1: hero title, lead paragraph, four facts, and "Four rules before you plug in". Page 2: "Eight weeks at a glance" (three columns: number, idea, takeaway; the small "Core concept" / "Takeaway" labels hidden). `#weeks` starts a new page with its heading and Week 1; each later week panel starts a new page (`break-before: page`). The capstone section starts a new page. `@page { margin: 0.55in 0.6in 0.6in; }` leaves the paper size to the browser. Letter and A4 both come out at 20 pages.
- **Light paper in both themes.** Inside `.curriculum-page`, print redeclares the theme variables to light paper values (white background/surface, `--text #14191c`, `--text-muted #2a3237`, `--text-subtle #354045`, `--border #b8bbb7`, slate `#2d556e` for every brand accent) and sets `html:has(.curriculum-page)` and its `body` to white. These print-only hex values are the allowed exception to the "no hard-coded hex in components" rule, alongside `curriculum-art.css`.
- **Handout density.** Print heading sizes are 25 / 19 / 16 / 12.5 pt, `.curriculum-page main` uses `zoom: 0.86`, sections drop to zero padding with page breaks where set, and the week and capstone panels get tighter margins and gaps (10 / 7 / 6 pt instead of 32 / 24 / 16 px). Agenda items, steps, cards, the pitch frame, and code blocks use `break-inside: avoid` so blocks stay whole where they can.
- **Code blocks.** On screen code blocks are dark cards with light text; browsers usually omit backgrounds when printing, which would make light text vanish. In print each `.code-block` becomes dark `#14191c` text on white with a `0.75pt` hairline border, dark label, and no Copy button. Lines use a system monospace stack (`ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace`), 10 pt with 1.25 line height, `white-space: pre-wrap` and `overflow-wrap: anywhere`, so long lines wrap instead of clipping. No network font is loaded. Each block stays on one page (10 blocks, longest 49 lines, longest line 69 characters).
- **Scoped side effects.** The `@page` rule applies to any printed route because the CSS is bundled into one file, but only `/curriculum` has print styles. `:has()` and `zoom` need current browsers (Chrome/Edge, Safari 15.4+, Firefox 121+/126+); no fallback is added.
- **No data changes.** `src/data/curriculum.js`, facts, materials, agendas, steps, code, missions, pitch frame, and notes stay as they are.

## Files

- `src/components/Layout.jsx` - add `curriculum-page` to the wrapper class when `pathname === '/curriculum'`.
- `src/pages/Curriculum.jsx` - `print:hidden` on the hero art wrapper, quick links, `overviewWire` and `SignalNode`, `overviewLabel`, week-explorer intro paragraph, capstone figure, and closing section.
- `src/components/curriculum/WeekExplorer.jsx` - `week-explorer` class on the root; `print:hidden` on the tab list.
- `src/components/curriculum/WeekPanel.jsx` - `print:hidden` on the week art, mission art, previous/next nav, and `WeekDot`.
- `src/components/curriculum/CodeBlock.jsx` - `code-block` class on the figure; `print:hidden` on the Copy button.
- `src/components/curriculum/Agenda.jsx` - `agenda-bar` class on the minute bar.
- `src/components/curriculum/PitchFrame.jsx` - `pitch-frame` class on the root.
- `src/components/curriculum/curriculum.css` - `@page` margin and the `@media print` block.

## How it is checked

- Print preview: Chromium `page.pdf` (Playwright) in Letter and A4, light and dark screen theme, with browser headers/footers on and off; pages rendered with PyMuPDF and viewed.
- Content: every code line, material item, step, agenda item, mission, track, extra, and note from `src/data/curriculum.js` found in the PDF text.
- Screen: `/curriculum` at 1440x900 light and 390x844 dark; tabs, copy button, and layout unchanged; overflow and console clean.
