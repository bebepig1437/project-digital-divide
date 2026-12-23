# Chapter 4 - Photos, media, and the video

Part of [HANDOFF.md](../../HANDOFF.md). Section numbers match the full handoff outline.

## 9. Photos, media, and the video

### 9.1 Where the photos came from (and why not Instagram)

- **LinkedIn** (`https://www.linkedin.com/company/project-digital-divide/posts/`). The public company posts page loads without a login and held 12 real photos at 800 px wide (800x533; klein-pickup-3 is 800x531). The larger LinkedIn variants (`feedshare-shrink_1280` and similar) return 403, so 800 px is the largest copy available there. The downloaded originals were kept in `.freebuff/photos/li_01.jpg` ... `li_12.jpg` during the build session (gitignored, not in the repo).
- **Instagram** (`https://www.instagram.com/projectdigitaldivide/`). The profile page returns a login wall to logged-out requests and exposes no post photos, so photos cannot be pulled from it programmatically. If Instagram photos are wanted, export them by hand and add them through `src/data/photos.js`.

Decision on record: **use LinkedIn** for photos from the project's posts; it is public, holds full photos, and the post text gives true context for captions.

### 9.2 File list and where each photo is used

| File | What it shows | Source | Used in |
| --- | --- | --- | --- |
| `/news/klein-pickup-1.jpg` | Four people holding laptops outside the Klein ISD warehouse | LinkedIn li_01 | Klein post intro, Home photo roll, About strip, Hardware photo log |
| `/news/klein-pickup-2.jpg` | The team with the loaded car after the Klein ISD pickup | LinkedIn li_02 | Home hero, Klein post lead + body, Newsletter featured card, Home latest posts |
| `/news/klein-pickup-3.jpg` | Trunk packed with Lenovo 500e Gen 3 Chromebooks and chargers | LinkedIn li_03 | Klein post closing photo, Hardware photo log |
| `/photos/alvin-pickup-loading.jpg` | Three team members loading a box of Dell Latitude 3130s into a car | LinkedIn li_09 | Welcome post, Home photo roll (large tile), Hardware photo log |
| `/photos/alvin-pickup-trunk.jpg` | A box of Dell Latitude 3130s in the trunk | LinkedIn li_10 | Hardware photo log |
| `/photos/laptop-stacks.jpg` | Stacks of Dell Latitude 3130s on the floor, one open and booting | LinkedIn li_12 | Welcome post, Home photo roll |
| `/photos/michelle-holding-laptops.jpg` | Michelle holding two cleaned Dell Latitude 3130s | LinkedIn li_04 | Welcome post, Home photo roll, About strip |
| `/photos/michelle-laughing.jpg` | Michelle laughing beside an open laptop during a build session | LinkedIn li_07 | Home photo roll |
| `/photos/joshua-working-laptop.jpg` | Joshua working on a Dell laptop at a table | LinkedIn li_08 | Home photo roll |
| `/photos/joshua-coffee-break.jpg` | Joshua holding a mug on a break at the build table | LinkedIn li_05 | About strip |
| `/photos/joseph-with-stacks.jpg` | Joseph kneeling beside stacks of Dell Latitude 3130s | LinkedIn li_11 | Home photo roll |
| `/photos/asleep-on-laptops.jpg` | A team member resting their head on a stack of laptops at the table | LinkedIn li_06 | Home photo roll ("The end of a long build session.") |

Older assets already in the repo: `/bench-joshua.jpg` (Welcome lead photo and Home bench section), `/PDD2048light.jpg` and `/PDD2048dark.jpeg` (logo tiles in Navbar and Footer), `/logo.webp` (favicon and default OG image), `/partners/alvin-isd.png`, `/partners/klein-isd.png`, `/team/*` headshots and baby photos.

Galleries in `src/data/photos.js`:

- `homeGallery` (8): alvinLoading, kleinWarehouse, michelleLaptops, laptopStacks, joshuaWorking, michelleLaughing, josephStacks, asleepOnLaptops.
- `aboutGallery` (3): kleinWarehouse, michelleLaptops, joshuaCoffee.
- `hardwareGallery` (4): alvinLoading, alvinTrunk, kleinWarehouse, kleinTrunk.
- Post photos: Klein post has 3 (pickup-1, pickup-2, pickup-3); Welcome post has 4 (lead `/bench-joshua.jpg` plus alvin-pickup-loading, michelle-holding-laptops, laptop-stacks).

### 9.3 Photo rules

- Real photos only. Captions must be true to the frame: plain, sentence case, one or two short lines. Alt text describes the frame for someone who cannot see it; the caption adds context or date. Alt text and caption live in `src/data/photos.js` (gallery photos) or in the Markdown image line (post photos, where the quoted title becomes the caption).
- Treatment: `aspect-[3/2] w-full rounded-[4px] border border-line/15 object-cover` (the bench photo uses `aspect-[4/3]`; team photos `aspect-[4/5]`; contributor photos `aspect-[4/3]`).
- Below-the-fold images use `loading="lazy"`. The Home hero image has `width="800" height="533"`. Keep dimensions in sync if the aspect ratio changes.
- 800 px wide is fine for two-column grids and thumbnails but soft on wide 1440 px tiles. When the team supplies camera originals, replace files at the same paths (or add new paths and update `photos.js`) at about 1600 px wide, JPEG quality around 80, and keep the total photo payload reasonable (the 12 current files total about 676 KB together).
- Do not add stock photos, AI-generated images, or composites of the team.

### 9.4 First-meeting video (pending)

The team wants a video from the first meeting on the site. The only source given is a path on a team member's Mac: `/Users/home/Documents/Project Digital Divide/media/9V0A8854.mov`. It is not accessible from the cloud workspace and was not in the connected Google Drive on December 23, 2026 (Drive only had an unrelated "First Meeting - Hack Club" Google Slides deck). Nothing has been added yet.

To finish the job, get the file into the project first (upload it in the chat, put it in Google Drive, or copy it into `public/media/`). Then:

1. Inspect it with `ffprobe`: duration, resolution, codec, rotation, audio. iPhone `.mov` files are often HEVC or H.264 at 4K or portrait, sometimes with rotation metadata.
2. Convert to a web-friendly MP4: H.264 High profile, `yuv420p`, AAC 128k stereo, `-movflags +faststart`, 720p or 1080p, 30 fps; target roughly 15-20 MB or less for a short clip. Example: `ffmpeg -i input.mov -vf "scale=-2:1080:flags=lanczos" -c:v libx264 -crf 23 -preset slow -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart public/media/first-meeting.mp4`. If the source is portrait, keep it portrait and skip the forced scale. An optional WebM/VP9 source can be added for size.
3. Extract a poster frame as JPG (same aspect as the video, under about 150 KB): `ffmpeg -ss 00:00:02 -i public/media/first-meeting.mp4 -frames:v 1 -q:v 3 public/media/first-meeting-poster.jpg`.
4. Host the MP4 from `public/media/` (Vercel serves it; keep files out of git only if they are very large). Do not commit the raw `.mov`.
5. Embed it on the About page (below the photo strip, before the team section) or in the Welcome post body, inside a `<figure>`:

```jsx
<figure>
  <video
    controls
    playsInline
    preload="metadata"
    poster="/media/first-meeting-poster.jpg"
    className="aspect-video w-full rounded-[4px] border border-line/15"
  >
    <source src="/media/first-meeting.mp4" type="video/mp4" />
  </video>
  <figcaption className="mt-2 font-mono text-xs leading-relaxed text-muted">
    First meeting, 2026.
  </figcaption>
</figure>
```

   No autoplay, no loop, no muted autoplaying background video. If anyone speaks on camera, add a transcript or WebVTT captions.
6. Check the page in light and dark mode at 390 and 1440 px. The video element keeps its own controls and colors.
