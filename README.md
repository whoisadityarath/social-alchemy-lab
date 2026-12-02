# Social Alchemy Lab - AI Creative Studio

Portfolio website for Social Alchemy Lab: AI-powered video ads, statics and UGC.

Plain HTML, CSS and JavaScript - no build step. Open `index.html` in a browser,
or serve the folder with any static host (GitHub Pages, Netlify, Vercel).

## Pages

| Page | File |
|---|---|
| Home - rotating showreel wheel (click a card to open it) | `index.html` |
| Work - one folder per brand, tap to watch its videos | `work.html` |
| Services | `services.html` |
| Book a call - contact form | `contact.html` |

## Editing content

Everything you'll normally change lives in **`js/config.js`**:

- **Contact details** - `phone`, `email`, `bookingUrl`, `formEndpoint`, `socials`
- **Home wheel videos** - `media.wheel1` … `media.wheel12`
- **Work page brands** - the `brands` list (name, category, logo, videos, optional `thumb` time in seconds)

Videos go in `videos/<brand>/`, logos in `images/logos/`. See the README files in those folders.

## Domain

The site is live at **https://www.socialalchemylab.site** (GitHub Pages; the `CNAME` file
holds the domain, so keep it). DNS is at GoDaddy: four `A` records for `@` pointing to
185.199.108.153 / .109.153 / .110.153 / .111.153, and `www` as a CNAME to
`whoisadityarath.github.io`. socialalchemylab.site and the old github.io link both forward
to the www address.

## Publishing a change

GitHub Pages lets browsers reuse saved copies of files for up to 10 minutes. Before
pushing, run `node tools/stamp-versions.js` - it adds a version code to the CSS/JS
links in every page so visitors get the new files straight away.

## Note on video size

Pages stay fast because every video has a small poster image (`images/posters/`) that
shows instantly, the home wheel plays light 6-second previews (`videos/previews/`), and
full videos only download when someone opens or hovers one.

When a video is opened, the site plays a light 720p copy (`videos/web/<brand>-<nn>.mp4`,
usually 2-8 MB) instead of the large original, so it starts almost instantly. A wheel
card's pop-up shows the preview straight away and switches to that copy as soon as it is
ready; on desktop the copies are also fetched quietly in the background after the page
loads. A new video without a `videos/web/` copy still works: the original file plays.

## Contact form

"Send message" on the Book a call page posts the enquiry to `formEndpoint` in
`js/config.js` (FormSubmit: `https://formsubmit.co/ajax/<inbox email>`). The very first
message triggers a one-time "confirm your form" email to that inbox; click it, and from
then on every enquiry (name, email, company, budget, message) lands in the inbox, with
Reply going straight to the sender.

The original Ringus.ai logo video (`videos/ringus-ai/03.mp4`, 156 MB) is over GitHub's
100 MB limit, so the site uses an 18 MB re-encode (`logo-animation.mp4`) instead.
Aim for 1080p and roughly 10-15 MB per video when adding new ones.
