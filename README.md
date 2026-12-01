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

## Note on video size

`videos/ringus-ai/03.mp4` (logo animation, 156 MB) is not in this repository because
GitHub rejects files over 100 MB. Export it smaller and remove its line from `.gitignore`.
Large videos also load slowly on phones — aim for 1080p and roughly 10–15 MB per video.
