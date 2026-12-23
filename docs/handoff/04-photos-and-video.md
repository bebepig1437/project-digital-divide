# Chapter 4 - Photos, media, and the video

Part of [HANDOFF.md](../../HANDOFF.md). Section numbers match the full handoff outline.

## 9. Photos, media, and the video

### 9.1 Where the photos came from (and why not Instagram)

- **LinkedIn** (`https://www.linkedin.com/company/project-digital-divide/posts/`). The public company posts page loads without a login and holds 3 posts with 13 real photos at 800 px wide (800x533; klein-pickup-3 is 800x531). The larger LinkedIn variants (`feedshare-shrink_1280` and similar) return 403, so 800 px is the largest copy available there. The build session pulled 12 of the photos into the site (`.freebuff/photos/li_01.jpg` ... `li_12.jpg`, gitignored). On December 23, 2026 the missing 13th photo (the last photo in the November 14 intro post) was added to the repo as `public/photos/alvin-pickup-hand-truck.jpg` and is now used in the Welcome post and the Hardware photo log. All 13 photos are in `public/` and shown in the album at `public/photos/README.md`, which also lists the team photos, logos, and the file and raw-link paths for each image.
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
| `/photos/alvin-pickup-hand-truck.jpg` | A hand truck loaded with stacks of Dell Latitude 3130s in a home entryway while a team member carries one to the front door | LinkedIn li_13 | Welcome post, Hardware photo log |

Older assets already in the repo: `/bench-joshua.jpg` (Welcome lead photo and Home bench section), `/PDD2048light.jpg` and `/PDD2048dark.jpeg` (logo tiles in Navbar and Footer), `/logo.webp` (favicon and default OG image), `/partners/alvin-isd.png`, `/partners/klein-isd.png`, `/team/*` headshots and baby photos.

Album: `public/photos/README.md` shows every photo in `public/` (the 13 LinkedIn photos, bench photo, video poster, team photos, and logos) with captions, file paths, and direct link patterns. GitHub renders it when you open `public/photos/`. Vite copies it into `dist/photos/README.md` with the rest of `public/`.

Galleries in `src/data/photos.js`:

- `homeGallery` (8): alvinLoading, kleinWarehouse, michelleLaptops, laptopStacks, joshuaWorking, michelleLaughing, josephStacks, asleepOnLaptops.
- `aboutGallery` (3): kleinWarehouse, michelleLaptops, joshuaCoffee.
- `hardwareGallery` (5): alvinLoading, alvinTrunk, kleinWarehouse, kleinTrunk, alvinHandTruck.
- Post photos: Klein post has 3 (pickup-1, pickup-2, pickup-3); Welcome post has 5 (lead `/bench-joshua.jpg` plus alvin-pickup-loading, alvin-pickup-hand-truck, michelle-holding-laptops, laptop-stacks).

### 9.3 Photo rules

- Real photos only. Captions must be true to the frame: plain, sentence case, one or two short lines. Alt text describes the frame for someone who cannot see it; the caption adds context or date. Alt text and caption live in `src/data/photos.js` (gallery photos) or in the Markdown image line (post photos, where the quoted title becomes the caption).
- Treatment: `aspect-[3/2] w-full rounded-[4px] border border-line/15 object-cover` (the bench photo uses `aspect-[4/3]`; team photos `aspect-[4/5]`; contributor photos `aspect-[4/3]`).
- Below-the-fold images use `loading="lazy"`. The Home hero image has `width="800" height="533"`. Keep dimensions in sync if the aspect ratio changes.
- 800 px wide is fine for two-column grids and thumbnails but soft on wide 1440 px tiles. When the team supplies camera originals, replace files at the same paths (or add new paths and update `photos.js`) at about 1600 px wide, JPEG quality around 80, and keep the total photo payload reasonable (the 13 current files total 993,598 bytes, about 1 MB, together).
- Do not add stock photos, AI-generated images, or composites of the team.

### 9.4 First-meeting video

Added December 23, 2026 (commit `7b51fc1`). The team supplied `9V0A8854.mov` through Google Drive (`https://drive.google.com/file/d/1NunffyMtYcmhtpG21fZNIViVBLaCHhEI/view`). The raw file is not in the repo; the working copy was kept at `.freebuff/media/9V0A8854.mov`.

- Source: 12,571,866 bytes, 32.2 s, 1280x720 landscape, 29.97 fps, H.264 High (yuvj420p, bt709), AAC stereo 48 kHz, no rotation.
- Web file: `/media/first-meeting.mp4` (`public/media/first-meeting.mp4`, 9,174,510 bytes). H.264 High, yuv420p (tv, bt709), 1280x720, 30 fps, AAC 128k stereo 48 kHz, `+faststart`. Made with ffmpeg 7.0.2:

  ```bash
  ffmpeg -i .freebuff/media/9V0A8854.mov \
    -map 0:v:0 -map 0:a:0 \
    -vf "scale=in_range=full:out_range=tv:in_color_matrix=bt709:out_color_matrix=bt709,format=yuv420p" \
    -c:v libx264 -profile:v high -preset slow -crf 23 -pix_fmt yuv420p \
    -color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -r 30 \
    -c:a aac -b:a 128k -ac 2 -ar 48000 -movflags +faststart -map_metadata -1 \
    public/media/first-meeting.mp4
  ```

- Poster: `/media/first-meeting-poster.jpg` (`public/media/first-meeting-poster.jpg`, 46 KB, 1280x720, same 16:9 aspect). Frame at 3.6 s, where Michelle is smiling at the camera; the 2 s frame is softer. Command: `ffmpeg -ss 00:00:03.6 -i public/media/first-meeting.mp4 -frames:v 1 -q:v 3 public/media/first-meeting-poster.jpg`.
- Embed: `src/pages/About.jsx`, in a `<figure>` between the photo strip and the team section (`TeamHorizonExpander`), inside its own `container-content` section:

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

  No autoplay, no loop, no muted autoplaying background video.
- Captions: none. The audio track is continuous music with a steady beat (no speech-like gaps in the spectrogram), so no one speaks on camera. Nobody in the build workspace listened to the audio; add a transcript or WebVTT captions if someone does speak.
- Checks: ffmpeg decode exits 0; `moov` comes before `mdat`; on `/about` at 1440 and 390 px in light and dark mode the player shows the poster, `readyState` 4, `videoWidth` 1280, the caption "First meeting, 2026.", and sits just above "Three leads, one bench." No horizontal overflow at 390 px.
- Live deploy check (December 23, 2026, after the Vercel production deploy): `/media/first-meeting.mp4` on `https://www.projectdigitaldivide.org` returns 200 with `content-type: video/mp4` and 9,174,510 bytes; `/media/first-meeting-poster.jpg` returns 200 with `content-type: image/jpeg`.
