# Chapter 4 - Photos, media, and the video

Part of [HANDOFF.md](../../HANDOFF.md). Section numbers match the full handoff outline.

## 9. Photos, media, and the video

### 9.1 Where the photos came from (and why not Instagram)

- **LinkedIn** (`https://www.linkedin.com/company/project-digital-divide/posts/`). The public company posts page loads without a login and holds 3 posts with 13 real photos at 800 px wide (800x533; klein-pickup-3 is 800x531). The larger LinkedIn variants (`feedshare-shrink_1280` and similar) return 403, so 800 px is the largest copy available there. The build session pulled 12 of the photos into the site (`.freebuff/photos/li_01.jpg` ... `li_12.jpg`, gitignored). On December 23, 2026 the missing 13th photo (the last photo in the November 14 intro post) was added to the repo as `public/photos/alvin-pickup-hand-truck.jpg`. All 13 photos are in `public/` and shown in the album at `public/photos/README.md`, which also lists the team photos, logos, and the file and raw-link paths for each image.
- **Instagram** (`https://www.instagram.com/projectdigitaldivide/`). The profile page returns a login wall to logged-out requests and exposes no post photos, so photos cannot be pulled from it programmatically. If Instagram photos are wanted, export them by hand and add them through `src/data/photos.js`.

Decision on record: **use LinkedIn** for photos from the project's posts; it is public, holds full photos, and the post text gives true context for captions.

### 9.2 File list and where each photo is used

| File | What it shows | Source | Used in (clean workshop pass) |
| --- | --- | --- | --- |
| `/news/klein-pickup-1.jpg` | The team outside the Klein ISD warehouse with the new Chromebooks (four people holding laptops) | LinkedIn li_01 | Klein post cover (`image` frontmatter) + body photo; alt in frontmatter and body is "The team outside the Klein ISD warehouse with the new Chromebooks." |
| `/news/klein-pickup-2.jpg` | The team with the loaded car / open trunk after the Klein ISD pickup | LinkedIn li_02 | Home hero (`aspect-[4/3]` photo frame) + Klein post body |
| `/news/klein-pickup-3.jpg` | Trunk packed with Lenovo 500e Gen 3 Chromebooks and chargers | LinkedIn li_03 | Numbers inventory card for the Lenovo 500e Gen 3 + Klein post body |
| `/photos/alvin-pickup-loading.jpg` | Three team members loading a box of Dell Latitude 3130s into a car | LinkedIn li_09 | Welcome post body |
| `/photos/alvin-pickup-trunk.jpg` | A box of Dell Latitude 3130s in the trunk | LinkedIn li_10 | Donate page, "Chip in for parts" card |
| `/photos/alvin-pickup-hand-truck.jpg` | Hand truck loaded with stacks of Dell Latitude 3130s in a home entryway while a team member carries one to the front door | LinkedIn li_13 | Welcome post body, Numbers "Where it came from" |
| `/photos/laptop-stacks.jpg` | Stacks of Dell Latitude 3130s on the floor, one open and booting | LinkedIn li_12 | Numbers inventory card for the Dell Latitude 3130 + Welcome post body |
| `/photos/michelle-holding-laptops.jpg` | Michelle holding two cleaned Dell Latitude 3130s | LinkedIn li_04 | About gallery strip (first, `.tilt-l`; opens in the `PhotoGallery` viewer) + Welcome post body |
| `/photos/michelle-laughing.jpg` | Michelle laughing beside an open laptop during a build session | LinkedIn li_07 | Volunteer page (photo frame beside "Where you can help") |
| `/photos/joshua-working-laptop.jpg` | Joshua working on a Dell laptop at a table | LinkedIn li_08 | Home "How a laptop gets to a student" (WhatWeDo `aspect-[4/3]` bench photo) |
| `/photos/joshua-coffee-break.jpg` | Joshua holding a mug on a break at the build table | LinkedIn li_05 | About gallery strip (second; opens in the viewer) |
| `/photos/joseph-with-stacks.jpg` | Joseph kneeling beside stacks of Dell Latitude 3130s | LinkedIn li_11 | About gallery strip (third, `.tilt-r`; opens in the viewer) |
| `/photos/asleep-on-laptops.jpg` | A team member resting their head on a stack of laptops at the table | LinkedIn li_06 | Not on a page today (kept in `photos.js` and the album) |
| `/bench-joshua.jpg` | Joshua at the bench with three laptops running different systems | Repo asset | Welcome post cover (Home "Latest" card + article lead) |

Other assets: `/PDD2048light.jpg` and `/PDD2048dark.jpeg` (logo tiles cropped by `BrandMark` with `scale-[1.38]` in Navbar and Footer so the bird itself reads about 30-33px), `/logo.webp` (favicon and default OG image), `/partners/alvin-isd.png`, `/partners/klein-isd.png` (Numbers batch cards and About partner cards; both use the `.logo-mark` class, which adds a small white plate in dark mode so the dark-navy Klein ISD mark stays readable), `/team/*` headshots and baby photos, `/media/first-meeting-poster.jpg` (video poster).

Curriculum art: `/curriculum` uses no photos. Its hero bench scene, week spot art, Week 7 mission art, and safety icons are inline SVG illustrations in `src/components/curriculum/CurriculumArt.jsx` (`HeroBenchArt`, `WeekArt`, `MissionArt`, `SafetyIcon`), styled by `src/components/curriculum/curriculum-art.css` with the brand-system variables: token fills and strokes (`var(--surface)`, `var(--bg-alt)`, `var(--bg)`, `var(--border)`, `var(--text)`, `var(--text-subtle)`), slate-in-light / teal-in-dark detail classes (`.ca-fill-accent`, `.ca-stroke-accent` via `var(--focus)`), white gloss highlights, and small fixed LED/resistor colors, plus LED, beam, wave, and glow motion that stops under reduced motion. The art sits in `.photo-frame` figures (12px radius) on a `bg-wash` mat. The dot texture and signal wire are CSS in `curriculum.css`; the old tape strip was removed.

Numbers bench drawing: the chargers card on `/numbers` uses `src/components/ChargerArt.jsx` when `photo` is `null`, in place of a photo. It is an inline SVG line drawing (viewBox `0 0 400 300`, 4:3) of two USB-C charger bricks with prongs labeled `65W` and `45W`, a coiled cable, a USB-C plug, and a bench line. Root classes `block w-full rounded-[6px] border border-line bg-wash text-brand-slate dark:text-brand-teal`: the stroke and labels use `currentColor` (slate light / teal dark), brick faces use `fill-surface`, the labels are Inter semibold (no `font-mono`), and there are no hex values and no animation. It has `role="img"` and `aria-label="Line drawing of a coiled Dell 65W USB-C charger and Lenovo 45W USB-C charger"`; the card caption reads "Drawing of the coiled Dell 65W and Lenovo 45W USB-C chargers. Photo coming soon." Setting `photo` on the `chargers` card renders the photo and removes the drawing.

Album: `public/photos/README.md` shows every photo in `public/` (the 13 LinkedIn photos, bench photo, video poster, team photos, and logos) with captions, file paths, and direct link patterns. GitHub renders it when you open `public/photos/`. Vite copies it into `dist/photos/README.md` with the rest of `public/`.

Data in `src/data/photos.js`:

- `photos`: record map with `src`, `alt`, `caption` for the 13 photos above (keys: kleinWarehouse, kleinCar, kleinTrunk, alvinLoading, alvinTrunk, alvinHandTruck, laptopStacks, michelleLaptops, michelleLaughing, joshuaWorking, joshuaCoffee, josephStacks, asleepOnLaptops). `kleinWarehouse.alt` is "The team outside the Klein ISD warehouse with the new Chromebooks." Captions updated in `ac21077`: kleinWarehouse "Klein ISD warehouse, December 2026.", kleinCar "Loaded car after the Klein ISD pickup, December 2026.", kleinTrunk "Chromebooks and chargers in the trunk.", michelleLaughing "Michelle during a build session.", joshuaWorking "Joshua testing a Dell Latitude during a build session.", asleepOnLaptops "Resting on a stack of laptops at the end of a build session."
- `aboutGallery` (3): `michelleLaptops`, `joshuaCoffee`, `josephStacks`.
- `homeGallery` and `hardwareGallery` were removed with the Home photo roll and the Hardware photo log. Numbers uses per-card photos from `inventoryCards` in `inventory.js`, plus `photos.alvinHandTruck` in "Where it came from" (`Numbers.jsx` imports the `photos` map).
- Post photos: Klein post has 3 (pickup-1, pickup-2, pickup-3) and its cover is pickup-1; Welcome post has 5 (cover `/bench-joshua.jpg` plus alvin-pickup-loading, alvin-pickup-hand-truck, michelle-holding-laptops, laptop-stacks).

### 9.3 Photo rules

- Real photos only. Captions must be true to the frame: plain, sentence case, one or two short lines. Alt text describes the frame for someone who cannot see it; the caption adds context or date. Alt text and caption live in `src/data/photos.js` (gallery photos), in `inventoryCards` (Numbers photos), or in the Markdown image line (post figures); frontmatter `imageAlt` is alt text only. Not every photo needs a visible caption: when the photo or the heading already says it, leave the figcaption out, and never repeat alt text as a caption.
- Treatment: the **`.photo-frame`** system for every page photo: `rounded-xl` (12px) `border border-line bg-surface p-2 sm:p-2.5` (1px hairline: `#E4E4DF` light, `#263B44` dark) with a soft neutral shadow (`0 1px 2px rgb(20 25 28 / 0.05), 0 10px 24px -16px rgb(20 25 28 / 0.28)`; dark black-based `0 1px 2px rgb(0 0 0 / 0.35), 0 12px 26px -16px rgb(0 0 0 / 0.65)`), image `rounded-[6px]`, and a caption inside the frame when the photo has one (`figcaption` at 13px `text-muted` on the `bg-surface` mat, 4.94:1 light / 4.62:1 dark; the Home post cards, Newsletter featured cover and post cover, About video, WhatWeDo, Volunteer, and Curriculum capstone frames are captionless). No colored frame border or offset shadow. Markdown figures get the same frame through `.prose-pdd figure`. Crops: hero `aspect-[4/3]` (image attributes stay `width="800" height="533"`; the frame crops it); newsletter cards `aspect-[3/2]`; WhatWeDo and Donate/Volunteer `aspect-[4/3]`; About gallery, team cards, and dialog photo `aspect-[4/5]`; contributor photos square (`aspect-square`); Numbers cards `aspect-[4/3]`.
- Below-the-fold images use `loading="lazy"`. The Home hero image keeps `width="800" height="533"`. Keep dimensions in sync if the aspect ratio changes.
- About gallery tilts: first and third photos use `.tilt-l` / `.tilt-r` (1 degree), straighten on hover, none under 640px or reduced motion.
- About gallery viewer: each gallery figure wraps its photo in a `PhotoGallery` button that opens the shared glass `<dialog>`: the photo shows `object-contain` inside the dialog with `max-h-[58dvh]` (portrait crops stay whole), caption below, `Previous` / `1 / 3` / `Next`, and close. The `.photo-frame` grid and tilts are unchanged.
- Distinct shots: Hero = `klein-pickup-2.jpg`; Klein newsletter card = `klein-pickup-1.jpg`; Welcome card = `bench-joshua.jpg`; About = `aboutGallery` + video poster. Keep those distinct when swapping photos.
- 800 px wide is fine for two-column grids and thumbnails but soft on wide 1440 px tiles. When the team supplies camera originals, replace files at the same paths (or add new paths and update `photos.js`) at about 1600 px wide, JPEG quality around 80, and keep the total photo payload reasonable (the 13 LinkedIn files total about 1 MB together).
- Do not add stock photos, AI-generated images, or composites of the team.

**Photos still needed for the Numbers page.** The clean workshop review asks for three new bright-light phone photos on a clean desk:

1. an open Dell Latitude 3130 - replace `/photos/laptop-stacks.jpg` on the `dell-3130` card (or add a new path);
2. a stack of Lenovo 500e Gen 3 Chromebooks - replace `/news/klein-pickup-3.jpg` on the `lenovo-500e` card;
3. a clean flat-lay of coiled Dell 65W + Lenovo 45W USB-C chargers - set it as the `photo` on the `chargers` card; the `ChargerArt` bench drawing then goes away automatically, because `Numbers.jsx` renders the `<img>` when `card.photo` is set.

Keep the new files under `public/photos/` (for example `/photos/numbers-dell-3130.jpg`, `/photos/numbers-lenovo-500e.jpg`, `/photos/numbers-chargers.jpg`) and update `photo`, `photoAlt`, and `photoCaption` in `inventoryCards`.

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
- Embed (clean workshop pass; brand-system colors since the December 23 official brand pass): `src/pages/About.jsx`, in a wash band between the About gallery strip and `TeamGrid`. Two columns on `lg`: left is the copy (h2 "First meeting, 2026.", the line "Thirty-two seconds from our first meeting.", "Read the newsletter" link using `.link-accent`; no accent bar); right is a `.photo-frame` holding the video and a centered play button overlay (`bg-brand-slate` with white text, hover `bg-brand-slate-hover`; dark `bg-brand-teal` with `#0E1A1F` text and `brand-cyan` hover, over a `bg-[#0E1A1F]/25` scrim):

  ```jsx
  <figure className="photo-frame">
    <div className="relative">
      <video
        ref={videoRef}
        controls
        playsInline
        preload="metadata"
        poster="/media/first-meeting-poster.jpg"
        className="aspect-video"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
      >
        <source src="/media/first-meeting.mp4" type="video/mp4" />
      </video>
      {!playing && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-[6px] bg-[#0E1A1F]/25">
          <button
            type="button"
            onClick={() => videoRef.current?.play()}
            aria-label="Play the first meeting video"
            className="pointer-events-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-slate text-white ... hover:bg-brand-slate-hover dark:bg-brand-teal dark:text-[#0E1A1F] dark:hover:bg-brand-cyan"
          >
            <Play size={26} className="ml-1" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  </figure>
  ```

  The overlay wrapper is `pointer-events-none` so the native video controls stay usable while it shows; only the play button itself takes pointer events. `playing` comes from `useState(false)` and flips on `onPlay`/`onPause`/`onEnded`, so the button hides while the video plays and returns when paused or ended. No autoplay, no loop, no muted autoplaying background video. The frame has no figcaption: the section heading "First meeting, 2026." and the line "Thirty-two seconds from our first meeting." label the video (`ac21077`).
- Captions: none. The audio track is continuous music with a steady beat (no speech-like gaps in the spectrogram), so no one speaks on camera. Nobody in the build workspace listened to the audio; add a transcript or WebVTT captions if someone does speak.
- Checks: ffmpeg decode exits 0; `moov` comes before `mdat`; earlier check on `/about` at 1440 and 390 px in light and dark mode showed the poster, `readyState` 4, `videoWidth` 1280, and no horizontal overflow. Clean workshop sweep confirmed on `/about`: `controls` and `preload="metadata"` present, poster `/media/first-meeting-poster.jpg`, figcaption "First meeting, 2026." (removed in `ac21077`; the section heading carries the label), play button `aria-label`, and no console errors; actual playback with sound was not exercised.
- Live deploy check (December 23, 2026, on the live deploy `eb43dda`, curl over HTTP): `/media/first-meeting.mp4` on `https://www.projectdigitaldivide.org` returns 200 with `content-type: video/mp4` and 9,174,510 bytes; `/media/first-meeting-poster.jpg` returns 200 with `content-type: image/jpeg` and 46,496 bytes. The same check found `/photos/alvin-pickup-hand-truck.jpg` returns 200 with `content-type: image/jpeg` and 64,808 bytes, and the other page photos serve with image content types. Playback in a browser was not re-run on the live domain.
