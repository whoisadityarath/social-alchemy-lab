# Social Alchemy Lab — AI Creative Studio

Portfolio website for Social Alchemy Lab: AI-powered video ads, statics and UGC.

Plain HTML, CSS and JavaScript — no build step. Open `index.html` in a browser,
or serve the folder with any static host (GitHub Pages, Netlify, Vercel).

## Pages

| Page | File |
|---|---|
| Home — rotating showreel wheel (click a card to open it) | `index.html` |
| Work — one folder per brand, tap to watch its videos | `work.html` |
| Services | `services.html` |
| Book a call — contact form | `contact.html` |

## Editing content

Everything you'll normally change lives in **`js/config.js`**:

- **Contact details** — `phone`, `email`, `bookingUrl`, `formEndpoint`, `socials`
- **Home wheel videos** — `media.wheel1` … `media.wheel12`
- **Work page brands** — the `brands` list (name, category, logo, videos, optional `thumb` time in seconds)

Videos go in `videos/<brand>/`, logos in `images/logos/`. See the README files in those folders.

## Publishing a change

GitHub Pages lets browsers reuse saved copies of files for up to 10 minutes. Before
pushing, run `node tools/stamp-versions.js` — it adds a version code to the CSS/JS
links in every page so visitors get the new files straight away.

## Note on video size

Pages stay fast because every video has a small poster image (`images/posters/`) that
shows instantly, the home wheel plays light 6-second previews (`videos/previews/`), and
full videos only download when someone opens or hovers one.

The original Ringus.ai logo video (`videos/ringus-ai/03.mp4`, 156 MB) is over GitHub's
100 MB limit, so the site uses an 18 MB re-encode (`logo-animation.mp4`) instead.
Aim for 1080p and roughly 10–15 MB per video when adding new ones.
