Put your video files in this folder (MP4, H.264, ideally under ~10 MB each).
Every spot on the site with an animated "placeholder" tag is a video slot.
File names are set in js/config.js — change them there if you prefer other names.

WORK PAGE (work.html) — one sub-folder per brand (each becomes a folder)
  videos/bellavita/01.mp4, 02.mp4, 03.mp4
  videos/giva/01.mp4, 02.mp4
  videos/goat-life/...  videos/gully-labs/...  videos/ethnic-wear/...
  videos/modern-interior/...  videos/urban-wear/...
  To add a brand or a video, edit the "brands" list in js/config.js.

HOME PAGE (index.html) — the rotating wheel, 12 cards (vertical 9:16)
  Cards 1-7 use each brand's 01.mp4; cards 8-12 use reel-8.mp4 ... reel-12.mp4.
  Clicking a card opens it in the centre of the screen with sound and controls.
