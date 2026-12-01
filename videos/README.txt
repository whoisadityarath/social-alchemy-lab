Put your video files in this folder (MP4, H.264, ideally under ~10 MB each).

FAST LOADING
  images/posters/<brand>-<nn>.jpg   still image shown instantly for every video
  videos/previews/<brand>-<nn>.mp4  6-second, 360x640 loop played on the home wheel
  Full videos only download when someone opens or hovers a video.
  A new video without a poster still works — it just shows a frame from the
  video itself until its poster/preview is made.
Every spot on the site with an animated "placeholder" tag is a video slot.
File names are set in js/config.js — change them there if you prefer other names.

WORK PAGE (work.html) — one sub-folder per brand (each becomes a folder)
  videos/bellavita/01.mp4, 02.mp4, 03.mp4
  videos/giva/01.mp4, 02.mp4
  videos/goat-life/...  videos/gully-labs/...  videos/ethnic-wear/...
  videos/modern-interior/...  videos/urban-wear/...
  To add a brand or a video, edit the "brands" list in js/config.js.

HOME PAGE (index.html) — the rotating wheel, 12 cards (vertical 9:16)
  Each card points at a video already in a brand folder — see "media" and
  "wheelTitles" in js/config.js to swap which video plays on which card.
  Clicking a card opens it in the centre of the screen with sound and controls.
