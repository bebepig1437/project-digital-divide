# Chapter 4 - Photos, media, and the video

Part of [HANDOFF.md](../../HANDOFF.md). Section numbers match the full handoff outline.

## 9. Photos, media, and the video

### 9.1 Where the photos came from (and why not Instagram)

- **LinkedIn** (`https://www.linkedin.com/company/project-digital-divide/posts/`). The public company posts page loads without a login and holds 3 posts with 13 real photos at 800 px wide (800x533; klein-pickup-3 is 800x531). The larger LinkedIn variants (`feedshare-shrink_1280` and similar) return 403, so 800 px is the largest copy available there. The build session pulled 12 of the photos into the site (`.freebuff/photos/li_01.jpg` ... `li_12.jpg`, gitignored). On December 23, 2026 the missing 13th photo (the last photo in the November 14 intro post) was added to the repo as `public/photos/alvin-pickup-hand-truck.jpg`. All 13 photos are in `public/` and shown in the album at `public/photos/README.md`, which also lists the team photos, logos, and the file and raw-link paths for each image.
- **Higher-resolution trunk photo (open).** The Home hero uses `/news/klein-pickup-3.jpg` (800x531). No larger copy exists in the repo, Google Drive, Google Docs, Gmail, GitHub issues, or PRs. On December 25, 2026, Michelle emailed the team account (`projectdigitaldivide.org@gmail.com`) with Joseph in Cc (`josephbhu2010@gmail.com`), subject "Original trunk photo from the Klein ISD pickup?" (Gmail thread `1a2aaef46294db4a`), asking for the camera original or a larger copy. No reply as of December 25, 2026. Swap it in at the same crop when it arrives.
- **Instagram** (`https://www.instagram.com/projectdigitaldivide/`). The profile page returns a login wall to logged-out requests and exposes no post photos, so photos cannot be pulled from it programmatically. If Instagram photos are wanted, export them by hand and add them through `src/data/photos.js`.
- **Team photos and crops.** The repo's own team photos (`public/team/*`) supply the About portraits and contributor photos. Three new JPEG crops were made with `ffmpeg` in the design review pass from existing real photos; originals were kept untouched:
  - `public/photos/chargers.jpg` (800x600, 4:3) - cropped from the charger box in `public/news/klein-pickup-3.jpg`: `-vf "crop=310:232:400:55,scale=800:600"`. This is the Numbers charger photo until the team shoots a dedicated photo.
  - `public/team/evelyn-headshot.jpg` (800x1000, 4:5; 70,913 bytes) - tighter head-and-shoulders crop of `public/team/evelyn.jpg` (800x800): `-vf "crop=460:575:155:60,scale=800:1000:flags=lanczos"`, `-q:v 3`. The first design-review crop (`crop=560:700:130:30`) was still too wide compared with the other leads; the second polish pass tightened it.
  - `public/team/rico-straight.jpg` (800x1000, 4:5) - straightened copy of `public/team/rico.webp` (504x504): scale to 1200x1200, rotate -4 degrees, crop 900x1125 centered, scale 800x1000, `-q:v 3`.

Decision on record: **use LinkedIn** for photos from the project's posts; it is public, holds full photos, and the post text gives true context for the photos.

### 9.2 File list and where each photo is used

| File | What it shows | Source | Used in (after the December 24 design review and December 25 hero pass) |
| --- | --- | --- | --- |
| `/news/klein-pickup-1.jpg` | The team outside the Klein ISD warehouse with the new Chromebooks (four people holding laptops) | LinkedIn li_01 | Klein post cover (`image` frontmatter) + body photo; newsletter featured cover and earlier-post thumbnail; alt in frontmatter and body is "The team outside the Klein ISD warehouse with the new Chromebooks." |
| `/news/klein-pickup-2.jpg` | The team with the loaded car / open trunk after the Klein ISD pickup | LinkedIn li_02 | Klein post body only (no longer the Home hero) |
| `/news/klein-pickup-3.jpg` | Trunk packed with Lenovo 500e Gen 3 Chromebooks and chargers | LinkedIn li_03 | Home hero (full-bleed desktop 85svh bottom-anchored cover crop with white text; 3:2 above the text below `lg`; no caption; inline blurred placeholder + Home-only preload) + Numbers Lenovo card + Klein post body; also the source of the `chargers.jpg` crop |
| `/photos/alvin-pickup-loading.jpg` | Three team members loading a box of Dell Latitude 3130s into a car | LinkedIn li_09 | Story post lead photo (full-width, no frame; story posts do not use `coverInBody`) |
| `/photos/alvin-pickup-trunk.jpg` | A box of Dell Latitude 3130s in the trunk | LinkedIn li_10 | Donate page (full-width 2:1 photo under the Money / Supplies / Laptops rows, no caption) + story extras grid |
| `/photos/alvin-pickup-hand-truck.jpg` | Hand truck loaded with stacks of Dell Latitude 3130s in a home entryway while a team member carries one to the front door | LinkedIn li_13 | Numbers "Where it came from" (4:3, no caption) + story "The pickup" section |
| `/photos/laptop-stacks.jpg` | Stacks of Dell Latitude 3130s on the floor, one open and booting | LinkedIn li_12 | Curriculum hero photo (4:3, no caption, print-hidden) + Numbers Dell card + story "Testing on 4 GB of RAM" section |
| `/photos/michelle-holding-laptops.jpg` | Michelle holding two cleaned Dell Latitude 3130s | LinkedIn li_04 | Story "Testing on 4 GB of RAM" section (About no longer uses a gallery strip) |
| `/photos/michelle-laughing.jpg` | Michelle laughing beside an open laptop during a build session | LinkedIn li_07 | Volunteer page (4:3 photo beside "Where you can help") + Curriculum capstone photo (4:3, no caption, print-hidden) + story extras grid |
| `/photos/joshua-working-laptop.jpg` | Joshua working on a Dell laptop at a table | LinkedIn li_08 | Home "How a laptop gets to a student" (WhatWeDo 4:3 photo, no caption) + story "What's next" section |
| `/photos/joshua-coffee-break.jpg` | Joshua holding a mug on a break at the build table | LinkedIn li_05 | Story extras grid only (not in `src/data/photos.js`; the file stays in `public/photos/` for the post) |
| `/photos/joseph-with-stacks.jpg` | Joseph kneeling beside stacks of Dell Latitude 3130s | LinkedIn li_11 | Story extras grid only |
| `/photos/asleep-on-laptops.jpg` | A team member resting their head on a stack of laptops at the table | LinkedIn li_06 | Story extras grid only |
| `/photos/chargers.jpg` | Box of Lenovo 45W USB-C chargers and cables in the car trunk (crop) | Crop of `klein-pickup-3.jpg` | Numbers USB-C chargers card (800x600, 4:3) |
| `/bench-joshua.jpg` | Joshua at the bench with three laptops running different systems | Repo asset | Not used on the site now (the Welcome post was removed) |

Team and contributor photos: `/team/michelle.jpg`, `/team/joseph.jpg`, `/team/josh.jpg` (About leads, 4:5 crops via `object-cover`), `/team/evelyn-headshot.jpg` and `/team/rico-straight.jpg` (About wider circle, 4:5), plus originals `/team/evelyn.jpg`, `/team/rico.webp`, and the unused baby photos `/team/babyjoseph.jpg`, `/team/babyjoshua.jpg`, `/team/babymichelle.jpg`. The old bio-dialog baby-photo toggle was removed in the design review pass; the baby photos stay in `public/team/` but are not referenced by code.

Other assets: `/PDD2048light.jpg` and `/PDD2048dark.jpeg` (logo tiles cropped by `BrandMark` with `scale-[1.38]` in Navbar and Footer so the bird itself reads about 30-33px), `/logo.webp` (favicon and default OG image), `/partners/alvin-isd.png`, `/partners/klein-isd.png` (Numbers batch blocks and About partner blocks; both use the `.logo-mark` class, which adds a small white plate in dark mode so the dark-navy Klein ISD mark stays readable), `/media/first-meeting-poster.jpg` (video poster).

Curriculum art: `/curriculum` now uses two real photos (`/photos/laptop-stacks.jpg` in the hero, `/photos/michelle-laughing.jpg` in the capstone) instead of the old hero and week illustrations. The only remaining inline SVG art is `SafetyIcon` (four safety-rule icons) and `MissionArt` (Week 7 mission icons) in `src/components/curriculum/CurriculumArt.jsx`, styled by `src/components/curriculum/curriculum-art.css` with token classes (`.ca-fill-accent` / `.ca-stroke-accent` via `var(--focus)`, soft `--border` lines, white gloss, and small fixed LED/resistor colors). `HeroBenchArt` and `WeekArt` were removed from `CurriculumArt.jsx`; the unused `.ca-glow` motion rule was later removed from `curriculum-art.css` in the cleanup pass, while `.ca-target` and `.ca-wave` stay for `SafetyIcon` and `MissionArt`. The signal-path dot and wire are CSS in `curriculum.css` (`.curriculum-wire`).

Album: `public/photos/README.md` shows every photo in `public/` (the 13 LinkedIn photos, bench photo, video poster, team photos, and logos) with descriptions, file paths, and direct link patterns. The story pass updated it to say photos show no visible captions, that the photos from the two November 14 LinkedIn posts are combined in the story post, and that `alvin-pickup-loading.jpg` is the story lead photo and `bench-joshua.jpg` is not used now. GitHub renders it when you open `public/photos/`. Vite copies it into `dist/photos/README.md` with the rest of `public/`.

Data in `src/data/photos.js`:

- `photos`: record map with `src` and `alt` only for 12 entries (keys: kleinWarehouse, kleinCar, kleinTrunk, alvinLoading, alvinTrunk, alvinHandTruck, laptopStacks, michelleLaptops, michelleLaughing, joshuaWorking, josephStacks, asleepOnLaptops). There is no `caption` field. `kleinWarehouse.alt` is "The team outside the Klein ISD warehouse with the new Chromebooks."
- `aboutGallery` and `joshuaCoffee` were removed in the design review pass (About has no gallery strip; the coffee-break file is only used by the Alvin ISD story post extras grid).
- `homeGallery` and `hardwareGallery` were removed earlier with the Home photo roll and the Hardware photo log. Numbers uses per-card photos from `inventoryCards` in `inventory.js`, plus `photos.alvinHandTruck` in "Where it came from" (`Numbers.jsx` imports the `photos` map). `HomeHero` imports `photos.kleinTrunk` (Home renders `HomeHero`); Curriculum imports `photos.laptopStacks` and `photos.michelleLaughing`; WhatWeDo, Donate, and Volunteer use direct root-relative paths.
- Post photos: Klein post has 3 (pickup-1, pickup-2, pickup-3) and its cover is pickup-1; the story post has 5 main photos (lead alvin-pickup-loading, then alvin-pickup-hand-truck, michelle-holding-laptops, laptop-stacks, joshua-working-laptop) and 5 extras in the small grid (alvin-pickup-trunk, joseph-with-stacks, joshua-coffee-break, michelle-laughing, asleep-on-laptops). Story photos are plain `rounded-lg` images with no frame.

### 9.3 Photo rules

- Real photos only. No visible photo captions anywhere on the site or in posts. Alt text describes the frame for someone who cannot see it and stays on every image. Alt text lives in `src/data/photos.js` (`alt`), in `inventoryCards` (`photoAlt` for Numbers photos), in component `alt` props, or in the Markdown image line (post figures); frontmatter `imageAlt` is alt text for the cover. Never use alt text as a visible caption and do not add `figcaption` to photos. The only `<figcaption>` elements in the app are quote attribution in `Testimonials.jsx` and the code header in `CodeBlock.jsx`.
- Treatment: plain photos, no frames. Every photo is an `<img class="... w-full rounded-xl object-cover">` (12px radius) with no mat, no border, no shadow, and no wrapper panel. This replaced the old `.photo-frame` system (12px border, surface padding, hairline, soft shadow) and the tilted gallery photos (`.tilt-l`/`.tilt-r`) in the design review pass. Article figures use `.prose-pdd img` (`w-full rounded-xl object-cover`) with no frame. Story-post photos use plain `rounded-lg` images with no frame. No colored border, no offset shadow, no tilt. The Home hero trunk photo is the one full-bleed exception: edge to edge with no radius; desktop `object-cover object-bottom` inside the 85svh hero, 3:2 above the text below `lg`.
- Crops and aspect ratios: Home hero trunk photo 3:2 below `lg`, full `85svh` cover crop at `lg` and up; newsletter cards `aspect-[3/2]`; WhatWeDo, Numbers cards, Curriculum photos, Volunteer, and About video `aspect-[4/3]`; Donate trunk photo `aspect-[2/1]`; About team and contributor portraits `aspect-[4/5]`; earlier-post thumbnails `h-24 w-36` (shown from `sm` up).
- Below-the-fold images use `loading="lazy"`. The Home hero photo is eager and keeps `width="800" height="531"`, `fetchPriority="high"` (React 18 camelCase), and no `decoding` attribute. Its `heroPlaceholder` is a 48x32 blurred JPEG data URI (made with ffmpeg `scale=48:-2:flags=area,gblur=sigma=1.2 -q:v 6`) set as the img `background-image` (`bg-cover bg-center bg-no-repeat lg:bg-bottom`), so a blurred copy shows while the sharp file downloads. `index.html` preloads `/news/klein-pickup-3.jpg` only on `/` and `/index.html`. Other photos omit intrinsic dimensions or carry none where not needed. Keep dimensions in sync if the aspect ratio changes.
- About portraits: all six (three leads, two contributors, video poster style) are 4:5 crops. Evelyn's crop is now a tighter head-and-shoulders shot; Rico's photo is straightened. Originals remain untouched under `public/team/`.
- Distinct shots: Home hero = `klein-pickup-3.jpg`; Klein newsletter card = `klein-pickup-1.jpg`; story card = `alvin-pickup-loading.jpg`; About = team portraits + video poster; Curriculum = `laptop-stacks.jpg` + `michelle-laughing.jpg`; Volunteer = `michelle-laughing.jpg`; Donate = `alvin-pickup-trunk.jpg`; Numbers = `laptop-stacks.jpg`, `klein-pickup-3.jpg`, `chargers.jpg`, `alvin-pickup-hand-truck.jpg`. Keep those distinct when swapping photos.
- 800 px wide is fine for two-column grids and thumbnails but soft on wide 1440 px tiles. The Home hero trunk photo (800x531) is upscaled about 1.8x at 1440 full-bleed; the camera original was requested on December 25, 2026 (section 9.1) and is not in the repo yet. When the team supplies camera originals, replace files at the same paths (or add new paths and update `photos.js`) at about 1600 px wide, JPEG quality around 80, and keep the total photo payload reasonable (the 13 LinkedIn files total about 1 MB together). If the trunk photo changes, keep a 3:2-ish crop, update `width`/`height` on `HomeHero.jsx`, and regenerate the `heroPlaceholder` blurred copy.
- Do not add stock photos, AI-generated images, or composites of the team.

**Photos still worth replacing.** All three Numbers cards now carry real photos, but two are stand-ins, and the hero photo is low-resolution:

1. The Home hero trunk photo (`/news/klein-pickup-3.jpg`, 800x531) upscales about 1.8x in the 1440 px full-bleed hero. Replace it at the same path (or a new path plus `photos.js`) with the camera original when the team replies; keep a 3:2-ish crop, update `HomeHero.jsx` `width`/`height`, and regenerate `heroPlaceholder`.
2. The charger photo (`/photos/chargers.jpg`) is a 4:3 crop of the charger box in the Klein trunk photo, not a dedicated phone photo. A bright-light flat-lay of coiled Dell 65W + Lenovo 45W USB-C chargers on a clean desk can replace it at the same path (or a new path plus `photo`/`photoAlt` in `inventoryCards`).
3. The Dell card uses `/photos/laptop-stacks.jpg` and the Lenovo card uses `/news/klein-pickup-3.jpg`; dedicated clean-desk shots (open Dell Latitude 3130, stack of Lenovo 500e Gen 3s) can replace them the same way.
4. Evelyn's headshot is a crop of her existing sunlit beach photo (`public/team/evelyn.jpg`), not a studio portrait like the other leads. A camera portrait can replace `/team/evelyn-headshot.jpg` at the same 4:5 aspect.

Keep new files under `public/photos/` or `public/team/` and update `photo`/`photoAlt` or the path in `src/data/contributors.js`; never add a visible caption.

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

- Poster: `/media/first-meeting-poster.jpg` (`public/media/first-meeting-poster.jpg`, 46 KB, 1280x720, same 16:9 aspect). Frame at 3.6 s, where Michelle is smiling at the camera; the 2 s frame is softer. Command: `ffmpeg -ss 00:00:03.6 -i public/media/first-meeting.mp4 -frames:v 1 -q:v 3 public/media/first-meeting-poster.jpg`. This poster is the custom thumbnail; no separate poster image was made.
- Embed (design review state): `src/pages/About.jsx`, in a wash band directly after the header intro and before `TeamGrid`. Two columns on `lg`: left is the copy (h2 "First meeting, 2026.", the line "Thirty-two seconds from our first meeting.", and a `.link-more` "Read the newsletter" -> `/newsletter`; no accent bar); right is a plain `figure.relative` holding the video at `aspect-video w-full rounded-xl` (no `.photo-frame`) and a centered play button overlay (`bg-brand-slate` with white text, hover `bg-brand-slate-hover`; dark `bg-brand-teal` with `#0E1A1F` text and `brand-cyan` hover, over a `bg-[#0E1A1F]/25` scrim, `shadow-lg`):

  ```jsx
  <figure className="relative">
    <video
      ref={videoRef}
      controls
      playsInline
      preload="metadata"
      poster="/media/first-meeting-poster.jpg"
      className="aspect-video w-full rounded-xl"
      onPlay={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
      onEnded={() => setPlaying(false)}
    >
      <source src="/media/first-meeting.mp4" type="video/mp4" />
    </video>
    {!playing && (
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-xl bg-[#0E1A1F]/25">
        <button
          type="button"
          onClick={() => videoRef.current?.play()}
          aria-label="Play the first meeting video"
          className="pointer-events-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-slate text-white shadow-lg ... hover:bg-brand-slate-hover dark:bg-brand-teal dark:text-[#0E1A1F] dark:hover:bg-brand-cyan"
        >
          <Play size={26} className="ml-1" aria-hidden="true" />
        </button>
      </div>
    )}
  </figure>
  ```

  The overlay wrapper is `pointer-events-none` so the native video controls stay usable while it shows; only the play button itself takes pointer events. `playing` comes from `useState(false)` and flips on `onPlay`/`onPause`/`onEnded`, so the button hides while the video plays and returns when paused or ended. No autoplay, no loop, no muted autoplaying background video. No figcaption: the section heading "First meeting, 2026." and the line "Thirty-two seconds from our first meeting." label the video (`ac21077`).
- Captions: none. The audio track is continuous music with a steady beat (no speech-like gaps in the spectrogram), so no one speaks on camera. Nobody in the build workspace listened to the audio; add a transcript or WebVTT captions if someone does speak.
- Checks: ffmpeg decode exits 0; `moov` comes before `mdat`; earlier check on `/about` at 1440 and 390 px in light and dark mode showed the poster, `readyState` 4, `videoWidth` 1280, and no horizontal overflow. The design review browser sweep confirmed the About video keeps `controls`, `playsInline`, `preload="metadata"`, poster `/media/first-meeting-poster.jpg`, the play-overlay button with `aria-label`, and no console errors; actual playback with sound was not exercised in this pass.
- Live deploy check (December 23, 2026, on the live deploy `eb43dda`, curl over HTTP): `/media/first-meeting.mp4` on `https://www.projectdigitaldivide.org` returns 200 with `content-type: video/mp4` and 9,174,510 bytes; `/media/first-meeting-poster.jpg` returns 200 with `content-type: image/jpeg` and 46,496 bytes. The same check found `/photos/alvin-pickup-hand-truck.jpg` returns 200 with `content-type: image/jpeg` and 64,808 bytes, and the other page photos serve with image content types. The December 24 design review deploy (`8825789588`) is checked by curl for assets and route HTML only; playback in a browser was not re-run on the live domain.
