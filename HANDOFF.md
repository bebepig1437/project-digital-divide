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
| Default branch on GitHub | `main` (had `a364ec4` before this handoff was added) |
| Handoff docs | `HANDOFF.md` plus five chapters in `docs/handoff/`, committed to `main` through the GitHub API |
| Working branch (local) | `freebuff/1ee9c8d570a6b5ee50db09bd` |
| Redesign commit (local, not yet pushed) | `a2c1f0b` - `feat(site): redesign pages around the hardware ledger and photo log` |
| Parent of the redesign commit | the current `main` tip (rebased on `a364ec4`, then on the docs commits) |
| Size of the redesign | 44 files changed, +1958 / -995 |
| Working tree | clean |
| Redesign push status | NOT pushed yet |

### Why the redesign is not pushed yet

The repo moved from `bebepig1437/project-digital-divide` to the organization `projectdigitaldivide/website`. Two separate things broke:

1. The build chat's push tool still points at the old repo location and returns "GitHub repository or installation is unavailable." It still returned that error after the organization's OAuth app access was approved. This needs the Freebuff project's GitHub connection re-pointed at `projectdigitaldivide/website` (disconnect and reconnect GitHub for the project, with the Freebuff GitHub app installed on the `projectdigitaldivide` organization).
2. Writing through the GitHub API was first blocked by the organization's OAuth App access restrictions (HTTP 403). That is now fixed: API commits to `main` work, and the branch `freebuff/1ee9c8d570a6b5ee50db09bd` exists on the remote (currently pointing at `a364ec4`).

The redesign commit `a2c1f0b` includes the full December redesign and 10 new photos. It cannot go through the API because the photos are binary files, so it waits for the chat's push tool. Once the push works, one push updates the branch; open a pull request from `freebuff/1ee9c8d570a6b5ee50db09bd` into `main`.

## The one-paragraph summary

Project Digital Divide is a student-run laptop program in Pearland, Texas. The site is a React 18 + Vite 5 + Tailwind 3.4 single-page app deployed on Vercel. It has a Markdown newsletter, a Hardware page that documents 400 collected items and their low-end value ($9,500 used / $27,000 retail replacement), and contact and volunteer forms that email the team through a Resend-backed Vercel function. In December 2026 the site was rebuilt around a "bench log" design direction: warm paper canvas, deep slate ink, one teal accent from the logo, three typefaces (Bricolage Grotesque for display, Instrument Sans for body, IBM Plex Mono for data and captions), hairline rules instead of cards, and real photos from the project's pickups and build sessions with plain captions. Every title follows `<Page> | Project Digital Divide`, every page has its own description, and `src/lib/seo.js` + `src/components/Seo.jsx` are the single source for page metadata.

## Quick start

```bash
npm install
npm run dev       # Vite dev server, default http://localhost:5173
npm run build     # regenerates public/sitemap.xml, then builds to dist/
npm run preview
```

Forms need `RESEND_API_KEY` (see `.env.example`). Deploy target: Vercel (`vercel.json` rewrites every non-`/api` path to `index.html`; `api/submit.js` is the serverless form handler).

## Top open items

- Push the redesign commit and open a pull request once the Freebuff GitHub connection points at `projectdigitaldivide/website`.
- Replace remaining old-repo links with `projectdigitaldivide/website`: the Footer GitHub icon (`src/components/Footer.jsx`) and the `sameAs` list in the JSON-LD in `index.html`.
- Add the first-meeting video. The file is on a team member's Mac at `/Users/home/Documents/Project Digital Divide/media/9V0A8854.mov`; it is not in the repo or Google Drive yet. See chapter 4.
- Put a real token in the `google-site-verification` meta tag in `index.html` (currently a placeholder).
- Set `RESEND_API_KEY`, confirm `TO_EMAIL`, and verify the sending domain on Resend before launch mail.

The full list is in chapter 5.
