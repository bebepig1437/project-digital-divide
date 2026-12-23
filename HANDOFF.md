# Project Digital Divide - Website Handoff

Last updated: December 23, 2026

- Repo: https://github.com/projectdigitaldivide/website (owner: `projectdigitaldivide` organization)
- Live site: https://projectdigitaldivide.org (canonical host in metadata: https://www.projectdigitaldivide.org)
- Team: Michelle Truong, Joseph Hu, Joshua de Leon - Pearland, Texas
- Contact: projectdigitaldivide.org@gmail.com

This is the handoff for the website. Read it before changing anything. It covers what the site is, the state of the code, the design direction and design system, how to edit content and SEO, where the photos came from, what was done in the December 2026 redesign, what was checked, and what is still open.

## Chapters

1. [Project facts, stack, routes, and pages](docs/handoff/01-project-and-pages.md)
2. [Design direction ("The bench log") and design system](docs/handoff/02-design-and-system.md)
3. [Editing content and data, and SEO](docs/handoff/03-data-and-seo.md)
4. [Photos, media, and the first-meeting video](docs/handoff/04-photos-and-video.md)
5. [Work history, checks, open items, conventions, file map](docs/handoff/05-history-checks-open-items.md)

## State at a glance (December 23, 2026)

| Item | Value |
| --- | --- |
| Default branch on GitHub | `main` - holds the December redesign, the SEO fixes, the first-meeting video, and these docs (PR #2 merged) |
| Pull request | PR #2, https://github.com/projectdigitaldivide/website/pull/2 - branch `freebuff/1ee9c8d570a6b5ee50db09bd` into `main` |
| Commits on the PR branch | `255e237` redesign, `7c00f88` repo links, `a9c7065` nonprofit status, `7b51fc1` first-meeting video, plus this docs update |
| Size of the redesign | 44 files changed, +1958 / -995 |
| Working tree | clean |

### Where things stand

The repo moved from `bebepig1437/project-digital-divide` to the organization `projectdigitaldivide/website`. Pushing to the branch and opening pull requests work now. PR #2 collects the redesign and the follow-up fixes and was merged into `main` on December 23, 2026.

The first-meeting video arrived through Google Drive and is on the About page (chapter 4, section 9.4). The raw `.mov` is not in the repo. Chapter 5 lists what is still open.

## The one-paragraph summary

Project Digital Divide is a student-run laptop program in Pearland, Texas. The site is a React 18 + Vite 5 + Tailwind 3.4 single-page app deployed on Vercel. It has a Markdown newsletter, a Hardware page that documents 400 collected items and their low-end value ($9,500 used / $27,000 retail replacement), and contact and volunteer forms that email the team through a Resend-backed Vercel function. In December 2026 the site was rebuilt around a "bench log" design direction: warm paper canvas, deep slate ink, one teal accent from the logo, three typefaces (Bricolage Grotesque for display, Instrument Sans for body, IBM Plex Mono for data and captions), hairline rules instead of cards, and real photos from the project's pickups and build sessions with plain captions. The About page also carries a 32-second first-meeting video between the photo strip and the team section. Every title follows `<Page> | Project Digital Divide`, every page has its own description, and `src/lib/seo.js` + `src/components/Seo.jsx` are the single source for page metadata.

## Quick start

```bash
npm install
npm run dev       # Vite dev server, default http://localhost:5173
npm run build     # regenerates public/sitemap.xml, then builds to dist/
npm run preview
```

Forms need `RESEND_API_KEY` (see `.env.example`). Deploy target: Vercel (`vercel.json` rewrites every non-`/api` path to `index.html`; `api/submit.js` is the serverless form handler).

## Top open items

- Put a real token in the `google-site-verification` meta tag in `index.html` (currently a placeholder).
- Set `RESEND_API_KEY`, confirm `TO_EMAIL`, and verify the sending domain on Resend before launch mail.
- Replace the 800 px LinkedIn photos with camera originals when the team has them (chapter 5).
- Clean up dead code and old screenshots listed in chapter 5.

The full list is in chapter 5.
